import { Router } from 'express';
import v1 from './v1';
import health from '../health/health.routes';

const router = Router();
router.use('/', health);
router.use('/api/v1', v1);
export default router;
