import request from 'supertest';
import { app } from '../src/api/app';
import * as eventService from '../src/api/services/event.service';

jest.mock('../src/api/services/event.service');

describe('API Integration', () => {
    const API_KEY = 'my_super_secret_key_123';

    describe('POST /api/events', () => {
        it('should return 202 Accepted when valid payload and API key provided', async () => {
            (eventService.handleIncomingEvent as jest.Mock).mockResolvedValue(undefined);

            const response = await request(app)
                .post('/api/events')
                .set('x-api-key', API_KEY)
                .send({
                    eventType: 'email',
                    payload: { userId: '123', email: 'test@example.com', body: 'hello' }
                });

            expect(response.status).toBe(202);
            expect(response.body.status).toBe('success');
        });

        it('should return 401 Unauthorized when API key is missing', async () => {
            const response = await request(app)
                .post('/api/events')
                .send({
                    eventType: 'email',
                    payload: { userId: '123' }
                });

            expect(response.status).toBe(401);
        });

        it('should return 400 Bad Request when payload is invalid', async () => {
            const response = await request(app)
                .post('/api/events')
                .set('x-api-key', API_KEY)
                .send({
                    eventType: 'email'
                });

            expect(response.status).toBe(400);
        });
    });

    describe('GET /api/notifications/:userId', () => {
        it('should return 200 and list of notifications', async () => {
            const response = await request(app)
                .get('/api/notifications/user_123')
                .set('x-api-key', API_KEY);

            expect(response.status).toBe(200);
            expect(response.body.status).toBe('success');
            expect(response.body.data.notifications).toBeDefined();
        });
    });

    describe('PUT /api/notifications/:notificationId/read', () => {
        it('should return 404 if notification not found', async () => {
            const response = await request(app)
                .put('/api/notifications/non-existent-id/read')
                .set('x-api-key', API_KEY);

            expect(response.status).toBe(404);
        });
    });
});
