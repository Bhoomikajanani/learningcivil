'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { enrollmentApi } from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';

interface EnrollButtonProps {
  courseId: string;
}

export function EnrollButton({ courseId }: EnrollButtonProps) {
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    try {
      setLoading(true);
      setMessage('');
      await enrollmentApi.enroll(courseId);
      setMessage('Enrollment successful. Visit your dashboard to start learning.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to enroll right now');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button
        type="button"
        disabled={loading}
        onClick={handleEnroll}
        className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-background transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? 'Enrolling...' : 'Enroll Now'}
      </button>
      {message ? <p className="mt-3 text-xs text-foreground/72">{message}</p> : null}
    </div>
  );
}

