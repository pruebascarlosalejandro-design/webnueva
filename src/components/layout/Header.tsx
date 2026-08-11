'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { nav } from '@/content/site';
import SuriLogo from '@/components/brand/SuriLogo';
import MobileMenu from '@/components/layout/MobileMenu';
import { cn } from '@/lib/utils';

const primary = nav.filter((item) => item.href !== '/faq');

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b border-stone/80 bg-paper/95 text-ink backdrop-blur-md transition-shadow duration-300',
        scrolled && 'shadow-[0_10px_30px_-24px_rgba(34,30,25,0.55)]',
      )}
    >
      <div className="shell flex h-[5.4rem] items-center justify-between md:h-[6.25rem]">
        <Link href="/" aria-label="Surí Furnishing & Design — home" className="shrink-0">
          <SuriLogo variant="lockup" className="h-10 text-ink md:h-12" />
        </Link>

        <nav className="ml-auto hidden items-center gap-7 xl:flex" aria-label="Primary">
          {primary.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-active={pathname === item.href}
              className="nav-link text-[0.72rem] font-semibold uppercase tracking-[0.09em] text-ink/82 hover:text-olive"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-6 border-l border-stone/80 pl-4 md:ml-8 md:pl-6">
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
