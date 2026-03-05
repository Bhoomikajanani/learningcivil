import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn('mx-auto mb-10 max-w-3xl text-center', className)}>
      {eyebrow ? (
        <span className="mb-3 inline-flex rounded-full border border-border/70 bg-card/70 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-foreground/70">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base text-foreground/72">{description}</p> : null}
    </div>
  );
}

