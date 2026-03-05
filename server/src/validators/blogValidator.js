import { z } from 'zod';
import { objectIdSchema, paginationQuerySchema } from './common.js';

export const createBlogSchema = z.object({
  title: z.string().trim().min(8).max(180),
  excerpt: z.string().trim().min(20).max(260),
  content: z.string().trim().min(60),
  coverImage: z.string().url(),
  category: z.enum(['Design', 'Career', 'Technology', 'Architecture', 'Student Stories']),
  tags: z
    .array(z.string().trim().min(1).max(40))
    .max(20)
    .default([])
    .transform((tags) => Array.from(new Set(tags))),
  seo: z
    .object({
      metaTitle: z.string().trim().max(80).optional(),
      metaDescription: z.string().trim().max(160).optional()
    })
    .strict()
    .optional(),
  published: z.boolean().optional()
}).strict();

export const updateBlogSchema = createBlogSchema.partial();

export const blogQuerySchema = paginationQuerySchema.extend({
  category: z.string().optional(),
  search: z.string().trim().max(80).optional()
});

export const slugParamSchema = z.object({
  slug: z.string().trim().min(2).max(200)
});

export const idParamSchema = z.object({
  id: objectIdSchema
});

