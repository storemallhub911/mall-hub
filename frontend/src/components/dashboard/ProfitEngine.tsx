'use client';

import type { OrderSummary } from '@/lib/types';

export function ProfitEngine({
  summary,
}: {
  summary: OrderSummary;
}) {
  const statistics = [
    {
      label: 'ORDERS COMPLETED',
      value: summary.completedOrders.toLocaleString(),
      unit: 'UNITS',
      valueColor: 'text-white',
    },
    {
      label: 'ORDERS REMAINING',
      value: summary.remainingOrders.toLocaleString(),
      unit: 'UNITS',
      valueColor: 'text-[#A7F3C6]',
    },
    {
      label: "TODAY'S PROFIT",
      value: `$${summary.todayProfit.toFixed(2)}`,
      unit: 'USDT',
      valueColor: 'text-[#5EE09A]',
    },
  ];

  return (
    <section className="relative isolate overflow-hidden rounded-[38px] border-2 border-[#2F5741] bg-[#0E1A13] px-5 py-7 shadow-[0_20px_70px_rgba(0,0,0,0.35)] sm:px-8 sm:py-9">

      {/* Background glow */}
      <div className="pointer-events-none absolute -right-20 -top-28 -z-10 h-80 w-80 rounded-full bg-[#294A37]/40 blur-[90px]" />

      {/* Status */}
      <div className="flex flex-wrap items-center gap-3">

        <span className="rounded-full bg-[#5EE09A] px-4 py-2 text-[10px] font-extrabold tracking-[0.13em] text-[#07130B] sm:text-[11px]">
          ACTIVE PROFIT ENGINE
        </span>

        <span className="flex items-center gap-2 text-[10px] font-bold tracking-[0.13em] text-[#5EE09A] sm:text-[11px]">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#5EE09A]" />
          REALTIME SYNC
        </span>

      </div>

      {/* Heading */}
      <div className="mt-8">

        <h2 className="text-[25px] font-extrabold leading-tight tracking-tight text-white sm:text-[34px]">
          TODAY&apos;S ALGORITHMIC YIELDS
        </h2>

        <p className="mt-3 max-w-[620px] text-[9px] font-semibold leading-[2] tracking-[0.19em] text-[#9DB0A4] sm:text-[11px]">
          REFRESHES AUTOMATICALLY
          <br className="sm:hidden" />
          {' '}DYNAMICALLY MAPPED ON SMART TRADE ALLOCATIONS
        </p>

      </div>

      {/* Divider */}
      <div className="my-7 h-px bg-[#9DB0A4]/20 sm:my-9" />

      {/* Statistics */}
      <div className="grid grid-cols-3">

        {statistics.map((item, index) => (
          <div
            key={item.label}
            className={[
              'flex min-w-0 flex-col items-center justify-center px-1 text-center sm:px-4',
              index !== 0 ? 'border-l border-[#9DB0A4]/20' : '',
            ].join(' ')}
          >

            <p className="min-h-[30px] text-[8px] font-extrabold leading-relaxed tracking-[0.09em] text-[#9DB0A4] sm:min-h-0 sm:text-[11px] sm:tracking-[0.13em]">
              {item.label}
            </p>

            <p
              className={[
                'mt-3 break-all font-mono text-[20px] font-bold leading-tight tracking-tight sm:text-[32px] lg:text-[38px]',
                item.valueColor,
              ].join(' ')}
            >
              {item.value}
            </p>

            <p className="mt-2 text-[8px] font-bold tracking-[0.17em] text-[#9DB0A4] sm:text-[10px]">
              {item.unit}
            </p>

          </div>
        ))}

      </div>

    </section>
  );
}
