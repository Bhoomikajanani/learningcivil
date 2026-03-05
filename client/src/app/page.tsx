import dynamic from 'next/dynamic';
import type { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { CompanyLogos } from '@/components/sections/CompanyLogos';
import { CTASection } from '@/components/sections/CTASection';
import { FeaturedPrograms } from '@/components/sections/FeaturedPrograms';
import { SuccessStories } from '@/components/sections/SuccessStories';
import { getFeaturedCourses } from '@/lib/server-api';

const TestimonialsCarousel = dynamic(
  () => import('@/components/sections/TestimonialsCarousel').then((module) => module.TestimonialsCarousel),
  { ssr: false }
);

export const metadata: Metadata = {
  title: 'Online Programs for Design and Architecture Careers',
  description:
    'Upskill with mentor-led programs in product design, architecture, and technology. Build projects and accelerate your career.',
  alternates: {
    canonical: '/'
  }
};

export default async function HomePage() {
  const featuredCourses = await getFeaturedCourses();

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'Nova Path',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    sameAs: [],
    description:
      'Nova Path offers cohort-based online learning programs for design, architecture, and technology careers.'
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <HeroSection />
      <CompanyLogos />
      <FeaturedPrograms courses={featuredCourses} />
      <SuccessStories />
      <TestimonialsCarousel />
      <CTASection />
    </>
  );
}

