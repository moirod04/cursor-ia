import express, { Response } from 'express';
import { db } from '../database.js';
import { authenticateToken } from '../middleware/auth.js';
import { IAuthRequest, IShippingZone, IErrorResponse } from '../types/index.js';

const router = express.Router();

router.get('/', authenticateToken, (req: IAuthRequest, res: Response<IShippingZone[] | IErrorResponse>): void => {
  try {
    const zones = db.prepare('SELECT * FROM shipping_zones ORDER BY created_at DESC').all() as IShippingZone[];
    res.json(zones);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener zonas de envío' });
  }
});

router.get('/:id', authenticateToken, (req: IAuthRequest<{ id: string }>, res: Response<IShippingZone | IErrorResponse>): void => {
  try {
    const zone = db.prepare('SELECT * FROM shipping_zones WHERE id = ?').get(req.params.id) as IShippingZone | undefined;
    if (!zone) {
      res.status(404).json({ error: 'Zona de envío no encontrada' });
      return;
    }
    res.json(zone);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener zona de envío' });
  }
});

router.post('/', authenticateToken, (req: IAuthRequest<{}, IShippingZone | IErrorResponse, Partial<IShippingZone>>, res: Response<IShippingZone | IErrorResponse>): void => {
  try {
    const { name, description, price, estimated_days, active } = req.body;
    if (!name || price === undefined) {
      res.status(400).json({ error: 'Nombre y precio son requeridos' });
      return;
    }

    const result = db
      .prepare('INSERT INTO shipping_zones (name, description, price, estimated_days, active) VALUES (?, ?, ?, ?, ?)')
      .run(name, description || null, price, estimated_days || null, active !== undefined ? active : 1);

    const zone = db.prepare('SELECT * FROM shipping_zones WHERE id = ?').get(result.lastInsertRowid) as IShippingZone;
    res.status(201).json(zone);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear zona de envío' });
  }
});

router.put('/:id', authenticateToken, (req: IAuthRequest<{ id: string }, IShippingZone | IErrorResponse, Partial<IShippingZone>>, res: Response<IShippingZone | IErrorResponse>): void => {
  try {
    const { name, description, price, estimated_days, active } = req.body;
    if (!name || price === undefined) {
      res.status(400).json({ error: 'Nombre y precio son requeridos' });
      return;
    }

    const result = db
      .prepare(
        'UPDATE shipping_zones SET name = ?, description = ?, price = ?, estimated_days = ?, active = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
      )
      .run(name, description || null, price, estimated_days || null, active !== undefined ? active : 1, req.params.id);

    if (result.changes === 0) {
      res.status(404).json({ error: 'Zona de envío no encontrada' });
      return;
    }

    const zone = db.prepare('SELECT * FROM shipping_zones WHERE id = ?').get(req.params.id) as IShippingZone;
    res.json(zone);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar zona de envío' });
  }
});

router.delete('/:id', authenticateToken, (req: IAuthRequest<{ id: string }>, res: Response<{ message: string } | IErrorResponse>): void => {
  try {
    const result = db.prepare('DELETE FROM shipping_zones WHERE id = ?').run(req.params.id);
    if (result.changes === 0) {
      res.status(404).json({ error: 'Zona de envío no encontrada' });
      return;
    }
    res.json({ message: 'Zona de envío eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar zona de envío' });
  }
});

export { router as shippingZonesRouter };

