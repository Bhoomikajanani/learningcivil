import type { Metadata } from 'next';
import { Manrope, Sora } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AuthProvider } from '@/providers/AuthProvider';
import { ThemeProvider } from '@/providers/ThemeProvider';

const sora = Sora({ subsets: ['latin'], variable: '--font-heading' });
const manrope = Manrope({ subsets: ['latin'], variable: '--font-body' });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Nova Path | Career Accelerators for Designers and Builders',
    template: '%s | Nova Path'
  },
  description:
    'Nova Path offers mentor-led online programs in design, architecture, and technology with career-focused outcomes.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Nova Path',
    title: 'Nova Path | Career Accelerators for Designers and Builders',
    description:
      'Mentor-led cohort programs with live feedback, project portfolios, and career support to help you level up.'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nova Path | Career Accelerators for Designers and Builders',
    description:
      'Mentor-led cohort programs with live feedback, project portfolios, and career support to help you level up.'
  },
  alternates: {
    canonical: '/'
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sora.variable} ${manrope.variable} font-[var(--font-body)] antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <AuthProvider>
            <div className="min-h-screen">
              <Navbar />
              <main className="mx-auto w-full max-w-[1920px]">{children}</main>
              <Footer />
            </div>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

