import { Router } from 'express';
import { getNotifications, markAsRead } from '../controllers/notification.controller';
import { authenticateApiKey } from '../middleware/auth.middleware';

const router = Router();

router.get('/notifications/:userId', authenticateApiKey, getNotifications);
router.put('/notifications/:notificationId/read', authenticateApiKey, markAsRead);

export default router;
