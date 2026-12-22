import Image from 'next/image';
import { Logo } from '@/components/layout/Logo';

export function AuthHero() {
  return (
    <div className="relative isolate flex flex-col overflow-hidden bg-white h-[354px] lg:min-h-screen lg:h-auto">

      {/* Background image */}
      <div className="absolute inset-0 z-0 overflow-hidden rounded-b-[20px] lg:inset-[2px] lg:rounded-none">
        <Image
          src="/Frame 1618873252 (1).png"
          alt="MallHub"
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Mobile logo */}
      <div className="absolute left-0 right-0 top-[84px] z-10 flex justify-center lg:hidden">
        <Logo
          markClassName="text-white h-[52px] w-[88px]"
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
