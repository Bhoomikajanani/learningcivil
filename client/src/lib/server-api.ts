import { mockBlogs, mockCourses } from '@/data/mock';
import type { Blog, Course } from './types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

async function safeFetch<T>(url: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(url, {
      headers: {
        Accept: 'application/json'
      },
      next: {
        revalidate: 120
      }
    });

    if (!response.ok) {
      return fallback;
    }

    const payload = await response.json();
    const data = payload.data;

    if (Array.isArray(data) && data.length === 0 && Array.isArray(fallback) && fallback.length > 0) {
      return fallback;
    }

    return data ?? fallback;
  } catch {
    return fallback;
  }
}

export const getCourses = () => safeFetch<Course[]>(`${API_BASE_URL}/courses`, mockCourses);

export const getFeaturedCourses = async () => {
  const courses = await getCourses();
  return courses.filter((item) => item.featured).slice(0, 3);
};

export const getCourseBySlug = async (slug: string) => {
  const fallback = mockCourses.find((course) => course.slug === slug) ?? null;
  return safeFetch<Course | null>(`${API_BASE_URL}/courses/slug/${slug}`, fallback);
};

export const getBlogs = () => safeFetch<Blog[]>(`${API_BASE_URL}/blogs`, mockBlogs);

export const getBlogBySlug = async (slug: string) => {
  const fallback = mockBlogs.find((blog) => blog.slug === slug) ?? null;
  return safeFetch<Blog | null>(`${API_BASE_URL}/blogs/slug/${slug}`, fallback);
};


