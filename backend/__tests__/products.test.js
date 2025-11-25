import request from 'supertest';
import express from 'express';
import { productsRouter } from '../routes/products.js';
import { authenticateToken } from '../middleware/auth.js';
import { createTestDatabase, cleanupTestDatabase } from './setup.js';
import jwt from 'jsonwebtoken';

const JWT_SECRET = 'test-secret-key';

describe('Products Routes', () => {
  let app;
  let db;
  let authToken;

  beforeAll(() => {
    db = createTestDatabase();
    app = express();
    app.use(express.json());
    app.use('/api/products', authenticateToken, productsRouter);

    const mockUser = { id: 1, email: 'test@test.com' };
    authToken = jwt.sign(mockUser, JWT_SECRET);
  });

  afterAll(() => {
    cleanupTestDatabase(db);
  });

  beforeEach(() => {
    db.exec('DELETE FROM products');
  });

  describe('GET /api/products', () => {
    it('debe obtener todos los productos', async () => {
      db.prepare('INSERT INTO products (name, price) VALUES (?, ?)')
        .run('Test Product', 10.99);

      const response = await request(app)
        .get('/api/products')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });
  });

  describe('POST /api/products', () => {
    it('debe crear un nuevo producto', async () => {
      const response = await request(app)
        .post('/api/products')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          name: 'New Product',
          price: 19.99,
          stock: 10,
          sku: 'SKU123',
        });

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('id');
      expect(response.body.name).toBe('New Product');
      expect(response.body.price).toBe(19.99);
    });

    it('debe retornar error si faltan campos requeridos', async () => {
      const response = await request(app)
        .post('/api/products')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          name: 'Product',
        });

      expect(response.status).toBe(400);
    });
  });

  describe('PUT /api/products/:id', () => {
    it('debe actualizar un producto existente', async () => {
      const result = db.prepare('INSERT INTO products (name, price) VALUES (?, ?)')
        .run('Old Product', 10.99);

      const response = await request(app)
        .put(`/api/products/${result.lastInsertRowid}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          name: 'Updated Product',
          price: 29.99,
        });

      expect(response.status).toBe(200);
      expect(response.body.name).toBe('Updated Product');
      expect(response.body.price).toBe(29.99);
    });
  });

  describe('DELETE /api/products/:id', () => {
    it('debe eliminar un producto existente', async () => {
      const result = db.prepare('INSERT INTO products (name, price) VALUES (?, ?)')
        .run('To Delete', 10.99);

      const response = await request(app)
        .delete(`/api/products/${result.lastInsertRowid}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
    });
  });
});

