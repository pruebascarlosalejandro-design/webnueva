import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Eyebrow from '@/components/ui/Eyebrow';
import { photos } from '@/content/images';

// A curated teaser slice of the project photography → /work.
const rail = [
  photos.home[1],
  photos.home[3],
  photos.home[10],
  photos.home[16],
  photos.home[19],
  photos.home[24],
  photos.home[29],
  photos.home[34],
];

// Duplicated once so the marquee can loop seamlessly (translateX -50%).
const items = [...rail, ...rail];

/**
 * Slow horizontal marquee of selected work. Motion is CSS-driven and gated by
 * `motion-safe`/`motion-reduce` (no JS branch → no hydration mismatch). Under
 * reduced motion it becomes a static, wrapped grid.
 */
export default function ImageRail() {
  return (
    <section className="overflow-hidden py-20 md:py-28">
      <div className="shell mb-10 flex items-end justify-between">
        <div>
          <Eyebrow>Selected Work</Eyebrow>
          <h2 className="mt-5 type-h2">Finished spaces, ready to live in.</h2>
        </div>
        <Link
          href="/work"
          className="group hidden items-center gap-2 text-[0.8rem] font-semibold uppercase tracking-[0.1em] text-clay transition-colors hover:text-clay-deep md:inline-flex"
        >
          View all
          <ArrowRight
            className="h-4 w-4 transition-transform duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
            strokeWidth={2}
          />
        </Link>
      </div>

      <div className="group flex w-max gap-5 px-5 motion-safe:animate-[rail_48s_linear_infinite] motion-safe:hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center">
        {items.map((img, i) => (
          <Link
            key={i}
            href="/work"
            className="group/card relative aspect-[4/5] w-[68vw] shrink-0 overflow-hidden rounded-[var(--radius-suri)] bg-linen sm:w-[38vw] lg:w-[22vw]"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 640px) 68vw, (max-width: 1024px) 38vw, 22vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-105"
            />
          </Link>
        ))}
      </div>

      <style>{`
        @keyframes rail {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
