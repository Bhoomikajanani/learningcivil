import mongoose from 'mongoose';
import slugify from 'slugify';

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 8,
      maxlength: 180
    },
    slug: {
      type: String,
      unique: true,
      index: true
    },
    excerpt: {
      type: String,
      required: true,
      maxlength: 260
    },
    content: {
      type: String,
      required: true
    },
    coverImage: {
      type: String,
      required: true
    },
    category: {
      type: String,
      required: true,
      enum: ['Design', 'Career', 'Technology', 'Architecture', 'Student Stories']
    },
    tags: {
      type: [String],
      default: []
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    seo: {
      metaTitle: { type: String, default: '' },
      metaDescription: { type: String, default: '' }
    },
    published: {
      type: Boolean,
      default: true
    },
    publishedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

blogSchema.pre('validate', function setSlug(next) {
  if (this.isModified('title') || !this.slug) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
  next();
});

export const Blog = mongoose.model('Blog', blogSchema);

