'use client';

import { useState } from 'react';
import { cn } from '@/lib/cn';

const FAQS = [
  {
    q: 'What is MallHub?',
    a: 'MallHub is the platform helps users discover and manage potential product resale opportunities identified through AI-powered analysis of online marketplace listings and pricing.',
  },
  {
    q: 'Where does the product information come from?',
    a: 'The system analyzes publicly available product and pricing information from multiple e-commerce marketplaces and online retail sources.',
  },
  {
    q: 'How does the AI identify opportunities?',
    a: 'The system compares product listings and pricing information across different sources to identify products that may have a meaningful price difference between marketplaces.',
  },
  {
    q: 'Do I need to run advertisements?',
    a: 'No advertising campaigns are required for the product discovery process. It focuses on identifying products and potential resale opportunities based on marketplace pricing data.',
  },
  {
    q: 'Is every product guaranteed to generate a profit?',
    a: 'A displayed price difference represents a potential opportunity, guaranteed return. Prices, availability, fees, demand, and other market conditions can change.',
  },
  {
    q: 'How can I track my transactions?',
    a: 'Your account dashboard provides information about available products, purchases, active transactions, completed transactions, and other relevant account activity.',
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="space-y-2.5">
      {FAQS.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="rounded-[10px] bg-[#EFEFEC]">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left text-[13px] text-ink sm:text-sm"
            >
              {item.q}
              <svg
                viewBox="0 0 24 24"
                aria-hidden
                className={cn('h-4 w-4 shrink-0 transition-transform', isOpen && 'rotate-180')}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            {isOpen && (
              <p className="animate-fade-up px-4 pb-4 text-[13px] leading-relaxed text-muted">
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
