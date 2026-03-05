'use client';

import { motion } from 'framer-motion';
import { CourseCard } from '@/components/course/CourseCard';
import { SectionHeading } from '@/components/shared/SectionHeading';
import type { Course } from '@/lib/types';

export function FeaturedPrograms({ courses }: { courses: Course[] }) {
  return (
    <section className="px-4 py-20 lg:px-6">
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeading
          eyebrow="Featured"
          title="Career-focused programs built for modern teams"
          description="Learn from instructors who work at top product, architecture, and design companies."
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course, index) => (
            <motion.div
              key={course._id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <CourseCard course={course} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
