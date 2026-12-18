'use client';

import { useCallback } from 'react';
import { ChatThread } from '@/components/messages/ChatThread';
import { ChatIcon } from '@/components/ui/Icons';
import { useApi } from '@/hooks/useApi';
import { api } from '@/lib/api';
import type { DashboardPayload } from '@/lib/types';

export default function MessagesPage() {
  // Keep the fetch function stable to prevent repeated dashboard requests.
  const fetchDashboard = useCallback(() => api.dashboard(), []);

  const { data } = useApi<DashboardPayload>(fetchDashboard);

  const supportUrl = data?.supportUrl;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-medium tracking-tight text-ink lg:text-[30px]">
            Messages
          </h1>

          <p className="mt-1 text-sm text-muted">
            Questions about your account? Message our support team.
          </p>
        </div>

        {supportUrl && (
          <a
            href={supportUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact MallHub support on Telegram"
            className="inline-flex h-11 items-center justify-center gap-2.5 rounded-xl bg-[#229ED9] px-5 text-sm font-medium text-white shadow-sm transition-colors duration-200 hover:bg-[#168AC1]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M21.8 3.2 18.6 20c-.24 1.18-.87 1.47-1.76.92l-4.87-3.59-2.35 2.26c-.26.26-.48.48-.98.48l.35-4.95 9.02-8.15c.39-.35-.08-.55-.6-.2L6.26 13.9l-4.75-1.48c-1.03-.32-1.05-1.03.22-1.53L20.3 3.08c.86-.31 1.62.21 1.5.12Z" />
            </svg>

            Telegram Support
          </a>
        )}
      </div>

      <ChatThread
        threadId="me"
        otherLabel="Support"
        emptyHint="Send a message and our team will reply here."
        className="h-[calc(100dvh-300px)] min-h-[420px] lg:h-[calc(100dvh-250px)]"
        header={
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-600">
              <ChatIcon className="h-5 w-5" />
            </span>

            <div>
              <p className="text-[15px] font-medium text-ink">
                Support team
              </p>

              <p className="text-[12px] text-muted">
                Replies appear here
              </p>
            </div>
          </div>
        }
      />
    </div>
  );
}
