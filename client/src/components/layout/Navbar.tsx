'use client';

import { ChevronDown, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { mockCourses } from '@/data/mock';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/shared/ThemeToggle';

const navLinks = [
  { href: '/courses', label: 'Courses' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' }
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const { user, isAuthenticated, isAdmin, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 lg:px-6">
        <Link href="/" className="group inline-flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-sm font-bold text-background transition group-hover:scale-105">
            NP
          </span>
          <span className="font-semibold tracking-tight">Nova Path</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          <div className="relative">
            <button
              type="button"
              className="inline-flex items-center gap-1 text-sm text-foreground/80 transition hover:text-foreground"
              onClick={() => setProgramsOpen((value) => !value)}
              onBlur={() => setTimeout(() => setProgramsOpen(false), 120)}
            >
              Programs
              <ChevronDown className={cn('h-4 w-4 transition', programsOpen && 'rotate-180')} />
            </button>

            {programsOpen ? (
              <div className="absolute left-0 top-10 w-80 rounded-2xl border border-border/70 bg-card/90 p-4 shadow-glass backdrop-blur">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-foreground/60">Popular Programs</p>
                <div className="space-y-2">
                  {mockCourses.slice(0, 3).map((course) => (
                    <Link
                      key={course._id}
                      href={`/programs/${course.slug}`}
                      className="block rounded-xl px-3 py-2 transition hover:bg-muted/70"
                    >
                      <p className="text-sm font-medium">{course.title}</p>
                      <p className="text-xs text-foreground/65">{course.category}</p>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-sm text-foreground/80 transition hover:text-foreground',
                pathname === link.href && 'text-foreground'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          {!isAuthenticated ? (
            <>
              <Link href="/login" className="text-sm text-foreground/80 hover:text-foreground">
                Login
              </Link>
              <Link
                href="/signup"
                className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-background transition hover:opacity-90"
              >
                Start Learning
              </Link>
            </>
          ) : (
            <>
              <Link href={isAdmin ? '/admin' : '/dashboard'} className="text-sm text-foreground/80 hover:text-foreground">
                {isAdmin ? 'Admin' : 'Dashboard'}
              </Link>
              <button
                type="button"
                onClick={() => logout()}
                className="rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground/90 transition hover:bg-muted"
              >
                Logout
              </button>
              <span className="text-xs text-foreground/60">{user?.name}</span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((value) => !value)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border/70 bg-card/70 lg:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen ? (
        <div className="border-t border-border/60 bg-background/95 px-4 py-4 lg:hidden">
          <div className="space-y-2">
            <Link href="/courses" className="block rounded-lg px-3 py-2 text-sm hover:bg-muted" onClick={() => setMobileOpen(false)}>
              Courses
            </Link>
            <Link href="/blog" className="block rounded-lg px-3 py-2 text-sm hover:bg-muted" onClick={() => setMobileOpen(false)}>
              Blog
            </Link>
            <Link href="/about" className="block rounded-lg px-3 py-2 text-sm hover:bg-muted" onClick={() => setMobileOpen(false)}>
              About
            </Link>
            <Link href="/contact" className="block rounded-lg px-3 py-2 text-sm hover:bg-muted" onClick={() => setMobileOpen(false)}>
              Contact
            </Link>
            <Link href="/dashboard" className="block rounded-lg px-3 py-2 text-sm hover:bg-muted" onClick={() => setMobileOpen(false)}>
              Dashboard
            </Link>
            {isAdmin ? (
              <Link href="/admin" className="block rounded-lg px-3 py-2 text-sm hover:bg-muted" onClick={() => setMobileOpen(false)}>
                Admin Panel
              </Link>
            ) : null}
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl border border-border/70 bg-card/70 p-3">
            <ThemeToggle />
            {!isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Link href="/login" className="text-sm" onClick={() => setMobileOpen(false)}>
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-background"
                  onClick={() => setMobileOpen(false)}
                >
                  Signup
                </Link>
              </div>
            ) : (
              <button
                type="button"
                onClick={async () => {
                  await logout();
                  setMobileOpen(false);
                }}
                className="rounded-full border border-border px-4 py-1.5 text-xs"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}

