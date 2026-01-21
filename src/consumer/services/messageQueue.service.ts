import * as amqp from 'amqplib';
import { config } from '../config';

export async function startConsuming(queueName: string, callback: (msg: any) => Promise<void>): Promise<void> {
    try {
        const connection = await amqp.connect(config.rabbitmqUrl);
        const channel = await connection.createChannel();

        const dlqName = `${queueName}_dlq`;

        // Assert DLQ
        await channel.assertQueue(dlqName, { durable: true });

        // Assert main queue with DLQ configuration
        await channel.assertQueue(queueName, {
            durable: true,
            arguments: {
                'x-dead-letter-exchange': '',
                'x-dead-letter-routing-key': dlqName,
            }
        });

        channel.prefetch(1);

        console.log(`[MQ] Waiting for messages in ${queueName}...`);

        channel.consume(queueName, async (msg) => {
            if (msg !== null) {
                try {
                    const content = JSON.parse(msg.content.toString());
                    await callback(content);
                    channel.ack(msg);
                } catch (error) {
                    console.error('[MQ] Error processing message:', error);

                    // Simple retry logic check
                    const deathHeader = msg.properties.headers?.['x-death']?.[0];
                    const retryCount = deathHeader?.count || 0;

                    if (retryCount < 3) {
                        console.log(`[MQ] Retrying message (count: ${retryCount + 1})...`);
                        channel.nack(msg, false, false); // Nack with requeue=false moves to DLQ
                    } else {
                        console.error(`[MQ] Max retries reached. Message moved to ${dlqName}`);
                        channel.nack(msg, false, false);
                    }
                }
            }
        });

        connection.on('close', () => {
            console.error('[MQ] Connection closed, exiting...');
            process.exit(1);
        });
    } catch (error) {
        console.error('[MQ] Error starting consumer:', error);
        throw error;
    }
}
