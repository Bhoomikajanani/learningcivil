import type { Metadata } from 'next';
import { BlogCatalog } from '@/components/blog/BlogCatalog';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { getBlogs } from '@/lib/server-api';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Articles on design, technology, architecture, and career growth for aspiring professionals.',
  alternates: {
    canonical: '/blog'
  }
};

export default async function BlogPage() {
  const blogs = await getBlogs();

  return (
    <section className="px-4 py-14 lg:px-6 lg:py-20">
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeading
          eyebrow="Insights"
          title="Guides, stories, and industry perspectives"
          description="Learn from experts, hiring managers, and successful learners."
        />
        <BlogCatalog blogs={blogs} />
      </div>
    </section>
  );
}

