import Image from 'next/image';
import { Logo } from '@/components/layout/Logo';

export function AuthHero() {
  return (
    <div className="relative isolate flex flex-col overflow-hidden bg-white lg:min-h-screen">

      {/* Full-width image filling its container */}
      <div className="absolute inset-x-3 bottom-3 top-3 z-0 overflow-hidden rounded-[30px]">
        <Image
          src="/Frame 1618873252 (1).png"
          alt="MallHub"
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Logo on mobile */}
      <div className="relative z-10 flex flex-col items-center px-6 pb-10 pt-10 lg:hidden">
        <Logo
          markClassName="text-white h-8 w-12"
          className="flex-col gap-2 text-white"
        />
      </div>

      {/* Desktop spacing */}
      <div className="relative z-10 hidden flex-1 lg:block" />

      {/* Copyright */}
      <div className="relative z-10 hidden px-10 pb-10 text-[13px] leading-relaxed text-white/45 lg:block">
        <p>© 2026 MallHub</p>
        <p>All rights reserved.</p>
      </div>

    </div>
  );
}
