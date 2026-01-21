import * as amqp from 'amqplib';
import { config } from '../config';

export async function publishToQueue(queueName: string, message: object): Promise<void> {
  let connection;
  try {
    connection = await amqp.connect(config.rabbitmqUrl);
    const channel = await connection.createChannel();

    const dlqName = `${queueName}_dlq`;

    // Assert DLQ first so it exists
    await channel.assertQueue(dlqName, { durable: true });

    // Ensure the main queue exists with matching DLQ configuration
    await channel.assertQueue(queueName, {
      durable: true,
      arguments: {
        'x-dead-letter-exchange': '',
        'x-dead-letter-routing-key': dlqName,
      }
    });

    // Convert object to Buffer for transmission
    const payload = Buffer.from(JSON.stringify(message));

    channel.sendToQueue(queueName, payload, { persistent: true });
    console.log(`[MQ] Successfully published to ${queueName}`);

    await channel.close();
  } catch (error) {
    console.error('[MQ] Error publishing message:', error);
    throw error;
  } finally {
    if (connection) await connection.close();
  }
}