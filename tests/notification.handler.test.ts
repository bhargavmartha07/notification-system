import { handleInAppNotification } from '../src/consumer/handlers/inApp.handler';
import { prisma } from '../src/lib/prisma';

jest.mock('../src/lib/prisma', () => ({
    prisma: {
        notification: {
            create: jest.fn(),
        },
    },
}));

describe('In-App Notification Handler', () => {
    it('should persist notification to the database', async () => {
        const payload = {
            userId: 'user_123',
            content: 'Hello World',
        };

        (prisma.notification.create as jest.Mock).mockResolvedValue({
            id: '1',
            ...payload,
            status: 'unread',
        });

        await handleInAppNotification(payload);

        expect(prisma.notification.create).toHaveBeenCalledWith({
            data: {
                userId: 'user_123',
                type: 'in-app',
                content: 'Hello World',
                status: 'unread',
            },
        });
    });
});
