import express from 'express';
import { config } from './config/index';
import eventRoutes from './routes/event.routes';
import notificationRoutes from './routes/notification.routes';

const app = express();
app.use(express.json());

app.use('/api', eventRoutes);
app.use('/api', notificationRoutes);

app.get('/', (req, res) => {
    res.send('🚀 Notification System API is running!');
});

export { app };
