import Image from 'next/image';
import Link from 'next/link';
import type { Blog } from '@/lib/types';
import { formatDate } from '@/lib/utils';

export function BlogCard({ blog }: { blog: Blog }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-border/70 bg-card/70 shadow-glass backdrop-blur transition hover:-translate-y-1">
      <div className="relative h-52 overflow-hidden">
        <Image
          src={blog.coverImage}
          alt={blog.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <div className="mb-2 flex items-center justify-between gap-3 text-xs text-foreground/60">
          <span className="rounded-full bg-accent/20 px-3 py-1 font-semibold text-foreground/80">{blog.category}</span>
          <span>{formatDate(blog.publishedAt)}</span>
        </div>
        <h3 className="line-clamp-2 text-xl font-semibold leading-snug">{blog.title}</h3>
        <p className="mt-3 line-clamp-3 text-sm text-foreground/72">{blog.excerpt}</p>
        <Link
          href={`/blog/${blog.slug}`}
          className="mt-5 inline-flex text-sm font-semibold text-primary transition hover:opacity-80"
        >
          Read article ?
        </Link>
      </div>
    </article>
  );
}

