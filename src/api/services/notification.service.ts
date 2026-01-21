import { prisma } from '../../lib/prisma';

export const getUserNotifications = async (
    userId: string,
    page: number = 1,
    limit: number = 10,
    status?: string
) => {
    const skip = (page - 1) * limit;

    const where: any = { userId };
    if (status) {
        where.status = status;
    }

    const [notifications, total] = await Promise.all([
        prisma.notification.findMany({
            where,
            skip,
            take: limit,
            orderBy: { createdAt: 'desc' },
        }),
        prisma.notification.count({ where }),
    ]);

    return {
        notifications,
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        },
    };
};

export const markNotificationAsRead = async (notificationId: string) => {
    const notification = await prisma.notification.findUnique({
        where: { id: notificationId },
    });

    if (!notification) {
        return null;
    }

    return prisma.notification.update({
        where: { id: notificationId },
        data: { status: 'read' },
    });
};
