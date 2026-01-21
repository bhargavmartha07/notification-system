import dotenv from 'dotenv';
dotenv.config();

export const config = {
  rabbitmqUrl: process.env.RABBITMQ_URL || 'amqp://localhost',
  databaseUrl: process.env.DATABASE_URL!,
  queueName: 'notifications_queue',
};