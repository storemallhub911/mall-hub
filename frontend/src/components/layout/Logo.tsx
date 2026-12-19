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
