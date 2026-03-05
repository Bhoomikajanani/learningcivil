'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { DashboardStatCard } from '@/components/dashboard/DashboardStatCard';
import { ProgressBar } from '@/components/dashboard/ProgressBar';
import { ProtectedRoute } from '@/components/shared/ProtectedRoute';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';
import { useAuth } from '@/hooks/useAuth';
import { dashboardApi, enrollmentApi } from '@/lib/api';
import type { Enrollment } from '@/lib/types';

interface DashboardState {
  stats: {
    totalEnrolled: number;
    completedCount: number;
    averageProgress: number;
  };
  enrollments: Enrollment[];
}

export function DashboardView() {
  const { user, updateProfile } = useAuth();
  const router = useRouter();
  const [registrationNotice, setRegistrationNotice] = useState('');
  const [dashboard, setDashboard] = useState<DashboardState | null>(null);
  const [certificates, setCertificates] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [profile, setProfile] = useState({ name: user?.name || '', headline: user?.headline || '', bio: user?.bio || '' });

  const loadData = async () => {
    try {
      setLoading(true);
      const [dashboardResponse, certificateResponse] = await Promise.all([dashboardApi.overview(), enrollmentApi.certificates()]);
      setDashboard(dashboardResponse.data);
      setCertificates(certificateResponse.data || []);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const searchParams = new URLSearchParams(window.location.search);
    if (searchParams.get('registered') === '1') {
      setRegistrationNotice('Registration confirmed. Your account is ready.');
      router.replace('/dashboard');
    }
  }, [router]);

  useEffect(() => {
    setProfile({
      name: user?.name || '',
      headline: user?.headline || '',
      bio: user?.bio || ''
    });
  }, [user]);

  const handleProgressUpdate = async (enrollmentId: string, progress: number) => {
    try {
      await enrollmentApi.updateProgress(enrollmentId, progress);
      await loadData();
      setMessage('Progress updated successfully');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to update progress');
    }
  };

  const handleProfileUpdate = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      await updateProfile(profile);
      setMessage('Profile updated');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to update profile');
    }
  };

  return (
    <ProtectedRoute>
      <section className="space-y-8 px-4 py-12 lg:px-6 lg:py-16">
        <div className="mx-auto w-full max-w-7xl space-y-8">
          <header>
            <h1 className="text-3xl font-semibold sm:text-4xl">Student Dashboard</h1>
            <p className="mt-2 text-sm text-foreground/72">Track your learning progress, update profile details, and access certificates.</p>
          </header>

          {registrationNotice ? (
            <div className="flex items-center justify-between gap-3 rounded-xl border border-green-400/50 bg-green-500/10 px-4 py-2 text-sm text-green-700 dark:text-green-300">
              <span>{registrationNotice}</span>
              <button type="button" onClick={() => setRegistrationNotice('')} className="text-xs font-semibold">
                Dismiss
              </button>
            </div>
          ) : null}
          {message ? <p className="rounded-xl border border-border/70 bg-card/70 px-4 py-2 text-sm">{message}</p> : null}

          {loading || !dashboard ? (
            <LoadingSpinner label="Loading dashboard..." />
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-3">
                <DashboardStatCard label="Enrolled Courses" value={dashboard.stats.totalEnrolled} />
                <DashboardStatCard label="Completed" value={dashboard.stats.completedCount} />
                <DashboardStatCard label="Average Progress" value={`${dashboard.stats.averageProgress}%`} />
              </div>

              <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="space-y-4 rounded-3xl border border-border/70 bg-card/70 p-6 shadow-glass">
                  <h2 className="text-xl font-semibold">Enrolled Courses</h2>
                  {dashboard.enrollments.length === 0 ? (
                    <p className="text-sm text-foreground/70">You have not enrolled in any courses yet.</p>
                  ) : (
                    <div className="space-y-4">
                      {dashboard.enrollments.map((enrollment) => (
                        <article key={enrollment._id} className="rounded-2xl border border-border/70 bg-background/60 p-4">
                          <div className="flex flex-wrap items-center gap-4">
                            <div className="relative h-16 w-24 overflow-hidden rounded-lg">
                              <Image
                                src={enrollment.course.thumbnail}
                                alt={enrollment.course.title}
                                fill
                                sizes="96px"
                                className="object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <p className="font-semibold">{enrollment.course.title}</p>
                              <p className="text-xs text-foreground/65">{enrollment.course.category}</p>
                            </div>
                            <span className="text-sm font-semibold">{enrollment.progress}%</span>
                          </div>

                          <div className="mt-3">
                            <ProgressBar value={enrollment.progress} />
                          </div>

                          <div className="mt-3 flex flex-wrap items-center gap-2">
                            {[25, 50, 75, 100].map((value) => (
                              <button
                                key={value}
                                type="button"
                                onClick={() => handleProgressUpdate(enrollment._id, value)}
                                className="rounded-full border border-border/70 px-3 py-1 text-xs hover:bg-muted"
                              >
                                Mark {value}%
                              </button>
                            ))}
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-6">
                  <form onSubmit={handleProfileUpdate} className="rounded-3xl border border-border/70 bg-card/70 p-6 shadow-glass">
                    <h2 className="text-xl font-semibold">Profile</h2>
                    <div className="mt-4 space-y-3">
                      <label className="grid gap-1 text-sm">
                        <span>Name</span>
                        <input
                          value={profile.name}
                          onChange={(event) => setProfile((state) => ({ ...state, name: event.target.value }))}
                          className="rounded-xl border border-border/70 bg-background/70 px-3 py-2 outline-none transition focus:border-primary"
                        />
                      </label>
                      <label className="grid gap-1 text-sm">
                        <span>Headline</span>
                        <input
                          value={profile.headline}
                          onChange={(event) => setProfile((state) => ({ ...state, headline: event.target.value }))}
                          className="rounded-xl border border-border/70 bg-background/70 px-3 py-2 outline-none transition focus:border-primary"
                        />
                      </label>
                      <label className="grid gap-1 text-sm">
                        <span>Bio</span>
                        <textarea
                          rows={4}
                          value={profile.bio}
                          onChange={(event) => setProfile((state) => ({ ...state, bio: event.target.value }))}
                          className="rounded-xl border border-border/70 bg-background/70 px-3 py-2 outline-none transition focus:border-primary"
                        />
                      </label>
                      <button type="submit" className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-background">
                        Save Profile
                      </button>
                    </div>
                  </form>

                  <div className="rounded-3xl border border-border/70 bg-card/70 p-6 shadow-glass">
                    <h2 className="text-xl font-semibold">Certificates</h2>
                    {certificates.length === 0 ? (
                      <p className="mt-3 text-sm text-foreground/70">Complete a course to unlock certificates.</p>
                    ) : (
                      <ul className="mt-3 space-y-2 text-sm">
                        {certificates.map((certificate) => (
                          <li key={certificate._id} className="rounded-xl border border-border/70 bg-background/70 p-3">
                            <p className="font-semibold">{certificate.course.title}</p>
                            <a
                              href={certificate.certificateUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-xs text-primary underline"
                            >
                              View Certificate
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </ProtectedRoute>
  );
}

