import { prisma } from '../../lib/prisma';

export const handleEmailNotification = async (payload: any) => {
    const { userId, email, subject, body } = payload;

    if (!userId || !email || !body) {
        throw new Error('Missing required fields for email notification');
    }

    // Simulate sending email
    console.log(`[Email Service] Sending email to ${email}: ${subject}`);

    // Simulate success
    const status = 'sent';

    await prisma.notification.create({
        data: {
            userId,
            type: 'email',
            content: `To: ${email}\nSubject: ${subject || 'No Subject'}\n\n${body}`,
            status,
        },
    });

    console.log(`[Handler] Logged email notification for user: ${userId} with status: ${status}`);
};
