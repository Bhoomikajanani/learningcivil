import express from 'express';
import {
  createCourse,
  deleteCourse,
  getCourseBySlug,
  getCourses,
  updateCourse
} from '../controllers/courseController.js';
import { authorize, protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  courseQuerySchema,
  createCourseSchema,
  idParamSchema,
  slugParamSchema,
  updateCourseSchema
} from '../validators/courseValidator.js';

const router = express.Router();

router
  .route('/')
  .get(validate({ query: courseQuerySchema }), getCourses)
  .post(protect, authorize('admin'), validate({ body: createCourseSchema }), createCourse);

router.get('/slug/:slug', validate({ params: slugParamSchema }), getCourseBySlug);
router.patch('/id/:id', protect, authorize('admin'), validate({ params: idParamSchema, body: updateCourseSchema }), updateCourse);
router.delete('/id/:id', protect, authorize('admin'), validate({ params: idParamSchema }), deleteCourse);

export default router;

