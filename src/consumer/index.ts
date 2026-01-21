import { startConsuming } from './services/messageQueue.service';
import { handleEmailNotification } from './handlers/email.handler';
import { handleInAppNotification } from './handlers/inApp.handler';
import { config } from './config';
import { prisma } from '../lib/prisma';

async function processEvent(event: any) {
  const { eventType, payload } = event;
  console.log(`[Consumer] Processing event: ${eventType}`);

  try {
    switch (eventType) {
      case 'email':
        await handleEmailNotification(payload);
        break;
      case 'in-app':
        await handleInAppNotification(payload);
        break;
      default:
        console.warn(`[Consumer] Unknown event type: ${eventType}`);
    }
  } catch (error) {
    console.error(`[Consumer] Error handling event ${eventType}:`, error);
    throw error; // Rethrow to trigger nack in service
  }
}

async function start() {
  try {
    // Verify DB connection
    await prisma.$connect();
    console.log('[Consumer] Connected to database');

    const QUEUE_NAME = config.queueName || 'notifications_queue';
    await startConsuming(QUEUE_NAME, processEvent);
  } catch (error) {
    console.error('[Consumer] Failed to start:', error);
    process.exit(1);
  }
}

start();