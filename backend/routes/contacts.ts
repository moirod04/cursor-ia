import express, { Response } from 'express';
import { db } from '../database.js';
import { authenticateToken } from '../middleware/auth.js';
import { IAuthRequest, IContact, IErrorResponse } from '../types/index.js';

const router = express.Router();

router.get('/', authenticateToken, (req: IAuthRequest, res: Response<IContact[] | IErrorResponse>): void => {
  try {
    const contacts = db.prepare('SELECT * FROM contacts ORDER BY created_at DESC').all() as IContact[];
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener contactos' });
  }
});

router.get('/:id', authenticateToken, (req: IAuthRequest, res: Response<IContact | IErrorResponse>): void => {
  try {
    const contact = db.prepare('SELECT * FROM contacts WHERE id = ?').get(req.params.id) as IContact | undefined;
    if (!contact) {
      res.status(404).json({ error: 'Contacto no encontrado' });
      return;
    }
    res.json(contact);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener contacto' });
  }
});

router.post('/', authenticateToken, (req: IAuthRequest<{}, IContact | IErrorResponse, Partial<IContact>>, res: Response<IContact | IErrorResponse>): void => {
  try {
    const { name, email, phone, address, notes } = req.body;
    if (!name) {
      res.status(400).json({ error: 'El nombre es requerido' });
      return;
    }

    const result = db
      .prepare('INSERT INTO contacts (name, email, phone, address, notes) VALUES (?, ?, ?, ?, ?)')
      .run(name, email || null, phone || null, address || null, notes || null);

    const contact = db.prepare('SELECT * FROM contacts WHERE id = ?').get(result.lastInsertRowid) as IContact;
    res.status(201).json(contact);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear contacto' });
  }
});

router.put('/:id', authenticateToken, (req: IAuthRequest<{ id: string }, IContact | IErrorResponse, Partial<IContact>>, res: Response<IContact | IErrorResponse>): void => {
  try {
    const { name, email, phone, address, notes } = req.body;
    if (!name) {
      res.status(400).json({ error: 'El nombre es requerido' });
      return;
    }

    const result = db
      .prepare(
        'UPDATE contacts SET name = ?, email = ?, phone = ?, address = ?, notes = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
      )
      .run(name, email || null, phone || null, address || null, notes || null, req.params.id);

    if (result.changes === 0) {
      res.status(404).json({ error: 'Contacto no encontrado' });
      return;
    }

    const contact = db.prepare('SELECT * FROM contacts WHERE id = ?').get(req.params.id) as IContact;
    res.json(contact);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar contacto' });
  }
});

router.delete('/:id', authenticateToken, (req: IAuthRequest<{ id: string }>, res: Response<{ message: string } | IErrorResponse>): void => {
  try {
    const result = db.prepare('DELETE FROM contacts WHERE id = ?').run(req.params.id);
    if (result.changes === 0) {
      res.status(404).json({ error: 'Contacto no encontrado' });
      return;
    }
    res.json({ message: 'Contacto eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar contacto' });
  }
});

export { router as contactsRouter };

