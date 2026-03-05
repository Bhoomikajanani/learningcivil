'use client';

import { useMemo, useState } from 'react';
import type { Course } from '@/lib/types';
import { CourseCard } from './CourseCard';

export function CoursesCatalog({ courses }: { courses: Course[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [search, setSearch] = useState('');

  const categories = useMemo(() => ['All', ...new Set(courses.map((course) => course.category))], [courses]);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const categoryMatch = selectedCategory === 'All' || course.category === selectedCategory;
      const searchMatch =
        !search ||
        course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.shortDescription.toLowerCase().includes(search.toLowerCase());

      return categoryMatch && searchMatch;
    });
  }, [courses, search, selectedCategory]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border/70 bg-card/70 p-4 shadow-glass backdrop-blur">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search courses by title or keyword"
            className="w-full rounded-xl border border-border/70 bg-background/70 px-4 py-2.5 text-sm outline-none transition focus:border-primary"
          />

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  selectedCategory === category
                    ? 'bg-primary text-background'
                    : 'border border-border/70 bg-background/70 text-foreground/75 hover:bg-muted'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredCourses.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border/80 bg-card/50 p-10 text-center text-sm text-foreground/70">
          No courses found for this filter.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredCourses.map((course) => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}

