import mongoose from 'mongoose';
import { Course } from '../models/Course.js';
import { Enrollment } from '../models/Enrollment.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

const buildCertificateUrl = (enrollmentId) => `https://certificates.example.com/${enrollmentId}`;

export const enrollInCourse = asyncHandler(async (req, res) => {
  const { courseId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(courseId)) {
    res.status(400);
    throw new Error('Invalid course ID');
  }

  const course = await Course.findById(courseId);
  if (!course || !course.published) {
    res.status(404);
    throw new Error('Course not found');
  }

  const existingEnrollment = await Enrollment.findOne({ user: req.user._id, course: courseId });

  if (existingEnrollment) {
    res.status(409);
    throw new Error('You are already enrolled in this course');
  }

  const enrollment = await Enrollment.create({
    user: req.user._id,
    course: courseId
  });

  await Course.findByIdAndUpdate(courseId, {
    $inc: { enrollmentCount: 1 }
  });

  res.status(201).json({ success: true, data: enrollment });
});

export const getMyEnrollments = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({ user: req.user._id })
    .populate('course')
    .sort({ createdAt: -1 });

  res.status(200).json({ success: true, data: enrollments });
});

export const updateEnrollmentProgress = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400);
    throw new Error('Invalid enrollment ID');
  }

  const enrollment = await Enrollment.findById(id);
  if (!enrollment) {
    res.status(404);
    throw new Error('Enrollment not found');
  }

  const isOwner = enrollment.user.toString() === req.user._id.toString();
  const isAdmin = req.user.role === 'admin';

  if (!isOwner && !isAdmin) {
    res.status(403);
    throw new Error('You do not have permission to update this enrollment');
  }

  enrollment.progress = req.body.progress;

  if (req.body.progress >= 100) {
    enrollment.status = 'completed';
    enrollment.completedAt = new Date();
    if (!enrollment.certificateUrl) {
      enrollment.certificateUrl = buildCertificateUrl(enrollment._id);
    }
  } else {
    enrollment.status = 'active';
    enrollment.completedAt = undefined;
    enrollment.certificateUrl = '';
  }

  await enrollment.save();

  res.status(200).json({ success: true, data: enrollment });
});

export const getMyCertificates = asyncHandler(async (req, res) => {
  const certificates = await Enrollment.find({
    user: req.user._id,
    status: 'completed',
    certificateUrl: { $ne: '' }
  })
    .populate('course', 'title slug thumbnail')
    .sort({ completedAt: -1 });

  res.status(200).json({ success: true, data: certificates });
});

