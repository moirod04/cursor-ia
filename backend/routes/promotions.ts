import express, { Response } from 'express';
import { db } from '../database.js';
import { authenticateToken } from '../middleware/auth.js';
import { IAuthRequest, IPromotion, IErrorResponse } from '../types/index.js';

const router = express.Router();

router.get('/', authenticateToken, (req: IAuthRequest, res: Response<IPromotion[] | IErrorResponse>): void => {
  try {
    const promotions = db.prepare('SELECT * FROM promotions ORDER BY created_at DESC').all() as IPromotion[];
    res.json(promotions);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener promociones' });
  }
});

router.get('/:id', authenticateToken, (req: IAuthRequest<{ id: string }>, res: Response<IPromotion | IErrorResponse>): void => {
  try {
    const promotion = db.prepare('SELECT * FROM promotions WHERE id = ?').get(req.params.id) as IPromotion | undefined;
    if (!promotion) {
      res.status(404).json({ error: 'Promoción no encontrada' });
      return;
    }
    res.json(promotion);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener promoción' });
  }
});

router.post('/', authenticateToken, (req: IAuthRequest<{}, IPromotion | IErrorResponse, Partial<IPromotion>>, res: Response<IPromotion | IErrorResponse>): void => {
  try {
    const { name, description, discount_percentage, discount_amount, start_date, end_date, active } = req.body;
    if (!name) {
      res.status(400).json({ error: 'El nombre es requerido' });
      return;
    }

    const result = db
      .prepare(
        'INSERT INTO promotions (name, description, discount_percentage, discount_amount, start_date, end_date, active) VALUES (?, ?, ?, ?, ?, ?, ?)'
      )
      .run(
        name,
        description || null,
        discount_percentage || null,
        discount_amount || null,
        start_date || null,
        end_date || null,
        active !== undefined ? active : 1
      );

    const promotion = db.prepare('SELECT * FROM promotions WHERE id = ?').get(result.lastInsertRowid) as IPromotion;
    res.status(201).json(promotion);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear promoción' });
  }
});

router.put('/:id', authenticateToken, (req: IAuthRequest<{ id: string }, IPromotion | IErrorResponse, Partial<IPromotion>>, res: Response<IPromotion | IErrorResponse>): void => {
  try {
    const { name, description, discount_percentage, discount_amount, start_date, end_date, active } = req.body;
    if (!name) {
      res.status(400).json({ error: 'El nombre es requerido' });
      return;
    }

    const result = db
      .prepare(
        'UPDATE promotions SET name = ?, description = ?, discount_percentage = ?, discount_amount = ?, start_date = ?, end_date = ?, active = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
      )
      .run(
        name,
        description || null,
        discount_percentage || null,
        discount_amount || null,
        start_date || null,
        end_date || null,
        active !== undefined ? active : 1,
        req.params.id
      );

    if (result.changes === 0) {
      res.status(404).json({ error: 'Promoción no encontrada' });
      return;
    }

    const promotion = db.prepare('SELECT * FROM promotions WHERE id = ?').get(req.params.id) as IPromotion;
    res.json(promotion);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar promoción' });
  }
});

router.delete('/:id', authenticateToken, (req: IAuthRequest<{ id: string }>, res: Response<{ message: string } | IErrorResponse>): void => {
  try {
    const result = db.prepare('DELETE FROM promotions WHERE id = ?').run(req.params.id);
    if (result.changes === 0) {
      res.status(404).json({ error: 'Promoción no encontrada' });
      return;
    }
    res.json({ message: 'Promoción eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar promoción' });
  }
});

export { router as promotionsRouter };

