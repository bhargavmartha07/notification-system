import { publishToQueue } from './messageQueue.service';

export const handleIncomingEvent = async (eventType: string, payload: any) => {
  const eventMessage = {
    eventType,
    payload,
    timestamp: new Date().toISOString(),
  };

  const QUEUE_NAME = 'notifications_queue';

  // Call the MQ utility to send the data
  await publishToQueue(QUEUE_NAME, eventMessage);
};