'use client';

import { AdminPanel } from '@/components/admin/AdminPanel';
import { ProtectedRoute } from '@/components/shared/ProtectedRoute';

export function AdminPageView() {
  return (
    <ProtectedRoute requireAdmin>
      <section className="px-4 py-12 lg:px-6 lg:py-16">
        <div className="mx-auto w-full max-w-7xl space-y-6">
          <header>
            <h1 className="text-3xl font-semibold sm:text-4xl">Admin Panel</h1>
            <p className="mt-2 text-sm text-foreground/72">Manage courses, users, and blog posts from a single control center.</p>
          </header>
          <AdminPanel />
        </div>
      </section>
    </ProtectedRoute>
  );
}

