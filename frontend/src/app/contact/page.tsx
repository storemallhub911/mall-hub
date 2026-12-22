'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { api, userMessage } from '@/lib/api';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      const result = await api.submitContact({
        name,
        email,
        subject,
        message,
      });

      setSuccess(result.message);

      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setError(userMessage(err, 'Unable to submit your message. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Contact Us"
      subtitle="Have a question? Send our team a message."
      footer={
        <Link href="/" className="font-medium text-ink hover:underline">
          Back to Home
        </Link>
      }
    >
      {success ? (
        <div className="space-y-5 text-center">
          <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-5">
            <p className="text-base font-semibold text-green-700">
              Message Submitted!
            </p>
            <p className="mt-2 text-sm text-green-700">
              {success}
            </p>
          </div>

          <Button
            type="button"
            size="lg"
            fullWidth
            onClick={() => setSuccess(null)}
          >
            Send Another Message
          </Button>
        </div>
      ) : (
        <form onSubmit={submitForm} className="space-y-5" noValidate>
          <Input
            label="Full Name"
            type="text"
            autoComplete="name"
            placeholder="Enter your full name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={100}
            required
          />

          <Input
            label="Email Address"
            type="email"
            autoComplete="email"
            placeholder="your@email.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            maxLength={254}
            required
          />

          <Input
            label="Subject"
            type="text"
            placeholder="What is your message about?"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            maxLength={150}
            required
          />

          <div className="w-full">
            <label
              htmlFor="contact-message"
              className="mb-2 block text-[13px] font-medium text-ink/80"
            >
              Your Message
            </label>

            <textarea
              id="contact-message"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Write your message here..."
              rows={6}
              maxLength={5000}
              required
              className="w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink placeholder:text-subtle transition-colors focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/15"
            />

            <p className="mt-1.5 text-right text-xs text-subtle">
              {message.length}/5000
            </p>
          </div>

          {error && (
            <p className="rounded-lg bg-dangerSoft/8 px-3 py-2.5 text-[13px] text-dangerSoft">
              {error}
            </p>
          )}

          <Button type="submit" size="lg" fullWidth loading={loading}>
            Submit Message
          </Button>
        </form>
      )}
    </AuthLayout>
  );
}
