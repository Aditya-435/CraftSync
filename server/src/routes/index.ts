import { Router } from 'express';
import { getHealth } from '../controllers/health.controller';
import authRoutes from './authRoutes';
import productRoutes from './productRoutes';

const router = Router();

router.get('/health', getHealth);
router.use('/auth', authRoutes);
router.use('/products', productRoutes);

export default router;
