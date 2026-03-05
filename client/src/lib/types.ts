export type UserRole = 'student' | 'admin';

export interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  headline?: string;
  bio?: string;
}

export interface CourseLesson {
  title: string;
  duration: string;
}

export interface CourseModule {
  title: string;
  summary: string;
  lessons: CourseLesson[];
}

export interface Course {
  _id: string;
  title: string;
  slug: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  shortDescription: string;
  description: string;
  thumbnail: string;
  duration: string;
  pricing: {
    currency: string;
    amount: number;
    discountedAmount?: number;
  };
  instructor: {
    name: string;
    title: string;
    bio: string;
    image: string;
  };
  modules: CourseModule[];
  skills: string[];
  featured: boolean;
  enrollmentCount: number;
  rating: number;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Blog {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  tags: string[];
  author: User;
  published: boolean;
  publishedAt: string;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
  };
  createdAt: string;
}

export interface Enrollment {
  _id: string;
  user: string;
  course: Course;
  progress: number;
  status: 'active' | 'completed';
  certificateUrl: string;
  startedAt: string;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardData {
  user: User;
  stats: {
    totalEnrolled: number;
    completedCount: number;
    averageProgress: number;
  };
  enrollments: Enrollment[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  token?: string;
  user?: User;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

