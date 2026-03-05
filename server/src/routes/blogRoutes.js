import express from 'express';
import { createBlog, deleteBlog, getBlogBySlug, getBlogs, updateBlog } from '../controllers/blogController.js';
import { authorize, protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  blogQuerySchema,
  createBlogSchema,
  idParamSchema,
  slugParamSchema,
  updateBlogSchema
} from '../validators/blogValidator.js';

const router = express.Router();

router
  .route('/')
  .get(validate({ query: blogQuerySchema }), getBlogs)
  .post(protect, authorize('admin'), validate({ body: createBlogSchema }), createBlog);

router.get('/slug/:slug', validate({ params: slugParamSchema }), getBlogBySlug);
router.patch('/id/:id', protect, authorize('admin'), validate({ params: idParamSchema, body: updateBlogSchema }), updateBlog);
router.delete('/id/:id', protect, authorize('admin'), validate({ params: idParamSchema }), deleteBlog);

export default router;

