import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getBlogBySlug } from '@/lib/server-api';
import { formatDate } from '@/lib/utils';

interface BlogDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: BlogDetailPageProps): Promise<Metadata> {
  const blog = await getBlogBySlug(params.slug);

  if (!blog) {
    return { title: 'Blog Not Found' };
  }

  return {
    title: blog.seo?.metaTitle || blog.title,
    description: blog.seo?.metaDescription || blog.excerpt,
    openGraph: {
      title: blog.seo?.metaTitle || blog.title,
      description: blog.seo?.metaDescription || blog.excerpt,
      images: [{ url: blog.coverImage }]
    },
    alternates: {
      canonical: `/blog/${blog.slug}`
    }
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const blog = await getBlogBySlug(params.slug);

  if (!blog) {
    notFound();
  }

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: blog.title,
    description: blog.excerpt,
    image: blog.coverImage,
    author: {
      '@type': 'Person',
      name: blog.author?.name || 'Nova Path Team'
    },
    datePublished: blog.publishedAt
  };

  return (
    <article className="px-4 py-14 lg:px-6 lg:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }} />
      <div className="mx-auto w-full max-w-4xl">
        <span className="inline-flex rounded-full bg-accent/20 px-4 py-1 text-xs font-semibold uppercase tracking-[0.12em]">
          {blog.category}
        </span>
        <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">{blog.title}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-foreground/62">
          <span>By {blog.author?.name || 'Nova Path Team'}</span>
          <span>•</span>
          <span>{formatDate(blog.publishedAt)}</span>
        </div>

        <div className="relative mt-8 h-[300px] overflow-hidden rounded-3xl sm:h-[440px]">
          <Image src={blog.coverImage} alt={blog.title} fill sizes="(max-width: 1024px) 100vw, 800px" className="object-cover" />
        </div>

        <div className="prose mt-8 max-w-none prose-headings:font-[var(--font-heading)] prose-p:text-foreground/80 dark:prose-invert">
          {blog.content.split('\n').map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </article>
  );
}

