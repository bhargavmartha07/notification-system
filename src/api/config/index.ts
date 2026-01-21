import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: process.env.PORT || 3000,
  rabbitmqUrl: process.env.RABBITMQ_URL || 'amqp://localhost',
  apiKey: process.env.API_KEY || 'supersecretapikey',
};