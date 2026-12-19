import type { HTMLAttributes } from 'react';

export const LogoMark = ({
  className,
  style,
  ...props
}: HTMLAttributes<HTMLSpanElement>) => (
  <span
    {...props}
    aria-hidden="true"
    className={`block shrink-0 ${className ?? ''}`}
    style={{
      width: 36,
      height: 36,
      display: 'block',
      backgroundColor: 'currentColor',
      WebkitMaskImage: "url('/logo1.svg')",
      maskImage: "url('/logo1.svg')",
      WebkitMaskRepeat: 'no-repeat',
      maskRepeat: 'no-repeat',
      WebkitMaskPosition: 'center',
      maskPosition: 'center',
      WebkitMaskSize: 'contain',
      maskSize: 'contain',
      ...style,
    }}
  />
);

export const Logo = ({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div
    {...props}
    className={`flex items-center gap-2 ${className ?? ''}`}
  >
    <LogoMark className="h-9 w-9" />
    <span className="text-xl font-bold tracking-tight">
      MallHub
    </span>
  </div>
);
