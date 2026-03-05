import { z } from 'zod';
import { objectIdSchema, paginationQuerySchema } from './common.js';

const lessonSchema = z.object({
  title: z.string().trim().min(2).max(100),
  duration: z.string().trim().min(2).max(40)
}).strict();

const moduleSchema = z.object({
  title: z.string().trim().min(2).max(120),
  summary: z.string().trim().min(5).max(500),
  lessons: z.array(lessonSchema).default([])
}).strict();

const pricingSchema = z
  .object({
    currency: z.string().trim().min(3).max(8).default('USD'),
    amount: z.number().nonnegative(),
    discountedAmount: z.number().nonnegative().optional()
  })
  .strict()
  .superRefine((value, ctx) => {
    if (value.discountedAmount !== undefined && value.discountedAmount > value.amount) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['discountedAmount'],
        message: 'Discounted amount cannot exceed the base amount'
      });
    }
  });

export const createCourseSchema = z.object({
  title: z.string().trim().min(4).max(140),
  category: z.enum(['Architecture', 'Interior Design', 'UI/UX', 'Product Design', 'Software', 'Business', 'Civil Engineering']),
  level: z.enum(['Beginner', 'Intermediate', 'Advanced']).optional(),
  shortDescription: z.string().trim().min(10).max(220),
  description: z.string().trim().min(40),
  thumbnail: z.string().url(),
  duration: z.string().trim().min(2).max(60),
  pricing: pricingSchema,
  instructor: z.object({
    name: z.string().trim().min(2).max(80),
    title: z.string().trim().min(2).max(120),
    bio: z.string().trim().min(10).max(800),
    image: z.string().url()
  }).strict(),
  modules: z.array(moduleSchema).max(30).default([]),
  skills: z
    .array(z.string().trim().min(1).max(50))
    .max(30)
    .transform((skills) => Array.from(new Set(skills))),
  featured: z.boolean().optional(),
  published: z.boolean().optional()
}).strict();

export const updateCourseSchema = createCourseSchema.partial();

export const courseQuerySchema = paginationQuerySchema.extend({
  category: z.string().optional(),
  search: z.string().trim().max(80).optional(),
  featured: z
    .union([z.string(), z.boolean()])
    .optional()
    .transform((val) => {
      if (val === undefined) return undefined;
      if (typeof val === 'boolean') return val;
      return val === 'true';
    })
});

export const slugParamSchema = z.object({
  slug: z.string().trim().min(2).max(200)
});

export const idParamSchema = z.object({
  id: objectIdSchema
});

