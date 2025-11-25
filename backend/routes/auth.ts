import express, { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../database.js';
import { JWT_SECRET } from '../middleware/auth.js';
import { IRegisterRequest, ILoginRequest, IAuthResponse, IErrorResponse, IUser, IUserPublic } from '../types/index.js';

const router = express.Router();

router.post('/register', async (req: Request<{}, IAuthResponse | IErrorResponse, IRegisterRequest>, res: Response<IAuthResponse | IErrorResponse>): Promise<void> => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
      res.status(400).json({ error: 'Todos los campos son requeridos' });
      return;
    }

    const existingUser = db.prepare('SELECT * FROM users WHERE email = ?').get(email) as IUser | undefined;
    if (existingUser) {
      res.status(400).json({ error: 'El correo ya está registrado' });
      return;
    }

    const hashedPassword = bcrypt.hashSync(password, 10);
    const result = db
      .prepare('INSERT INTO users (email, password, name) VALUES (?, ?, ?)')
      .run(email, hashedPassword, name);

    const user = db.prepare('SELECT id, email, name FROM users WHERE id = ?').get(result.lastInsertRowid) as IUserPublic;

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
      expiresIn: '24h',
    });

    res.status(201).json({ token, user });
  } catch (error) {
    res.status(500).json({ error: 'Error al registrar usuario' });
  }
});

router.post('/login', (req: Request<{}, IAuthResponse | IErrorResponse, ILoginRequest>, res: Response<IAuthResponse | IErrorResponse>): void => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ error: 'Correo y contraseña son requeridos' });
      return;
    }

    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email) as IUser | undefined;
    if (!user) {
      res.status(401).json({ error: 'Credenciales inválidas' });
      return;
    }

    const isValidPassword = bcrypt.compareSync(password, user.password);
    if (!isValidPassword) {
      res.status(401).json({ error: 'Credenciales inválidas' });
      return;
    }

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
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

export { router as authRouter };

