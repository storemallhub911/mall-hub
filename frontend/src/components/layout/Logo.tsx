import type { HTMLAttributes } from 'react';

interface LogoProps extends HTMLAttributes<HTMLDivElement> {
  markClassName?: string;
}

export const LogoMark = ({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) => (
  <span
    {...props}
    aria-hidden="true"
    className={`block shrink-0 ${className ?? ''}`}
  >
    <img
      src="/logo1.svg"
      alt=""
      className="block h-full w-full object-contain"
    />
  </span>
);

export const Logo = ({
  className,
  markClassName,
  ...props
}: LogoProps) => (
  <div
    {...props}
    className={`flex items-center gap-2 ${className ?? ''}`}
  >
    <LogoMark className={`h-9 w-9 ${markClassName ?? ''}`} />

    <span className="text-xl font-bold tracking-tight">
      MallHub
    </span>
  </div>
);
