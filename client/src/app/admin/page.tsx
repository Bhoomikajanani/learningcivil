import type { Metadata } from 'next';
import { AdminPageView } from '@/components/admin/AdminPageView';

export const metadata: Metadata = {
  title: 'Admin Panel',
  description: 'Manage courses, users, and blog content using the Nova Path admin panel.',
  alternates: {
    canonical: '/admin'
  }
};

export default function AdminPage() {
  return <AdminPageView />;
}

