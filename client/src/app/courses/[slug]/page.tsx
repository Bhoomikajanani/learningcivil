import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Clock3, Star, Users } from 'lucide-react';
import { EnrollButton } from '@/components/course/EnrollButton';
import { getCourseBySlug } from '@/lib/server-api';
import { formatCurrency } from '@/lib/utils';

interface CourseDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: CourseDetailPageProps): Promise<Metadata> {
  const course = await getCourseBySlug(params.slug);

  if (!course) {
    return {
      title: 'Course Not Found'
    };
  }

  return {
    title: course.title,
    description: course.shortDescription,
    openGraph: {
      title: course.title,
      description: course.shortDescription,
      images: [{ url: course.thumbnail }]
    },
    alternates: {
      canonical: `/courses/${course.slug}`
    }
  };
}

export default async function CourseDetailPage({ params }: CourseDetailPageProps) {
  const course = await getCourseBySlug(params.slug);

  if (!course) {
    notFound();
  }

  const courseSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.shortDescription,
    provider: {
      '@type': 'Organization',
      name: 'Nova Path'
    }
  };

  return (
    <section className="px-4 py-14 lg:px-6 lg:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }} />
      <div className="mx-auto w-full max-w-7xl space-y-10">
        <Link href="/courses" className="text-sm text-foreground/70 hover:text-foreground">
          ? Back to courses
        </Link>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="relative h-72 overflow-hidden rounded-3xl sm:h-[420px]">
              <Image src={course.thumbnail} alt={course.title} fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
              <span className="rounded-full bg-primary/15 px-3 py-1 font-semibold text-primary">{course.category}</span>
              <span className="rounded-full border border-border/80 px-3 py-1 text-foreground/70">{course.level}</span>
            </div>

            <h1 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">{course.title}</h1>
            <p className="mt-4 text-base text-foreground/75">{course.description}</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <InfoBadge icon={<Clock3 className="h-4 w-4" />} label={course.duration} />
              <InfoBadge icon={<Users className="h-4 w-4" />} label={`${course.enrollmentCount} enrolled`} />
              <InfoBadge icon={<Star className="h-4 w-4" />} label={`${course.rating} rating`} />
            </div>

            <div className="mt-10">
              <h2 className="text-2xl font-semibold">Curriculum Modules</h2>
              <div className="mt-4 space-y-3">
                {course.modules.map((module, index) => (
                  <div key={`${module.title}-${index}`} className="rounded-2xl border border-border/70 bg-card/70 p-5 shadow-glass">
                    <h3 className="text-lg font-semibold">{module.title}</h3>
                    <p className="mt-2 text-sm text-foreground/72">{module.summary}</p>
                    {module.lessons.length ? (
                      <ul className="mt-3 space-y-1 text-sm text-foreground/68">
                        {module.lessons.map((lesson) => (
                          <li key={`${module.title}-${lesson.title}`}>
                            • {lesson.title} ({lesson.duration})
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl border border-border/70 bg-card/75 p-6 shadow-glass backdrop-blur">
              <h2 className="text-xl font-semibold">Program Details</h2>
              <div className="mt-4 space-y-3 text-sm text-foreground/72">
                <p>Duration: {course.duration}</p>
                <p>Level: {course.level}</p>
                <p>Category: {course.category}</p>
              </div>
              <div className="mt-5">
                {course.pricing.discountedAmount ? (
                  <p className="text-sm text-foreground/55 line-through">{formatCurrency(course.pricing.amount, course.pricing.currency)}</p>
                ) : null}
                <p className="text-3xl font-semibold">
                  {formatCurrency(course.pricing.discountedAmount ?? course.pricing.amount, course.pricing.currency)}
                </p>
              </div>
              <div className="mt-5">
                <EnrollButton courseId={course._id} />
              </div>
            </div>

            <div className="rounded-3xl border border-border/70 bg-card/75 p-6 shadow-glass backdrop-blur">
              <h3 className="text-lg font-semibold">Instructor</h3>
              <div className="mt-3 flex items-center gap-3">
                <div className="relative h-14 w-14 overflow-hidden rounded-full">
                  <Image
                    src={course.instructor.image}
                    alt={course.instructor.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold">{course.instructor.name}</p>
                  <p className="text-xs text-foreground/65">{course.instructor.title}</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-foreground/72">{course.instructor.bio}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function InfoBadge({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-xl border border-border/70 bg-card/70 px-3 py-2 text-sm">
      {icon}
      <span>{label}</span>
    </div>
  );
}

