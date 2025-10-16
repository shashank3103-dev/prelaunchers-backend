import { Router } from 'express';
import authRoutes from '../modules/auth/auth.routes';
import projectRoutes from '../modules/projects/projects.routes';
import unitRoutes from '../modules/projects/units/units.routes';
import offerRoutes from '../modules/offers/offers.routes';
import bookingRoutes from '../modules/bookings/bookings.routes';
import paymentRoutes from '../modules/payments/payments.routes';
import documentRoutes from '../modules/documents/documents.routes';
import notificationRoutes from '../modules/notifications/notifications.routes';
import analyticsRoutes from '../modules/analytics/analytics.routes';
import adminRoutes from '../modules/admin/admin.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/projects', projectRoutes);
router.use('/units', unitRoutes);
router.use('/offers', offerRoutes);
router.use('/bookings', bookingRoutes);
router.use('/payments', paymentRoutes);
router.use('/documents', documentRoutes);
router.use('/notifications', notificationRoutes);
router.use('/analytics', analyticsRoutes);
router.use('/admin', adminRoutes);

export default router;
