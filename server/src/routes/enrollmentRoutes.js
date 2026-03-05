import express from 'express';
import {
  enrollInCourse,
  getMyCertificates,
  getMyEnrollments,
  updateEnrollmentProgress
} from '../controllers/enrollmentController.js';
import { authorize, protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  enrollmentIdParamsSchema,
  enrollmentProgressSchema,
  enrollParamsSchema
} from '../validators/enrollmentValidator.js';

const router = express.Router();

router.use(protect);

router.get('/me', getMyEnrollments);
router.get('/certificates/me', getMyCertificates);
router.post('/:courseId', validate({ params: enrollParamsSchema }), enrollInCourse);
router.patch(
  '/:id/progress',
  validate({ params: enrollmentIdParamsSchema, body: enrollmentProgressSchema }),
  updateEnrollmentProgress
);

export default router;

