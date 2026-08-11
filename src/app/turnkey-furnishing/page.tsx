import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import MaskImage from '@/components/ui/MaskImage';
import Reveal from '@/components/ui/Reveal';
import Eyebrow from '@/components/ui/Eyebrow';
import { turnkey } from '@/content/site';
import { photos } from '@/content/images';

export const metadata: Metadata = {
  title: 'Turnkey Furnishing',
  description:
    'Surí transforms completed properties into fully furnished, market-ready spaces — procurement, logistics, installation, and styling for developers, investors, and hospitality operators.',
};

export default function TurnkeyPage() {
  return (
    <>
      <PageHero
        eyebrow={turnkey.hero.eyebrow}
        title={turnkey.hero.title}
        kicker={turnkey.hero.lede}
        lede={turnkey.hero.body}
        body={turnkey.hero.kicker}
      />

      {/* Process imagery — a horizontal proof band */}
      <section className="shell pb-8">
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {photos.turnkey.slice(0, 4).map((img, i) => (
            <MaskImage
              key={img.src}
              src={img.src}
              alt={img.alt}
              ratio="aspect-[3/4]"
              delay={i}
              sizes="(max-width: 768px) 50vw, 22vw"
            />
          ))}
        </div>
      </section>

      {/* Who we work with */}
      <section className="shell py-24 md:py-32">
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow>{turnkey.audiences.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-6 text-[clamp(2rem,4.2vw,3.25rem)] font-light leading-[1.04]">
              {turnkey.audiences.headline}
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 border-t border-stone">
          {turnkey.audiences.items.map((a, i) => (
            <Reveal key={a.title} delay={i}>
              <div className="group grid grid-cols-1 gap-3 border-b border-stone py-8 transition-colors md:grid-cols-12 md:items-baseline md:gap-8">
                <span className="font-mono text-sm text-clay md:col-span-1">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-[clamp(1.5rem,2.8vw,2.25rem)] font-normal md:col-span-4">
                  {a.title}
                </h3>
                <p className="leading-relaxed text-bark/85 md:col-span-7">{a.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
