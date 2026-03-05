import { ContactMessage } from '../models/ContactMessage.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { sendEmail } from '../utils/emailService.js';

export const submitContactForm = asyncHandler(async (req, res) => {
  const { name, email, subject, message } = req.body;

  const contact = await ContactMessage.create({
    name,
    email,
    subject,
    message
  });

  const recipient = process.env.CONTACT_RECEIVER || process.env.SMTP_USER;

  if (recipient) {
    await sendEmail({
      to: recipient,
      subject: `[Website Contact] ${subject}`,
      text: `From: ${name} (${email})\n\n${message}`,
      html: `<p><strong>From:</strong> ${name} (${email})</p><p>${message}</p>`
    });
  }

  res.status(201).json({ success: true, data: contact, message: 'Message sent successfully' });
});

export const getContactMessages = asyncHandler(async (req, res) => {
  const messages = await ContactMessage.find().sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    data: messages
  });
});

