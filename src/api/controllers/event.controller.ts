import { Request, Response } from 'express';
import * as eventService from '../services/event.service';

export const publishEvent = async (req: Request, res: Response) => {
  try {
    const { eventType, payload } = req.body;

    // Delegate to the service layer
    await eventService.handleIncomingEvent(eventType, payload);

    // 202 Accepted: The request is received but processing happens in the background
    return res.status(202).json({
      status: 'success',
      message: 'Event accepted and queued for processing',
    });
  } catch (error) {
    console.error('Error in publishEvent controller:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Internal server error while processing event',
    });
  }
};