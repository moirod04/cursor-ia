import request from 'supertest';
import express from 'express';
import bcrypt from 'bcryptjs';
import { createTestDatabase, cleanupTestDatabase } from './setup.js';

const JWT_SECRET = process.env.JWT_SECRET || 'test-secret-key';

const createAuthRouter = (db) => {
  const router = express.Router();

  router.post('/register', async (req, res) => {
    try {
      const { email, password, name } = req.body;

      if (!email || !password || !name) {
        return res.status(400).json({ error: 'Todos los campos son requeridos' });
      }

      const existingUser = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
      if (existingUser) {
        return res.status(400).json({ error: 'El correo ya está registrado' });
      }

      const hashedPassword = bcrypt.hashSync(password, 10);
      const result = db
        .prepare('INSERT INTO users (email, password, name) VALUES (?, ?, ?)')
        .run(email, hashedPassword, name);

      const user = db.prepare('SELECT id, email, name FROM users WHERE id = ?').get(result.lastInsertRowid);

      const jwt = await import('jsonwebtoken');
      const token = jwt.default.sign({ id: user.id, email: user.email }, JWT_SECRET, {
        expiresIn: '24h',
      });

      res.status(201).json({ token, user });
    } catch (error) {
      res.status(500).json({ error: 'Error al registrar usuario' });
    }
  });

  router.post('/login', async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: 'Correo y contraseña son requeridos' });
      }

      const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
      if (!user) {
        return res.status(401).json({ error: 'Credenciales inválidas' });
      }

      const isValidPassword = bcrypt.compareSync(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ error: 'Credenciales inválidas' });
      }

      const jwt = await import('jsonwebtoken');
      const token = jwt.default.sign({ id: user.id, email: user.email }, JWT_SECRET, {
        expiresIn: '24h',
      });

      res.json({
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
        },
      });
    } catch (error) {
      res.status(500).json({ error: 'Error al iniciar sesión' });
    }
  });

  return router;
};

describe('Auth Routes', () => {
  let app;
  let db;

  beforeAll(() => {
    db = createTestDatabase();
    app = express();
    app.use(express.json());
    app.use('/api/auth', createAuthRouter(db));
  });

  afterAll(async () => {
    await cleanupTestDatabase(db);
  });

  beforeEach(() => {
    db.exec('DELETE FROM users');
  });

  describe('POST /api/auth/register', () => {
    it('debe registrar un nuevo usuario exitosamente', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({
          email: 'test@test.com',
          password: 'password123',
          name: 'Test User',
        });

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('token');
      expect(response.body).toHaveProperty('user');
      expect(response.body.user.email).toBe('test@test.com');
      expect(response.body.user.name).toBe('Test User');
    });

    it('debe retornar error si faltan campos requeridos', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({
          email: 'test@test.com',
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });

    it('debe retornar error si el correo ya existe', async () => {
      const hashedPassword = bcrypt.hashSync('password123', 10);
      db.prepare('INSERT INTO users (email, password, name) VALUES (?, ?, ?)')
        .run('test@test.com', hashedPassword, 'Existing User');

      const response = await request(app)
        .post('/api/auth/register')
        .send({
          email: 'test@test.com',
          password: 'password123',
          name: 'New User',
        });

      expect(response.status).toBe(400);
      expect(response.body.error).toContain('ya está registrado');
    });
  });

  describe('POST /api/auth/login', () => {
    beforeEach(() => {
      const hashedPassword = bcrypt.hashSync('password123', 10);
      db.prepare('INSERT INTO users (email, password, name) VALUES (?, ?, ?)')
        .run('test@test.com', hashedPassword, 'Test User');
    });

    it('debe iniciar sesión exitosamente con credenciales válidas', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'test@test.com',
          password: 'password123',
        });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('token');
      expect(response.body).toHaveProperty('user');
      expect(response.body.user.email).toBe('test@test.com');
    });

    it('debe retornar error con credenciales inválidas', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'test@test.com',
          password: 'wrongpassword',
        });

      expect(response.status).toBe(401);
      expect(response.body).toHaveProperty('error');
    });

    it('debe retornar error si el usuario no existe', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'nonexistent@test.com',
          password: 'password123',
        });

      expect(response.status).toBe(401);
      expect(response.body).toHaveProperty('error');
    });

    it('debe retornar error si faltan campos', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'test@test.com',
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });
  });
});
