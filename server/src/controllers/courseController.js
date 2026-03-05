import mongoose from 'mongoose';
import { Course } from '../models/Course.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const getCourses = asyncHandler(async (req, res) => {
  const { category, search, featured, page = 1, limit = 12 } = req.query;

  const filter = { published: true };

  if (category) {
    filter.category = category;
  }

  if (search) {
    const regex = new RegExp(search, 'i');
    filter.$or = [{ title: regex }, { shortDescription: regex }, { skills: regex }];
  }

  if (featured !== undefined) {
    filter.featured = featured;
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [courses, total] = await Promise.all([
    Course.find(filter)
      .sort({ featured: -1, createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Course.countDocuments(filter)
  ]);

  res.status(200).json({
    success: true,
    data: courses,
    pagination: {
      page: Number(page),
      limit: Number(limit),
      total,
      totalPages: Math.ceil(total / Number(limit))
    }
  });
});

export const getCourseBySlug = asyncHandler(async (req, res) => {
  const course = await Course.findOne({ slug: req.params.slug, published: true });

  if (!course) {
    res.status(404);
    throw new Error('Course not found');
  }

  res.status(200).json({ success: true, data: course });
});

export const createCourse = asyncHandler(async (req, res) => {
  const course = await Course.create(req.body);
  res.status(201).json({ success: true, data: course });
});

export const updateCourse = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400);
    throw new Error('Invalid course ID');
  }

  const course = await Course.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true
  });

  if (!course) {
    res.status(404);
    throw new Error('Course not found');
  }

  res.status(200).json({ success: true, data: course });
});

export const deleteCourse = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400);
    throw new Error('Invalid course ID');
  }

  const course = await Course.findById(id);
  if (!course) {
    res.status(404);
    throw new Error('Course not found');
  }

  await course.deleteOne();

  res.status(200).json({ success: true, message: 'Course deleted successfully' });
});

