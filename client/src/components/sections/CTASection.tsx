import Link from 'next/link';

export function CTASection() {
  return (
    <section className="px-4 py-20 lg:px-6">
      <div className="mx-auto w-full max-w-6xl rounded-[2rem] border border-border/70 bg-[radial-gradient(circle_at_top_left,rgba(46,196,182,0.35),transparent_50%),linear-gradient(135deg,rgba(255,255,255,0.6),rgba(255,255,255,0.3))] p-8 shadow-glass backdrop-blur sm:p-12 dark:bg-[radial-gradient(circle_at_top_left,rgba(46,196,182,0.2),transparent_50%),linear-gradient(135deg,rgba(15,23,42,0.7),rgba(15,23,42,0.55))]">
        <h3 className="text-3xl font-semibold leading-tight sm:text-4xl">Start your learning journey with expert mentorship today</h3>
        <p className="mt-4 max-w-2xl text-sm text-foreground/75 sm:text-base">
          Get a personalized path based on your background, goals, and timeline. Admissions advisors can help you choose
          the right cohort.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/signup" className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-background transition hover:opacity-90">
            Create Free Account
          </Link>
          <Link href="/contact" className="rounded-full border border-border px-6 py-3 text-sm font-semibold transition hover:bg-card/80">
            Book a Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
