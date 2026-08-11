import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { home } from '@/content/site';

export default function HomeHero() {
  return (
    <section className="relative mt-[5.4rem] min-h-[78vh] overflow-hidden bg-ink md:mt-[6.25rem] md:min-h-[82vh]">
      <Image
        src="/photos/home/01.webp"
        alt="A fully furnished Surí residence opening toward the Pacific coast"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/78 via-black/42 to-black/5" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/32 via-transparent to-transparent" />

      <div className="shell relative z-10 flex min-h-[78vh] items-center py-16 md:min-h-[82vh] md:py-24">
        <div className="max-w-[46rem] text-cream">
          <p className="reveal-up text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-cream/85">
            Furnishing &amp; Design · Costa Rica
          </p>
          <h1 className="reveal-up mt-6 font-display text-[clamp(3.3rem,6vw,6rem)] font-medium leading-[0.96] tracking-[-0.02em] text-cream" style={{ animationDelay: '90ms' }}>
            Curated Furnishing<br />for Premium Spaces
          </h1>
          <p className="reveal-up mt-7 max-w-md text-[clamp(1rem,1.4vw,1.2rem)] leading-7 text-cream/90" style={{ animationDelay: '170ms' }}>
            {home.hero.lede}
          </p>
          <div className="reveal-up mt-9 flex flex-wrap gap-4" style={{ animationDelay: '250ms' }}>
            <Link href="/contact-us" className="group inline-flex items-center gap-3 bg-olive px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-cream hover:text-ink">
              Start a project <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/work" className="inline-flex items-center border border-cream/55 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-cream hover:bg-cream hover:text-ink">
              Explore our work
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
