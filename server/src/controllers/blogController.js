import mongoose from 'mongoose';
import { Blog } from '../models/Blog.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const getBlogs = asyncHandler(async (req, res) => {
  const { category, search, page = 1, limit = 10 } = req.query;

  const filter = { published: true };

  if (category) {
    filter.category = category;
  }

  if (search) {
    const regex = new RegExp(search, 'i');
    filter.$or = [{ title: regex }, { excerpt: regex }, { content: regex }];
  }

  const skip = (Number(page) - 1) * Number(limit);

  const [blogs, total] = await Promise.all([
    Blog.find(filter)
      .sort({ publishedAt: -1, createdAt: -1 })
      .populate('author', 'name avatar')
      .skip(skip)
      .limit(Number(limit)),
    Blog.countDocuments(filter)
  ]);

  res.status(200).json({
    success: true,
    data: blogs,
    pagination: {
      page: Number(page),
      limit: Number(limit),
      total,
      totalPages: Math.ceil(total / Number(limit))
    }
  });
});

export const getBlogBySlug = asyncHandler(async (req, res) => {
  const blog = await Blog.findOne({ slug: req.params.slug, published: true }).populate('author', 'name avatar headline');

  if (!blog) {
    res.status(404);
    throw new Error('Blog not found');
  }

  res.status(200).json({ success: true, data: blog });
});

export const createBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.create({ ...req.body, author: req.user._id });
  res.status(201).json({ success: true, data: blog });
});

export const updateBlog = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400);
    throw new Error('Invalid blog ID');
  }

  const blog = await Blog.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true
  });

  if (!blog) {
    res.status(404);
    throw new Error('Blog not found');
  }

  res.status(200).json({ success: true, data: blog });
});

export const deleteBlog = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400);
    throw new Error('Invalid blog ID');
  }

  const blog = await Blog.findById(id);

  if (!blog) {
    res.status(404);
    throw new Error('Blog not found');
  }

  await blog.deleteOne();

  res.status(200).json({ success: true, message: 'Blog deleted successfully' });
});

