import { handleIncomingEvent } from '../src/api/services/event.service';
import { publishToQueue } from '../src/api/services/messageQueue.service';

jest.mock('../src/api/services/messageQueue.service');

describe('Event Service', () => {
    it('should publish event to the queue with a timestamp', async () => {
        const eventType = 'test_event';
        const payload = { foo: 'bar' };

        await handleIncomingEvent(eventType, payload);

        expect(publishToQueue).toHaveBeenCalledWith(
            'notifications_queue',
            expect.objectContaining({
                eventType,
                payload,
                timestamp: expect.any(String),
            })
        );
    });
});
