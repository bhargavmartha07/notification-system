import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';

const eventSchema = z.object({
  eventType: z.string().min(1, "eventType is required"),
  // FIX: Explicitly define the record types for better TS support
  payload: z.record(z.string(), z.any()).refine((obj) => Object.keys(obj).length > 0, {
    message: "payload cannot be empty",
  }),
});

export const validateEventPayload = (req: Request, res: Response, next: NextFunction) => {
  const result = eventSchema.safeParse(req.body);
  
  if (!result.success) {
    return res.status(400).json({
      status: 'error',
      // FIX: Use result.error.issues to get the array of validation problems
      errors: result.error.issues.map(err => ({
        // Ensure path segments are joined correctly as strings
        field: err.path.map(p => String(p)).join('.'),
        message: err.message
      })),
    });
  }
  
  next();
};