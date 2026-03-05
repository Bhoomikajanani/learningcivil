import { z } from 'zod';
import { objectIdSchema } from './common.js';

export const enrollmentProgressSchema = z.object({
  progress: z.number().int().min(0).max(100)
});

export const enrollParamsSchema = z.object({
  courseId: objectIdSchema
});

export const enrollmentIdParamsSchema = z.object({
  id: objectIdSchema
});

