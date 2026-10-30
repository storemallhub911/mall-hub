'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  AdminButton,
  AdminPageHeader,
  Segment,
} from '@/components/admin/ui';
import { EmptyState, ErrorState, Skeleton } from '@/components/ui/States';
import { api, userMessage } from '@/lib/api';

type MessageStatus = 'new' | 'read' | 'resolved';
type Filter = 'all' | MessageStatus;

type ContactMessage = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: MessageStatus;
  created_at: string;
};

const PAGE_SIZE = 30;

function formatDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Date unavailable';
  }

  return date.toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

function statusStyle(status: MessageStatus) {
  switch (status) {
    case 'new':
      return 'border-amber-200 bg-amber-50 text-amber-700';
    case 'read':
      return 'border-blue-200 bg-blue-50 text-blue-700';
    case 'resolved':
      return 'border-green-200 bg-green-50 text-green-700';
  }
}

export default function ContactMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [filter, setFilter] = useState<Filter>('all');
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [updating, setUpdating] = useState<string | null>(null);
  const [offset, setOffset] = useState(0);

  const loadMessages = useCallback(
    async (requestedOffset = 0) => {
      const isFirstPage = requestedOffset === 0;

      if (isFirstPage) {
        setLoading(true);
        setError(null);
      } else {
        setLoadingMore(true);
      }

      try {
        const result = await api.admin.contactMessages({
          status: filter === 'all' ? undefined : filter,
          limit: PAGE_SIZE,
          offset: requestedOffset,
        });

        setMessages((previous) =>
          isFirstPage
            ? result.messages
            : [...previous, ...result.messages]
        );

        setTotal(result.total);
        setOffset(requestedOffset + result.messages.length);
      } catch (err) {
        setError(
          userMessage(err, "We couldn't load contact messages.")
        );
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [filter]
  );

  useEffect(() => {
    setMessages([]);
    setOffset(0);
    setTotal(0);
    loadMessages(0);
  }, [filter, loadMessages]);

  const changeStatus = async (
    id: string,
    status: MessageStatus
  ) => {
    setUpdating(id);
    setError(null);

    try {
      await api.admin.updateContactMessage(id, status);

      setMessages((previous) =>
        previous.map((message) =>
          message.id === id
            ? { ...message, status }
            : message
        )
      );
    } catch (err) {
      setError(
        userMessage(err, "We couldn't update the message status.")
      );
    } finally {
      setUpdating(null);
    }
  };

  return (
    <div className="space-y-6">

      {/* Page heading */}
      <AdminPageHeader
        title="Contact Messages"
        subtitle="Messages submitted through the public Contact Us form."
      />

      {/* Message filters */}
      <div className="flex flex-wrap items-center gap-2 rounded-card border border-line bg-surface p-3">

        <Segment
          active={filter === 'all'}
          onClick={() => setFilter('all')}
        >
          All
        </Segment>

        <Segment
          active={filter === 'new'}
          onClick={() => setFilter('new')}
        >
          New
        </Segment>

        <Segment
          active={filter === 'read'}
          onClick={() => setFilter('read')}
        >
          Read
        </Segment>

        <Segment
          active={filter === 'resolved'}
          onClick={() => setFilter('resolved')}
        >
          Resolved
        </Segment>

        <span className="ml-auto text-sm text-muted">
          {total} {total === 1 ? 'message' : 'messages'}
        </span>
      </div>

      {/* Error message */}
      {error && (
        <ErrorState
          message={error}
          onRetry={() => loadMessages(0)}
        />
      )}

      {/* Loading state */}
      {loading && messages.length === 0 ? (
        <div className="space-y-4">
          <Skeleton className="h-44 w-full" />
          <Skeleton className="h-44 w-full" />
          <Skeleton className="h-44 w-full" />
        </div>
      ) : !error && messages.length === 0 ? (

        /* Empty state */
        <div className="rounded-card border border-line bg-surface p-8">
          <EmptyState
            title="No contact messages yet."
            hint="Messages submitted through the public Contact Us form will appear here."
          />
        </div>

      ) : (

        /* Contact messages */
        <div className="space-y-4">

          {messages.map((message) => (
            <article
              key={message.id}
              className="rounded-card border border-line bg-surface p-5 shadow-card"
            >

              {/* Sender information */}
              <div className="flex flex-wrap items-start justify-between gap-4">

                <div className="min-w-0">

                  <h2 className="break-words text-base font-semibold text-ink">
                    {message.subject}
                  </h2>

                  <p className="mt-2 text-sm font-medium text-ink">
                    {message.name}
                  </p>

                  <a
                    href={`mailto:${message.email}`}
                    className="mt-0.5 inline-block break-all text-sm text-brand-600 hover:underline"
                  >
                    {message.email}
                  </a>

                </div>

                {/* Current status */}
                <span
                  className={`shrink-0 rounded-full border px-3 py-1 text-xs font-semibold capitalize ${statusStyle(message.status)}`}
                >
                  {message.status}
                </span>

              </div>

              {/* Full message */}
              <div className="mt-4 rounded-xl bg-cream p-4">

                <p className="whitespace-pre-wrap break-words text-sm leading-6 text-ink">
                  {message.message}
                </p>

              </div>

              {/* Date and status controls */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">

                <p className="text-xs text-muted">
                  Submitted: {formatDate(message.created_at)}
                </p>

                <div className="flex flex-wrap items-center gap-2">

                  <label
                    htmlFor={`status-${message.id}`}
                    className="text-xs font-medium text-muted"
                  >
                    Update status
                  </label>

                  <select
                    id={`status-${message.id}`}
                    value={message.status}
                    disabled={updating === message.id}
                    onChange={(event) =>
                      changeStatus(
                        message.id,
                        event.target.value as MessageStatus
                      )
                    }
                    className="rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none transition-colors focus:border-brand-500 disabled:opacity-50"
                  >
                    <option value="new">New</option>
                    <option value="read">Read</option>
                    <option value="resolved">Resolved</option>
                  </select>

                  {updating === message.id && (
                    <span className="text-xs text-muted">
                      Saving...
                    </span>
                  )}

                </div>

              </div>

            </article>
          ))}

          {/* Load more */}
          {messages.length < total && (
            <div className="flex justify-center pt-2">

              <AdminButton
                variant="outline"
                onClick={() => loadMessages(offset)}
                disabled={loadingMore}
              >
                {loadingMore
                  ? 'Loading...'
                  : 'Load more messages'}
              </AdminButton>

            </div>
          )}

        </div>
      )}

    </div>
  );
}
