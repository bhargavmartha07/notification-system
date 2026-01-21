import { prisma } from '../../lib/prisma';

export const handleInAppNotification = async (payload: any) => {
    const { userId, content } = payload;

    if (!userId || !content) {
        throw new Error('Missing userId or content for in-app notification');
    }

    await prisma.notification.create({
        data: {
            userId,
            type: 'in-app',
            content,
            status: 'unread',
        },
    });

    console.log(`[Handler] Persisted in-app notification for user: ${userId}`);
};
