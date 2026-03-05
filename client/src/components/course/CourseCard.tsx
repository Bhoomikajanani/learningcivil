import Image from 'next/image';
import Link from 'next/link';
import { Clock3, Star, Users } from 'lucide-react';
import type { Course } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';

export function CourseCard({ course }: { course: Course }) {
  const amount = course.pricing.discountedAmount ?? course.pricing.amount;

  return (
    <article className="group overflow-hidden rounded-2xl border border-border/70 bg-card/70 shadow-glass backdrop-blur transition hover:-translate-y-1 hover:border-primary/40">
      <div className="relative h-52 overflow-hidden">
        <Image
          src={course.thumbnail}
          alt={course.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-primary/15 px-3 py-1 font-semibold text-primary">{course.category}</span>
          <span className="rounded-full border border-border/80 px-3 py-1 text-foreground/70">{course.level}</span>
        </div>
        <h3 className="line-clamp-2 text-lg font-semibold leading-snug">{course.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm text-foreground/72">{course.shortDescription}</p>

        <div className="mt-4 grid grid-cols-3 gap-2 text-xs text-foreground/68">
          <span className="inline-flex items-center gap-1">
            <Clock3 className="h-3.5 w-3.5" /> {course.duration}
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="h-3.5 w-3.5" /> {course.enrollmentCount}
          </span>
          <span className="inline-flex items-center gap-1">
            <Star className="h-3.5 w-3.5" /> {course.rating}
          </span>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <div>
            {course.pricing.discountedAmount ? (
              <p className="text-xs text-foreground/50 line-through">{formatCurrency(course.pricing.amount, course.pricing.currency)}</p>
            ) : null}
            <p className="text-lg font-semibold">{formatCurrency(amount, course.pricing.currency)}</p>
          </div>
          <Link
            href={`/courses/${course.slug}`}
            className="rounded-full bg-foreground px-4 py-2 text-xs font-semibold text-background transition group-hover:bg-primary"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}

