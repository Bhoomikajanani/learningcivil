import Image from 'next/image';
import { studentStories } from '@/data/mock';
import { SectionHeading } from '@/components/shared/SectionHeading';

export function SuccessStories() {
  return (
    <section className="px-4 py-20 lg:px-6">
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeading
          eyebrow="Success stories"
          title="Students who transformed their careers"
          description="Real journeys from learners who upskilled and unlocked new opportunities."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {studentStories.map((story) => (
            <article
              key={story.name}
              className="rounded-2xl border border-border/70 bg-card/70 p-5 shadow-glass backdrop-blur"
            >
              <div className="relative mb-4 h-48 overflow-hidden rounded-xl">
                <Image src={story.image} alt={story.name} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" />
              </div>
              <h3 className="text-lg font-semibold">{story.name}</h3>
              <p className="text-sm text-primary">{story.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-foreground/72">{story.story}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
