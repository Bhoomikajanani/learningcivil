import type { Metadata } from 'next';
import { CoursesCatalog } from '@/components/course/CoursesCatalog';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { getCourses } from '@/lib/server-api';

export const metadata: Metadata = {
  title: 'Courses',
  description:
    'Explore career-oriented courses in design, architecture, and software with mentor feedback and project-based learning.',
  alternates: {
    canonical: '/courses'
  }
};

export default async function CoursesPage() {
  const courses = await getCourses();

  return (
    <section className="px-4 py-14 lg:px-6 lg:py-20">
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeading
          eyebrow="Courses"
          title="Find the right program for your next career leap"
          description="Compare formats, duration, and outcomes to choose a path tailored to your goals."
        />
        <CoursesCatalog courses={courses} />
      </div>
    </section>
  );
}

