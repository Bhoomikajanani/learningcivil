'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';

export default function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [justRegistered, setJustRegistered] = useState(false);
  const { signup, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user && !justRegistered) {
      router.replace(user.role === 'admin' ? '/admin' : '/dashboard');
    }
  }, [justRegistered, router, user]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setSuccessMessage('');
    setLoading(true);

    try {
      await signup(form);
      setJustRegistered(true);
      setSuccessMessage('Registration successful. Welcome to Nova Path!');
      router.push('/dashboard?registered=1');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="px-4 py-16 lg:px-6">
      <div className="mx-auto w-full max-w-md rounded-3xl border border-border/70 bg-card/70 p-8 shadow-glass backdrop-blur">
        <h1 className="text-3xl font-semibold">Create your account</h1>
        <p className="mt-2 text-sm text-foreground/70">Start learning with mentor-led cohorts and project-based curriculum.</p>
        <p className="mt-1 text-xs text-foreground/60">
          Password must be at least 12 characters and include uppercase, lowercase, number, and special character.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-3">
          <label className="grid gap-1 text-sm">
            <span>Full name</span>
            <input
              required
              value={form.name}
              onChange={(event) => setForm((state) => ({ ...state, name: event.target.value }))}
              className="rounded-xl border border-border/70 bg-background/70 px-4 py-2.5 outline-none transition focus:border-primary"
            />
          </label>
          <label className="grid gap-1 text-sm">
            <span>Email</span>
            <input
              required
              type="email"
              value={form.email}
              onChange={(event) => setForm((state) => ({ ...state, email: event.target.value }))}
              className="rounded-xl border border-border/70 bg-background/70 px-4 py-2.5 outline-none transition focus:border-primary"
            />
          </label>
          <label className="grid gap-1 text-sm">
            <span>Password</span>
            <input
              required
              type="password"
              minLength={12}
              pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{12,}"
              title="Use at least 12 characters with uppercase, lowercase, number, and special character."
              value={form.password}
              onChange={(event) => setForm((state) => ({ ...state, password: event.target.value }))}
              className="rounded-xl border border-border/70 bg-background/70 px-4 py-2.5 outline-none transition focus:border-primary"
            />
          </label>

          {error ? <p className="text-sm text-red-500">{error}</p> : null}
          {successMessage ? <p className="text-sm text-green-600 dark:text-green-400">{successMessage}</p> : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-background transition hover:opacity-90 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating account...' : 'Signup'}
          </button>
        </form>

        <p className="mt-5 text-sm text-foreground/70">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-primary hover:underline">
            Login
          </Link>
        </p>
      </div>
    </section>
  );
}


