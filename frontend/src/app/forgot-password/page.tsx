'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { Button } from '@/components/ui/Button';
import { Input, PasswordInput } from '@/components/ui/Input';
import { api, userMessage } from '@/lib/api';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [requestToken, setRequestToken] = useState('');
  const [status, setStatus] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedToken = sessionStorage.getItem('mallhub_reset_token');

    if (savedToken) {
      setRequestToken(savedToken);
    }
  }, []);

  useEffect(() => {
    if (!requestToken || status === 'approved' || status === 'rejected' || status === 'expired') {
      return;
    }

    let active = true;

    const checkStatus = async () => {
      try {
        const result = await api.checkPasswordResetStatus(requestToken);

        if (active) {
          setStatus(result.status);
        }
      } catch {
        // Keep checking if a temporary network error occurs.
      }
    };

    checkStatus();

    const timer = window.setInterval(checkStatus, 5000);

    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [requestToken, status]);

  const submitRequest = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);

    try {
      const result = await api.forgotPassword({ email });
      sessionStorage.setItem('mallhub_reset_token', result.requestToken);
      setRequestToken(result.requestToken);
      setStatus('pending');
      setMessage(result.message);
    } catch (err) {
      setError(userMessage(err, 'Unable to submit your request.'));
    } finally {
      setLoading(false);
    }
  };

  const submitNewPassword = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setMessage(null);

    if (password !== confirmPassword) {
      setError('The passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      const result = await api.resetPassword({
        requestToken,
        password,
      });

      sessionStorage.removeItem('mallhub_reset_token');
      setRequestToken('');
      setStatus('completed');
      setMessage(result.message);
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      setError(userMessage(err, 'Unable to change your password.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Forgot Password"
      subtitle="Reset your MallHub account password"
      footer={
        <Link href="/login" className="font-medium text-ink hover:underline">
          Back to Sign In
        </Link>
      }
    >
      {!requestToken && (
        <form onSubmit={submitRequest} className="space-y-5" noValidate>
          <Input
            label="Registered Email"
            type="email"
            autoComplete="email"
            placeholder="your@email.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          {error && (
            <p className="rounded-lg bg-dangerSoft/8 px-3 py-2.5 text-[13px] text-dangerSoft">
              {error}
            </p>
          )}

          <Button type="submit" size="lg" fullWidth loading={loading}>
            Submit Request
          </Button>
        </form>
      )}

      {requestToken && status === 'pending' && (
        <div className="space-y-4 text-center">
          <p className="text-sm text-muted">
            Your password reset request has been submitted. Please wait while the administrator reviews it through Telegram.
          </p>
          <p className="text-sm font-medium text-ink">
            Waiting for administrator approval...
          </p>
        </div>
      )}

      {requestToken && status === 'approved' && (
        <form onSubmit={submitNewPassword} className="space-y-5">
          <p className="text-sm text-muted">
            Your request has been approved. You can now create a new password.
          </p>

          <PasswordInput
            label="New Password"
            autoComplete="new-password"
            placeholder="Enter new password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />

          <PasswordInput
            label="Confirm New Password"
            autoComplete="new-password"
            placeholder="Confirm new password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
          />

          {error && (
            <p className="rounded-lg bg-dangerSoft/8 px-3 py-2.5 text-[13px] text-dangerSoft">
              {error}
            </p>
          )}

          <Button type="submit" size="lg" fullWidth loading={loading}>
            Change Password
          </Button>
        </form>
      )}

      {requestToken && (status === 'rejected' || status === 'expired') && (
        <div className="space-y-4">
          <p className="text-sm text-dangerSoft">
            {status === 'rejected'
              ? 'Your password reset request was rejected.'
              : 'Your password reset request has expired.'}
          </p>

          <Button
            type="button"
            size="lg"
            fullWidth
            onClick={() => {
              sessionStorage.removeItem('mallhub_reset_token');
              setRequestToken('');
              setStatus('');
              setError(null);
              setMessage(null);
            }}
          >
            Submit a New Request
          </Button>
        </div>
      )}

      {status === 'completed' && message && (
        <div className="space-y-4">
          <p className="text-sm text-green-600">{message}</p>
          <Button
            type="button"
            size="lg"
            fullWidth
            onClick={() => {
              window.location.href = '/login';
            }}
          >
            Go to Sign In
          </Button>
        </div>
      )}

      {message && status !== 'completed' && (
        <p className="mt-4 text-sm text-muted">{message}</p>
      )}

      {error && !requestToken && (
        <p className="mt-4 rounded-lg bg-dangerSoft/8 px-3 py-2.5 text-[13px] text-dangerSoft">
          {error}
        </p>
      )}
    </AuthLayout>
  );
}
