import { Request, Response } from 'express';
import * as notificationService from '../services/notification.service';

export const getNotifications = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId as string;
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        const status = req.query.status as string;

        const result = await notificationService.getUserNotifications(userId, page, limit, status);

        return res.status(200).json({
            status: 'success',
            data: result,
        });
    } catch (error) {
        console.error('Error in getNotifications controller:', error);
        return res.status(500).json({
            status: 'error',
            message: 'Internal server error while fetching notifications',
        });
    }
};

export const markAsRead = async (req: Request, res: Response) => {
    try {
        const notificationId = req.params.notificationId as string;

        const updatedNotification = await notificationService.markNotificationAsRead(notificationId);

        if (!updatedNotification) {
            return res.status(404).json({
                status: 'error',
                message: 'Notification not found',
            });
        }

        return res.status(200).json({
            status: 'success',
            message: 'Notification marked as read',
            data: updatedNotification,
        });
    } catch (error) {
        console.error('Error in markAsRead controller:', error);
        return res.status(500).json({
            status: 'error',
            message: 'Internal server error while updating notification',
        });
    }
};
