import type { Metadata } from 'next';
import { DashboardView } from '@/components/dashboard/DashboardView';

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Track enrolled courses, progress, and certificates in your learning dashboard.',
  alternates: {
    canonical: '/dashboard'
  }
};

export default function DashboardPage() {
  return <DashboardView />;
}

