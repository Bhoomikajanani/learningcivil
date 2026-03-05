import Link from 'next/link';

const footerLinks = [
  { title: 'Programs', links: [{ href: '/courses', label: 'All Courses' }, { href: '/blog', label: 'Insights' }] },
  { title: 'Company', links: [{ href: '/about', label: 'About' }, { href: '/contact', label: 'Contact' }] },
  {
    title: 'Platform',
    links: [
      { href: '/login', label: 'Login' },
      { href: '/signup', label: 'Create Account' },
      { href: '/dashboard', label: 'Dashboard' }
    ]
  }
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-card/30">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 py-16 lg:grid-cols-[1.5fr_2fr] lg:px-6">
        <div>
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary font-bold text-background">NP</span>
            <span className="text-lg font-semibold">Nova Path</span>
          </Link>
          <p className="mt-4 max-w-md text-sm text-foreground/70">
            Career accelerators for design, architecture, and technology professionals. Learn from experts and build job-ready portfolios.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-foreground/60">{group.title}</h3>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-foreground/75 transition hover:text-foreground">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-border/50 py-5 text-center text-xs text-foreground/60">
        © {new Date().getFullYear()} Nova Path. All rights reserved.
      </div>
    </footer>
  );
}

