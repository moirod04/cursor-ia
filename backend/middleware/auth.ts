import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { IAuthRequest } from '../types/index.js';

export const JWT_SECRET: string = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export interface IJwtPayload {
  id: number;
  email: string;
}

export const authenticateToken = (
  req: IAuthRequest,
  res: Response,
  next: NextFunction
): void => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    res.status(401).json({ error: 'Token de acceso requerido' });
    return;
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      res.status(403).json({ error: 'Token inválido o expirado' });
      return;
    }
    
    const user = decoded as IJwtPayload;
    req.user = user;
    next();
  });
};

