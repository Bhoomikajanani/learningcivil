import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="px-4 py-20 lg:px-6">
      <div className="mx-auto max-w-3xl rounded-3xl border border-border/70 bg-card/70 p-10 text-center shadow-glass">
        <h1 className="text-4xl font-semibold">Page not found</h1>
        <p className="mt-3 text-sm text-foreground/70">The page you are looking for does not exist or may have moved.</p>
        <Link href="/" className="mt-6 inline-flex rounded-full bg-primary px-5 py-2 text-sm font-semibold text-background">
          Go to homepage
        </Link>
      </div>
    </section>
  );
}

