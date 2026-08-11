import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import MaskImage from '@/components/ui/MaskImage';
import MasonryGallery from '@/components/gallery/MasonryGallery';
import ProcessSteps from '@/components/sections/ProcessSteps';
import Reveal from '@/components/ui/Reveal';
import Eyebrow from '@/components/ui/Eyebrow';
import { atelier } from '@/content/site';
import { photos } from '@/content/images';

export const metadata: Metadata = {
  title: 'The Atelier',
  description:
    'The Atelier is Surí’s most exclusive capability — custom-made furniture and statement pieces designed and crafted for unique spaces, rooted in 50 years of tradition.',
};

export default function AtelierPage() {
  return (
    <>
      <PageHero
        eyebrow={atelier.hero.eyebrow}
        title={atelier.hero.title}
        kicker={atelier.hero.lede}
        body={atelier.hero.body}
      />

      {/* Statement image */}
      <section className="shell pb-8">
        <MaskImage
          src={photos.atelier[0].src}
          alt={photos.atelier[0].alt}
          ratio="aspect-[16/9]"
          priority
          sizes="90vw"
        />
      </section>

      {/* Featured pieces */}
      <section className="shell py-20 md:py-28">
        <div className="mb-10 max-w-xl">
          <Reveal>
            <Eyebrow>{atelier.featured.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-6 text-[clamp(1.75rem,3.4vw,2.75rem)] font-light">
              {atelier.featured.headline}
            </h2>
          </Reveal>
        </div>
        <MasonryGallery images={photos.atelier.slice(1)} columns={3} />
      </section>

      <div className="bg-linen">
        <ProcessSteps eyebrow={atelier.process.eyebrow} steps={atelier.process.steps} />
      </div>
    </>
  );
}
