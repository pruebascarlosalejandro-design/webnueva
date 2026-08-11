import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import MaskImage from '@/components/ui/MaskImage';
import Reveal from '@/components/ui/Reveal';
import Eyebrow from '@/components/ui/Eyebrow';
import { pillars } from '@/content/site';
import { photos } from '@/content/images';
import { cn } from '@/lib/utils';

const pillarImage: Record<string, { src: string; alt: string }> = {
  collections: photos.home[7],
  turnkey: photos.turnkey[0],
  atelier: photos.atelier[0],
};

export default function Pillars({
  eyebrow = 'What We Do',
  heading = 'Three ways we furnish a space.',
}: {
  eyebrow?: string;
  heading?: string;
}) {
  return (
    <section className="relative border-y border-stone bg-linen py-24 md:py-32">
      <div className="shell">
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-6 text-[clamp(2rem,4.5vw,3.5rem)] font-light leading-[1.02]">
              {heading}
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-col md:mt-20">
          {pillars.map((p, i) => {
            const img = pillarImage[p.id];
            const flip = i % 2 === 1;
            return (
              <div
                key={p.id}
                className="group relative grid grid-cols-1 items-center gap-8 border-t border-stone py-12 md:grid-cols-12 md:gap-12 md:py-16"
              >
                {/* Text */}
                <div
                  className={cn(
                    'md:col-span-6 lg:col-span-5',
                    flip ? 'md:order-2 md:col-start-7 lg:col-start-8' : 'md:order-1',
                  )}
                >
                  <Reveal>
                    <div className="flex items-baseline gap-5">
                      <span className="text-sm font-semibold text-clay">{p.index}</span>
                      <h3 className="type-h3 transition-colors duration-[280ms] group-hover:text-clay">
                        <Link href={p.href} className="focus-visible:outline-2 focus-visible:outline-offset-4">
                          <span className="absolute inset-0" aria-hidden />
                          {p.title}
                        </Link>
                      </h3>
                    </div>
                    <p className="mt-5 max-w-md type-lead">{p.blurb}</p>
                    <span className="mt-7 inline-flex items-center gap-2 text-[0.8rem] font-semibold uppercase tracking-[0.1em] text-clay">
                      Learn more
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                        strokeWidth={2}
                      />
                    </span>
                  </Reveal>
                </div>

                {/* Image */}
                <div
                  className={cn(
                    'relative md:col-span-6 lg:col-span-6',
                    flip ? 'md:order-1 lg:col-start-1' : 'md:order-2 lg:col-start-7',
                  )}
                >
                  <div className="overflow-hidden rounded-[var(--radius-suri)]">
                    <MaskImage
                      src={img.src}
                      alt={img.alt}
                      ratio="aspect-[16/11]"
                      sizes="(max-width: 768px) 100vw, 48vw"
                      className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
