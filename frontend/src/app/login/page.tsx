'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { Button } from '@/components/ui/Button';
import { Input, PasswordInput } from '@/components/ui/Input';
import { api, userMessage } from '@/lib/api';
import { homeFor } from '@/lib/auth';

const TERMS_VERSION = '2026-11-28';
const TERMS_ACCEPTANCE_KEY = 'mallhub_terms_accepted_version';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);
  const [termsBusy, setTermsBusy] = useState(false);
  const [destination, setDestination] = useState('/dashboard');

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const { user } = await api.login({ email, password });
      const nextPage = homeFor(user.role);
      setDestination(nextPage);

      // Ask again whenever the published Terms version changes.
      const acceptedVersion = window.localStorage.getItem(TERMS_ACCEPTANCE_KEY);
      if (acceptedVersion === TERMS_VERSION) {
        router.replace(nextPage);
      } else {
        setTermsOpen(true);
      }
    } catch (err) {
      setError(userMessage(err, 'Unable to sign in.'));
    } finally {
      setLoading(false);
    }
  };

  const acceptTerms = () => {
    setTermsBusy(true);
    try {
      window.localStorage.setItem(TERMS_ACCEPTANCE_KEY, TERMS_VERSION);
      setTermsOpen(false);
      router.replace(destination);
    } finally {
      setTermsBusy(false);
    }
  };

  const cancelTerms = async () => {
    setTermsBusy(true);
    try {
      await api.logout().catch(() => {});
      setTermsOpen(false);
      setError('You must agree to the Terms and Conditions to access your MallHub account.');
    } finally {
      setTermsBusy(false);
    }
  };

  return (
    <>
      <AuthLayout
        title="Welcome back"
        subtitle="Sign in to your account to continue"
        footer={
          <>
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="font-medium text-ink hover:underline">
              Sign up
            </Link>
          </>
        }
      >
        <form onSubmit={onSubmit} className="space-y-5" noValidate>
          <Input
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <div>
            <PasswordInput
              label="Password"
              autoComplete="current-password"
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <div className="mt-2 text-right">
              <Link
                href="/forgot-password"
                className="text-[13px] text-muted transition-colors hover:text-ink"
              >
                Forgot Password?
              </Link>
            </div>
          </div>

          {error && (
            <p className="rounded-lg bg-dangerSoft/8 px-3 py-2.5 text-[13px] text-dangerSoft">
              {error}
            </p>
          )}

          <Button type="submit" size="lg" fullWidth loading={loading}>
            Sign In
          </Button>
        </form>
      </AuthLayout>

      {termsOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="terms-dialog-title"
        >
          <section className="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <header className="shrink-0 border-b border-line px-5 py-4 sm:px-8">
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
                MallHub Legal Agreement
              </p>
              <h2 id="terms-dialog-title" className="text-xl font-semibold text-ink sm:text-2xl">
                Our Terms and Conditions
              </h2>
              <p className="mt-1 text-sm text-muted">
                Please read the terms carefully before continuing to your account.
              </p>
            </header>

            <div className="min-h-0 flex-1 bg-cream">
              <iframe
                title="MallHub Terms and Conditions"
                src="/terms"
                className="h-full min-h-[48vh] w-full border-0 sm:min-h-[58vh]"
              />
            </div>

            <footer className="flex shrink-0 flex-col-reverse gap-3 border-t border-line bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-end sm:px-8">
              <button
                type="button"
                onClick={cancelTerms}
                disabled={termsBusy}
                className="rounded-xl border border-line px-6 py-3 text-sm font-semibold text-ink transition hover:bg-cream disabled:cursor-not-allowed disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={acceptTerms}
                disabled={termsBusy}
                className="rounded-xl bg-brand-700 px-7 py-3 text-sm font-semibold text-white transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {termsBusy ? 'Please wait…' : 'I Agree'}
              </button>
            </footer>
          </section>
        </div>
      )}
    </>
  );
}
