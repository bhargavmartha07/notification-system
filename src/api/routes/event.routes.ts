import { Router } from 'express';
import { publishEvent } from '../controllers/event.controller';
import { authenticateApiKey } from '../middleware/auth.middleware';
import { validateEventPayload } from '../middleware/validation.middleware';

import { rateLimit } from 'express-rate-limit';

const router = Router();

const eventRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        status: 'error',
        message: 'Too many requests from this IP, please try again after 15 minutes'
    }
});

// Now using real security, validation and rate limiting
router.post('/events', eventRateLimiter, authenticateApiKey, validateEventPayload, publishEvent);

export default router;