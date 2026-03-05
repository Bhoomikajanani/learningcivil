'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 pb-14 pt-16 sm:pt-20 lg:px-6">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_20%,rgba(46,196,182,0.18),transparent_35%),radial-gradient(circle_at_80%_10%,rgba(38,70,83,0.18),transparent_40%)]" />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="inline-flex rounded-full border border-border/80 bg-card/70 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-foreground/70">
            Live mentor-led programs
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Build a Future-Proof
            <span className="block text-primary">Design Career</span>
          </h1>
          <p className="mt-5 max-w-xl text-base text-foreground/72 sm:text-lg">
            Join cohort-based programs built with industry mentors, studio projects, and career acceleration support.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/courses"
              className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-background transition hover:opacity-90"
            >
              Explore Programs
            </Link>
            <Link href="/contact" className="rounded-full border border-border px-6 py-3 text-sm font-semibold transition hover:bg-muted">
              Talk to Advisor
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-foreground/70">
            <div>
              <p className="text-2xl font-semibold text-foreground">12K+</p>
              <p>Learners</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-foreground">94%</p>
              <p>Career outcomes</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-foreground">4.8/5</p>
              <p>Average rating</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          <div className="absolute -left-5 -top-5 h-24 w-24 rounded-full bg-accent/40 blur-2xl" />
          <div className="absolute -bottom-6 -right-6 h-28 w-28 rounded-full bg-primary/30 blur-2xl" />
          <div className="rounded-[2rem] border border-border/70 bg-card/70 p-3 shadow-glass backdrop-blur-xl">
            <Image
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
              alt="Students collaborating in a design studio"
              width={1200}
              height={800}
              priority
              className="h-[420px] w-full rounded-[1.6rem] object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
