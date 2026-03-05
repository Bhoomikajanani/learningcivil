import type { Metadata } from 'next';
import Link from 'next/link';
import { getCourses } from '@/lib/server-api';

export const metadata: Metadata = {
  title: 'Programs',
  description: 'Browse all cohort-based professional programs at Nova Path.',
  alternates: {
    canonical: '/programs'
  }
};

export default async function ProgramsPage() {
  const programs = await getCourses();

  return (
    <section className="px-4 py-14 lg:px-6 lg:py-20">
      <div className="mx-auto w-full max-w-7xl">
        <h1 className="text-4xl font-semibold">Programs</h1>
        <p className="mt-3 text-sm text-foreground/72">Select a program to view curriculum, instructors, pricing, and enrollment details.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {programs.map((program) => (
            <Link
              key={program._id}
              href={`/programs/${program.slug}`}
              className="rounded-2xl border border-border/70 bg-card/70 p-5 shadow-glass transition hover:-translate-y-1"
            >
              <p className="text-xs uppercase tracking-[0.15em] text-foreground/55">{program.category}</p>
              <h2 className="mt-2 text-lg font-semibold">{program.title}</h2>
              <p className="mt-2 text-sm text-foreground/72">{program.shortDescription}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

