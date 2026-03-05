'use client';

import { useMemo, useState } from 'react';
import type { Blog } from '@/lib/types';
import { BlogCard } from './BlogCard';

export function BlogCatalog({ blogs }: { blogs: Blog[] }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => ['All', ...new Set(blogs.map((blog) => blog.category))], [blogs]);

  const filteredBlogs = useMemo(() => {
    if (selectedCategory === 'All') return blogs;
    return blogs.filter((blog) => blog.category === selectedCategory);
  }, [blogs, selectedCategory]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              selectedCategory === category
                ? 'bg-primary text-background'
                : 'border border-border/70 bg-card/70 text-foreground/70 hover:bg-muted'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {filteredBlogs.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border/80 bg-card/50 p-10 text-center text-sm text-foreground/70">
          No posts in this category yet.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredBlogs.map((blog) => (
            <BlogCard key={blog._id} blog={blog} />
          ))}
        </div>
      )}
    </div>
  );
}

