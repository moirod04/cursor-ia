import request from 'supertest';
import express from 'express';
import { contactsRouter } from '../routes/contacts.js';
import { authenticateToken } from '../middleware/auth.js';
import { createTestDatabase, cleanupTestDatabase } from './setup.js';
import jwt from 'jsonwebtoken';

const JWT_SECRET = 'test-secret-key';

describe('Contacts Routes', () => {
  let app;
  let db;
  let authToken;

  beforeAll(() => {
    db = createTestDatabase();
    app = express();
    app.use(express.json());
    app.use('/api/contacts', authenticateToken, contactsRouter);

    const mockUser = { id: 1, email: 'test@test.com' };
    authToken = jwt.sign(mockUser, JWT_SECRET);
  });

  afterAll(() => {
    cleanupTestDatabase(db);
  });

  beforeEach(() => {
    db.exec('DELETE FROM contacts');
  });

  describe('GET /api/contacts', () => {
    it('debe obtener todos los contactos', async () => {
      db.prepare('INSERT INTO contacts (name, email) VALUES (?, ?)')
        .run('Test Contact', 'test@test.com');

      const response = await request(app)
        .get('/api/contacts')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(1);
    });

    it('debe retornar error sin token de autenticación', async () => {
      const response = await request(app).get('/api/contacts');

      expect(response.status).toBe(401);
    });
  });

  describe('POST /api/contacts', () => {
    it('debe crear un nuevo contacto', async () => {
      const response = await request(app)
        .post('/api/contacts')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          name: 'New Contact',
          email: 'new@test.com',
          phone: '123456789',
        });

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('id');
      expect(response.body.name).toBe('New Contact');
      expect(response.body.email).toBe('new@test.com');
    });

    it('debe retornar error si falta el nombre', async () => {
      const response = await request(app)
        .post('/api/contacts')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          email: 'test@test.com',
        });

      expect(response.status).toBe(400);
    });
  });

  describe('PUT /api/contacts/:id', () => {
    it('debe actualizar un contacto existente', async () => {
      const result = db.prepare('INSERT INTO contacts (name, email) VALUES (?, ?)')
        .run('Old Name', 'old@test.com');

      const response = await request(app)
        .put(`/api/contacts/${result.lastInsertRowid}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          name: 'Updated Name',
          email: 'updated@test.com',
        });

      expect(response.status).toBe(200);
      expect(response.body.name).toBe('Updated Name');
      expect(response.body.email).toBe('updated@test.com');
    });

    it('debe retornar error si el contacto no existe', async () => {
      const response = await request(app)
        .put('/api/contacts/999')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          name: 'Test',
        });

      expect(response.status).toBe(404);
    });
  });

  describe('DELETE /api/contacts/:id', () => {
    it('debe eliminar un contacto existente', async () => {
      const result = db.prepare('INSERT INTO contacts (name) VALUES (?)')
        .run('To Delete');

      const response = await request(app)
        .delete(`/api/contacts/${result.lastInsertRowid}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('message');
    });

    it('debe retornar error si el contacto no existe', async () => {
      const response = await request(app)
        .delete('/api/contacts/999')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(404);
    });
  });
});

