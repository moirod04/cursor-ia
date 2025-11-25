import request from 'supertest';
import express from 'express';
import { statsRouter } from '../routes/stats.js';
import { authenticateToken } from '../middleware/auth.js';
import { createTestDatabase, cleanupTestDatabase } from './setup.js';
import jwt from 'jsonwebtoken';

const JWT_SECRET = 'test-secret-key';

describe('Stats Routes', () => {
  let app;
  let db;
  let authToken;

  beforeAll(() => {
    db = createTestDatabase();
    app = express();
    app.use(express.json());
    app.use('/api/stats', authenticateToken, statsRouter);

    const mockUser = { id: 1, email: 'test@test.com' };
    authToken = jwt.sign(mockUser, JWT_SECRET);
  });

  afterAll(() => {
    cleanupTestDatabase(db);
  });

  beforeEach(() => {
    db.exec('DELETE FROM contacts');
    db.exec('DELETE FROM products');
    db.exec('DELETE FROM shipping_zones');
    db.exec('DELETE FROM promotions');
  });

  describe('GET /api/stats', () => {
    it('debe retornar estadísticas correctas', async () => {
      db.prepare('INSERT INTO contacts (name) VALUES (?)').run('Contact 1');
      db.prepare('INSERT INTO contacts (name) VALUES (?)').run('Contact 2');
      
      db.prepare('INSERT INTO products (name, price, stock) VALUES (?, ?, ?)')
        .run('Product 1', 10.99, 5);
      
      db.prepare('INSERT INTO shipping_zones (name, price) VALUES (?, ?)')
        .run('Zone 1', 5.99);
      
      db.prepare('INSERT INTO promotions (name, active) VALUES (?, ?)')
        .run('Promo 1', 1);

      const response = await request(app)
        .get('/api/stats')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('contacts');
      expect(response.body).toHaveProperty('products');
      expect(response.body).toHaveProperty('shippingZones');
      expect(response.body).toHaveProperty('promotions');
      expect(response.body.contacts).toBe(2);
      expect(response.body.products).toBe(1);
      expect(response.body.shippingZones).toBe(1);
      expect(response.body.promotions).toBe(1);
    });

    it('debe calcular productos con stock bajo correctamente', async () => {
      db.prepare('INSERT INTO products (name, price, stock) VALUES (?, ?, ?)')
        .run('Low Stock', 10.99, 5);
      
      db.prepare('INSERT INTO products (name, price, stock) VALUES (?, ?, ?)')
        .run('Normal Stock', 10.99, 20);

      const response = await request(app)
        .get('/api/stats')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body.lowStockProducts).toBe(1);
    });
  });
});

