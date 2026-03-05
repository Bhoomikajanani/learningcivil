import mongoose from 'mongoose';
import slugify from 'slugify';

const lessonSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    duration: { type: String, required: true, trim: true }
  },
  { _id: false }
);

const moduleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    summary: { type: String, required: true, trim: true },
    lessons: { type: [lessonSchema], default: [] }
  },
  { _id: false }
);

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 4,
      maxlength: 140
    },
    slug: {
      type: String,
      unique: true,
      index: true
    },
    category: {
      type: String,
      required: true,
      enum: ['Architecture', 'Interior Design', 'UI/UX', 'Product Design', 'Software', 'Business', 'Civil Engineering']
    },
    level: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      default: 'Beginner'
    },
    shortDescription: {
      type: String,
      required: true,
      maxlength: 220
    },
    description: {
      type: String,
      required: true
    },
    thumbnail: {
      type: String,
      required: true
    },
    duration: {
      type: String,
      required: true
    },
    pricing: {
      currency: { type: String, default: 'USD' },
      amount: { type: Number, required: true, min: 0 },
      discountedAmount: { type: Number, min: 0 }
    },
    instructor: {
      name: { type: String, required: true },
      title: { type: String, required: true },
      bio: { type: String, required: true },
      image: { type: String, required: true }
    },
    modules: {
      type: [moduleSchema],
      default: []
    },
    skills: {
      type: [String],
      default: []
    },
    featured: {
      type: Boolean,
      default: false
    },
    enrollmentCount: {
      type: Number,
      default: 0
    },
    rating: {
      type: Number,
      default: 4.7,
      min: 0,
      max: 5
    },
    published: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

courseSchema.pre('validate', function setSlug(next) {
  if (this.isModified('title') || !this.slug) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
  next();
});

export const Course = mongoose.model('Course', courseSchema);

