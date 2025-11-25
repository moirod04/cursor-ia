import express, { Response } from 'express';
import { db } from '../database.js';
import { authenticateToken } from '../middleware/auth.js';
import { IAuthRequest, IStats, IErrorResponse } from '../types/index.js';

interface ICountResult {
  count: number;
}

interface ITotalResult {
  total: number | null;
}

const router = express.Router();

router.get('/', authenticateToken, (req: IAuthRequest, res: Response<IStats | IErrorResponse>): void => {
  try {
    const contactsCount = db.prepare('SELECT COUNT(*) as count FROM contacts').get() as ICountResult;
    const productsCount = db.prepare('SELECT COUNT(*) as count FROM products').get() as ICountResult;
    const zonesCount = db.prepare('SELECT COUNT(*) as count FROM shipping_zones').get() as ICountResult;
    const promotionsCount = db.prepare('SELECT COUNT(*) as count FROM promotions').get() as ICountResult;
    const activePromotionsCount = db.prepare('SELECT COUNT(*) as count FROM promotions WHERE active = 1').get() as ICountResult;
    const lowStockProducts = db.prepare('SELECT COUNT(*) as count FROM products WHERE stock < 10').get() as ICountResult;
    const totalProductsValue = db.prepare('SELECT SUM(price * stock) as total FROM products').get() as ITotalResult;

    const stats: IStats = {
      contacts: contactsCount.count,
      products: productsCount.count,
      shippingZones: zonesCount.count,
      promotions: promotionsCount.count,
      activePromotions: activePromotionsCount.count,
      lowStockProducts: lowStockProducts.count,
      totalProductsValue: totalProductsValue.total || 0,
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener estadísticas' });
  }
});

export { router as statsRouter };

