'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { Button } from '@/components/ui/Button';
import { Input, PasswordInput } from '@/components/ui/Input';
import { api, userMessage } from '@/lib/api';
import { homeFor } from '@/lib/auth';

const TERMS_VERSION = '2026-12-18';
const TERMS_ACCEPTANCE_KEY = 'mallhub_terms_accepted_version';

export default function SignupPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    firstName: '',
    email: '',
    password: '',
  });

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);
  const [termsBusy, setTermsBusy] = useState(false);
  const [destination, setDestination] = useState('/dashboard');

  const update = (key: keyof typeof form) => (value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const { user } = await api.signup(form);

      setDestination(homeFor(user.role));

      // Show Terms and Conditions after successful registration.
      setTermsOpen(true);
    } catch (err) {
      setError(userMessage(err, 'Unable to create account.'));
    } finally {
      setLoading(false);
    }
  };

  const acceptTerms = () => {
    setTermsBusy(true);

    try {
      window.localStorage.setItem(
        TERMS_ACCEPTANCE_KEY,
        TERMS_VERSION
      );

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

      setError(
        'You must agree to the Terms and Conditions to access your MallHub account.'
      );
    } finally {
      setTermsBusy(false);
    }
  };

  return (
    <>
      <AuthLayout
        title="Create account"
        subtitle="Start trading Amazon arbitrage lots today"
        footer={
          <>
            Already have an account?{' '}
            <Link
              href="/login"
              className="font-semibold text-green-700 hover:text-green-800"
            >
              Sign in
            </Link>
          </>
        }
      >
        <form onSubmit={onSubmit} className="space-y-4">
          <Input
            label="First name"
            placeholder="Alexandra"
            value={form.firstName}
            onChange={(e) => update('firstName')(e.target.value)}
            required
          />

          <Input
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="your@email.com"
            value={form.email}
            onChange={(e) => update('email')(e.target.value)}
            required
          />

          <PasswordInput
            label="Password"
            autoComplete="new-password"
            placeholder="••••••••••••"
            value={form.password}
            onChange={(e) => update('password')(e.target.value)}
            required
          />

          {error && (
            <p className="rounded-lg bg-dangerSoft/8 px-3 py-2.5 text-[13px] text-dangerSoft">
              {error}
            </p>
          )}

          <Button type="submit" size="lg" fullWidth loading={loading}>
            Create account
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

            <header className="border-b border-gray-200 px-5 py-5 sm:px-8">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-green-700">
                MallHub Legal Agreement
              </p>

              <h2
                id="terms-dialog-title"
                className="text-xl font-bold text-gray-900 sm:text-2xl"
              >
                Our Terms and Conditions
              </h2>

              <p className="mt-2 text-sm text-gray-600">
                Please read the terms carefully before continuing to your account.
              </p>
            </header>

            <div className="min-h-0 flex-1 bg-gray-50">
              <iframe
                title="MallHub Terms and Conditions"
                src="/terms"
                className="h-full min-h-[48vh] w-full border-0 sm:min-h-[58vh]"
              />
            </div>

            <footer className="flex flex-col-reverse gap-3 border-t border-gray-200 bg-white px-5 py-4 sm:flex-row sm:justify-end sm:px-8">

              <button
                type="button"
                onClick={cancelTerms}
                disabled={termsBusy}
                className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={acceptTerms}
                disabled={termsBusy}
                className="rounded-lg bg-green-600 px-7 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:opacity-50"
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
