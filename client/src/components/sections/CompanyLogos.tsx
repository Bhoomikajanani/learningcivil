import { companyLogos } from '@/data/mock';

export function CompanyLogos() {
  return (
    <section className="px-4 py-12 lg:px-6">
      <div className="mx-auto w-full max-w-7xl">
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.24em] text-foreground/55">
          Learners hired by teams at
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {companyLogos.map((name) => (
            <div
              key={name}
              className="rounded-xl border border-border/70 bg-card/65 px-4 py-3 text-center text-sm font-semibold text-foreground/70 shadow-glass backdrop-blur"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
