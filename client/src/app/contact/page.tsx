import type { Metadata } from 'next';
import { ContactPageView } from '@/components/contact/ContactPageView';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with the Nova Path team for admissions, partnerships, and support.',
  alternates: {
    canonical: '/contact'
  }
};

export default function ContactPage() {
  return <ContactPageView />;
}


