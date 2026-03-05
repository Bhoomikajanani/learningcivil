'use client';

import { useState } from 'react';
import { contactApi } from '@/lib/api';

export function ContactPageView() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [responseMessage, setResponseMessage] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setResponseMessage('');

    try {
      const response = await contactApi.submit(form);
      setResponseMessage(response.message || 'Message sent successfully');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setResponseMessage(error instanceof Error ? error.message : 'Unable to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="px-4 py-14 lg:px-6 lg:py-20">
      <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-border/70 bg-card/70 p-7 shadow-glass backdrop-blur">
          <h1 className="text-3xl font-semibold sm:text-4xl">Contact Us</h1>
          <p className="mt-3 text-sm text-foreground/72">
            Have questions about programs, admissions, or partnerships? Send us a message and we will respond within 24
            hours.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-3">
            <label className="grid gap-1 text-sm">
              <span>Name</span>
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
              <span>Subject</span>
              <input
                required
                value={form.subject}
                onChange={(event) => setForm((state) => ({ ...state, subject: event.target.value }))}
                className="rounded-xl border border-border/70 bg-background/70 px-4 py-2.5 outline-none transition focus:border-primary"
              />
            </label>
            <label className="grid gap-1 text-sm">
              <span>Message</span>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(event) => setForm((state) => ({ ...state, message: event.target.value }))}
                className="rounded-xl border border-border/70 bg-background/70 px-4 py-2.5 outline-none transition focus:border-primary"
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-background transition hover:opacity-90 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>

            {responseMessage ? <p className="text-sm text-foreground/75">{responseMessage}</p> : null}
          </form>
        </div>

        <div className="space-y-4">
          <div className="rounded-3xl border border-border/70 bg-card/70 p-7 shadow-glass backdrop-blur">
            <h2 className="text-xl font-semibold">Visit or Call</h2>
            <p className="mt-3 text-sm text-foreground/72">Nova Path Learning Center, Bangalore, India</p>
            <p className="mt-1 text-sm text-foreground/72">+91 98765 43210</p>
            <p className="mt-1 text-sm text-foreground/72">hello@novapath.com</p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-border/70 shadow-glass">
            <iframe
              title="Nova Path office location"
              src="https://www.google.com/maps?q=Bangalore,+India&output=embed"
              width="100%"
              height="380"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}


