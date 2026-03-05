import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Clock3, CheckCircle2 } from 'lucide-react';
import { EnrollButton } from '@/components/course/EnrollButton';
import { getCourseBySlug } from '@/lib/server-api';
import { formatCurrency } from '@/lib/utils';

interface ProgramPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: ProgramPageProps): Promise<Metadata> {
  const program = await getCourseBySlug(params.slug);

  if (!program) {
    return { title: 'Program Not Found' };
  }

  return {
    title: `${program.title} Program`,
    description: program.shortDescription,
    alternates: {
      canonical: `/programs/${program.slug}`
    }
  };
}

export default async function ProgramDetailPage({ params }: ProgramPageProps) {
  const program = await getCourseBySlug(params.slug);

  if (!program) {
    notFound();
  }

  return (
    <section className="px-4 py-14 lg:px-6 lg:py-20">
      <div className="mx-auto w-full max-w-7xl space-y-10">
        <Link href="/courses" className="text-sm text-foreground/70 hover:text-foreground">
          ? Back to all programs
        </Link>

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">{program.title}</h1>
            <p className="mt-4 text-base text-foreground/72">{program.description}</p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border/70 bg-card/70 p-4 shadow-glass">
                <p className="text-xs uppercase tracking-[0.2em] text-foreground/55">Program Duration</p>
                <p className="mt-2 inline-flex items-center gap-2 text-lg font-semibold">
                  <Clock3 className="h-4 w-4 text-primary" />
                  {program.duration}
                </p>
              </div>
              <div className="rounded-2xl border border-border/70 bg-card/70 p-4 shadow-glass">
                <p className="text-xs uppercase tracking-[0.2em] text-foreground/55">Pricing</p>
                <p className="mt-2 text-lg font-semibold">
                  {formatCurrency(program.pricing.discountedAmount ?? program.pricing.amount, program.pricing.currency)}
                </p>
              </div>
            </div>

            <div className="mt-8">
              <h2 className="text-2xl font-semibold">Program Overview</h2>
              <div className="mt-4 space-y-3 text-sm text-foreground/74">
                {program.modules.map((module, index) => (
                  <div key={`${module.title}-${index}`} className="rounded-xl border border-border/70 bg-card/60 p-4">
                    <p className="font-semibold">{module.title}</p>
                    <p className="mt-1">{module.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-border/70 bg-card/70 p-6 shadow-glass">
              <h3 className="text-lg font-semibold">What you will gain</h3>
              <ul className="mt-3 space-y-2 text-sm text-foreground/75">
                {program.skills.map((skill) => (
                  <li key={skill} className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-5">
            <div className="relative h-[420px] overflow-hidden rounded-3xl">
              <Image src={program.thumbnail} alt={program.title} fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
            </div>

            <div className="rounded-3xl border border-border/70 bg-card/75 p-6 shadow-glass">
              <h3 className="text-lg font-semibold">Instructor Details</h3>
              <div className="mt-3 flex items-center gap-3">
                <div className="relative h-14 w-14 overflow-hidden rounded-full">
                  <Image src={program.instructor.image} alt={program.instructor.name} fill sizes="56px" className="object-cover" />
                </div>
                <div>
                  <p className="font-semibold">{program.instructor.name}</p>
                  <p className="text-xs text-foreground/65">{program.instructor.title}</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-foreground/72">{program.instructor.bio}</p>
              <div className="mt-5">
                <EnrollButton courseId={program._id} />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

