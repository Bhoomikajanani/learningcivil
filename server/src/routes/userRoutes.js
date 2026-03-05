import express from 'express';
import { deleteUser, getUsers, updateUserRole } from '../controllers/userController.js';
import { authorize, protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { z } from 'zod';
import { objectIdSchema } from '../validators/common.js';

const roleSchema = z.object({ role: z.enum(['student', 'admin']) }).strict();
const idParamSchema = z.object({ id: objectIdSchema });

const router = express.Router();

router.use(protect, authorize('admin'));

router.get('/', getUsers);
router.patch('/:id/role', validate({ params: idParamSchema, body: roleSchema }), updateUserRole);
router.delete('/:id', validate({ params: idParamSchema }), deleteUser);

export default router;

