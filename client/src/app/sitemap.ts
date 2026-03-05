import type { MetadataRoute } from 'next';
import { getBlogs, getCourses } from '@/lib/server-api';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const [courses, blogs] = await Promise.all([getCourses(), getBlogs()]);

  const staticRoutes: MetadataRoute.Sitemap = [
    '',
    '/courses',
    '/blog',
    '/about',
    '/contact',
    '/login',
    '/signup',
    '/dashboard',
    '/admin'
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8
  }));

  const courseRoutes: MetadataRoute.Sitemap = courses.map((course) => ({
    url: `${siteUrl}/courses/${course.slug}`,
    lastModified: new Date(course.updatedAt),
    changeFrequency: 'weekly',
    priority: 0.9
  }));

  const programRoutes: MetadataRoute.Sitemap = courses.map((course) => ({
    url: `${siteUrl}/programs/${course.slug}`,
    lastModified: new Date(course.updatedAt),
    changeFrequency: 'weekly',
    priority: 0.8
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogs.map((blog) => ({
    url: `${siteUrl}/blog/${blog.slug}`,
    lastModified: new Date(blog.createdAt),
    changeFrequency: 'monthly',
    priority: 0.7
  }));

  return [...staticRoutes, ...courseRoutes, ...programRoutes, ...blogRoutes];
}

