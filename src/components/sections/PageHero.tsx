import Reveal from '@/components/ui/Reveal';
import Eyebrow from '@/components/ui/Eyebrow';
import { business } from '@/content/site';

/**
 * Inner-page hero. Editorial, generous top space to clear the fixed header.
 * Optional lede + body. A thin spec rule anchors it as "atelier" not "landing".
 */
export default function PageHero({
  eyebrow,
  title,
  lede,
  body,
  kicker,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  body?: string;
  kicker?: string;
}) {
  return (
    <section className="shell pt-36 pb-16 md:pt-44 md:pb-20">
      <Reveal>
        <div className="flex items-center justify-between border-b border-stone pb-5">
          <Eyebrow>{eyebrow}</Eyebrow>
          <span className="spec-note hidden sm:inline">{business.location}</span>
        </div>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Reveal delay={1}>
            <h1 className="text-balance text-[clamp(2.25rem,6vw,5rem)] font-light leading-[1.0] tracking-[-0.02em]">
              {title}
            </h1>
          </Reveal>
          {kicker && (
            <Reveal delay={2}>
              <p className="mt-6 font-display text-2xl italic text-clay">{kicker}</p>
            </Reveal>
          )}
        </div>

        {(lede || body) && (
          <div className="lg:col-span-4 lg:pt-3">
            {lede && (
              <Reveal delay={2}>
                <p className="text-lg leading-relaxed text-bark/85">{lede}</p>
              </Reveal>
            )}
            {body && (
              <Reveal delay={3}>
                <p className="mt-5 leading-relaxed text-sand">{body}</p>
              </Reveal>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
