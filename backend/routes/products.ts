import express, { Response } from 'express';
import { db } from '../database.js';
import { authenticateToken } from '../middleware/auth.js';
import { IAuthRequest, IProduct, IErrorResponse } from '../types/index.js';

const router = express.Router();

router.get('/', authenticateToken, (req: IAuthRequest, res: Response<IProduct[] | IErrorResponse>): void => {
  try {
    const products = db.prepare('SELECT * FROM products ORDER BY created_at DESC').all() as IProduct[];
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener productos' });
  }
});

router.get('/:id', authenticateToken, (req: IAuthRequest<{ id: string }>, res: Response<IProduct | IErrorResponse>): void => {
  try {
    const product = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id) as IProduct | undefined;
    if (!product) {
      res.status(404).json({ error: 'Producto no encontrado' });
      return;
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener producto' });
  }
});

router.post('/', authenticateToken, (req: IAuthRequest<{}, IProduct | IErrorResponse, Partial<IProduct>>, res: Response<IProduct | IErrorResponse>): void => {
  try {
    const { name, description, price, stock, sku } = req.body;
    if (!name || price === undefined) {
      res.status(400).json({ error: 'Nombre y precio son requeridos' });
      return;
    }

    const result = db
      .prepare('INSERT INTO products (name, description, price, stock, sku) VALUES (?, ?, ?, ?, ?)')
      .run(name, description || null, price, stock || 0, sku || null);

    const product = db.prepare('SELECT * FROM products WHERE id = ?').get(result.lastInsertRowid) as IProduct;
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear producto' });
  }
});

router.put('/:id', authenticateToken, (req: IAuthRequest<{ id: string }, IProduct | IErrorResponse, Partial<IProduct>>, res: Response<IProduct | IErrorResponse>): void => {
  try {
    const { name, description, price, stock, sku } = req.body;
    if (!name || price === undefined) {
      res.status(400).json({ error: 'Nombre y precio son requeridos' });
      return;
    }

    const result = db
      .prepare(
        'UPDATE products SET name = ?, description = ?, price = ?, stock = ?, sku = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
      )
      .run(name, description || null, price, stock || 0, sku || null, req.params.id);

    if (result.changes === 0) {
      res.status(404).json({ error: 'Producto no encontrado' });
      return;
    }

    const product = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id) as IProduct;
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar producto' });
  }
});

router.delete('/:id', authenticateToken, (req: IAuthRequest<{ id: string }>, res: Response<{ message: string } | IErrorResponse>): void => {
  try {
    const result = db.prepare('DELETE FROM products WHERE id = ?').run(req.params.id);
    if (result.changes === 0) {
      res.status(404).json({ error: 'Producto no encontrado' });
      return;
    }
    res.json({ message: 'Producto eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar producto' });
  }
});

export { router as productsRouter };

