import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about Nova Path, our mission, and the team behind our learning programs.',
  alternates: {
    canonical: '/about'
  }
};

const teamMembers = [
  {
    name: 'Ananya Rao',
    role: 'CEO & Co-founder',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80'
  },
  {
    name: 'Marcus Chen',
    role: 'Head of Curriculum',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80'
  },
  {
    name: 'Sofia Khan',
    role: 'Director of Student Success',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80'
  }
];

export default function AboutPage() {
  return (
    <section className="px-4 py-14 lg:px-6 lg:py-20">
      <div className="mx-auto w-full max-w-7xl space-y-16">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex rounded-full border border-border/70 bg-card/70 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-foreground/62">
            About us
          </span>
          <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">Building careers through guided, outcome-driven learning</h1>
          <p className="mt-5 text-base text-foreground/74 sm:text-lg">
            Nova Path started with a simple belief: upskilling should be practical, mentored, and connected to real job outcomes. Our programs blend live sessions, studio assignments, and career coaching.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-border/70 bg-card/70 p-7 shadow-glass backdrop-blur">
            <h2 className="text-2xl font-semibold">Our Story</h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground/75">
              Founded by educators and hiring leaders, Nova Path was designed to bridge the gap between traditional courses and industry expectations. Each cohort is built around practical project work and mentor feedback.
            </p>
          </article>

          <article className="rounded-3xl border border-border/70 bg-card/70 p-7 shadow-glass backdrop-blur">
            <h2 className="text-2xl font-semibold">Our Mission</h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground/75">
              We help ambitious professionals transition into high-growth careers in design, architecture, and technology with confidence, portfolio depth, and interview readiness.
            </p>
          </article>
        </div>

        <div>
          <h2 className="text-center text-3xl font-semibold">Leadership Team</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {teamMembers.map((member) => (
              <article key={member.name} className="rounded-2xl border border-border/70 bg-card/70 p-5 text-center shadow-glass">
                <div className="relative mx-auto h-48 w-full overflow-hidden rounded-xl">
                  <Image src={member.image} alt={member.name} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{member.name}</h3>
                <p className="text-sm text-foreground/65">{member.role}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

