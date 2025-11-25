import express from 'express';
import cors from 'cors';
import { authRouter } from './routes/auth.js';
import { contactsRouter } from './routes/contacts.js';
import { productsRouter } from './routes/products.js';
import { shippingZonesRouter } from './routes/shipping-zones.js';
import { promotionsRouter } from './routes/promotions.js';
import { statsRouter } from './routes/stats.js';

const app = express();
const PORT: number = parseInt(process.env.PORT || '7030', 10);

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRouter);
app.use('/api/contacts', contactsRouter);
app.use('/api/products', productsRouter);
app.use('/api/shipping-zones', shippingZonesRouter);
app.use('/api/promotions', promotionsRouter);
app.use('/api/stats', statsRouter);

app.listen(PORT, (): void => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

