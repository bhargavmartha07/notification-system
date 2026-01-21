import { handleEmailNotification } from '../src/consumer/handlers/email.handler';
import { prisma } from '../src/lib/prisma';

jest.mock('../src/lib/prisma', () => ({
    prisma: {
        notification: {
            create: jest.fn(),
        },
    },
}));

describe('Email Notification Handler', () => {
    it('should simulate sending and log to the database', async () => {
        const payload = {
            userId: 'user_123',
            email: 'test@example.com',
            subject: 'Test',
            body: 'Hello',
        };

        (prisma.notification.create as jest.Mock).mockResolvedValue({
            id: '1',
            status: 'sent',
        });

        await handleEmailNotification(payload);

        expect(prisma.notification.create).toHaveBeenCalledWith({
            data: {
                userId: 'user_123',
                type: 'email',
                content: expect.stringContaining('test@example.com'),
                status: 'sent',
            },
        });
    });
});
