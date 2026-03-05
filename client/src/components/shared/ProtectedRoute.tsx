'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { LoadingSpinner } from './LoadingSpinner';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
}

export function ProtectedRoute({ children, requireAdmin = false }: ProtectedRouteProps) {
  const { loading, isAuthenticated, isAdmin } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    if (!isAuthenticated) {
      router.replace('/login');
      return;
    }

    if (requireAdmin && !isAdmin) {
      router.replace('/dashboard');
    }
  }, [isAdmin, isAuthenticated, loading, requireAdmin, router]);

  if (loading) return <LoadingSpinner label="Checking authentication..." />;

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-3xl rounded-2xl border border-border/70 bg-card/70 p-8 text-center shadow-glass backdrop-blur">
        <h2 className="text-xl font-semibold">Please sign in to continue</h2>
        <p className="mt-2 text-sm text-foreground/70">Your dashboard and enrolled programs are available after login.</p>
        <Link
          href="/login"
          className="mt-4 inline-flex rounded-full bg-primary px-5 py-2 text-sm font-semibold text-background"
        >
          Go to Login
        </Link>
      </div>
    );
  }

  if (requireAdmin && !isAdmin) {
    return <LoadingSpinner label="Checking admin permissions..." />;
  }

  return <>{children}</>;
}

