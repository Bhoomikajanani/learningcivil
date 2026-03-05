import express from 'express';
import { getContactMessages, submitContactForm } from '../controllers/contactController.js';
import { authorize, protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { contactSchema } from '../validators/contactValidator.js';

const router = express.Router();

router.post('/', validate({ body: contactSchema }), submitContactForm);
router.get('/', protect, authorize('admin'), getContactMessages);

export default router;

