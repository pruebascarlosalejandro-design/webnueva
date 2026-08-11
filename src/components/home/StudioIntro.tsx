import MaskImage from '@/components/ui/MaskImage';
import Reveal from '@/components/ui/Reveal';
import Eyebrow from '@/components/ui/Eyebrow';
import { home } from '@/content/site';
import { photos } from '@/content/images';

export default function StudioIntro() {
  const img = photos.home[22];

  return (
    <section className="shell py-24 md:py-36">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: sticky label */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <Eyebrow>{home.intro.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={1}>
              <p className="mt-6 spec-note max-w-[16rem] leading-relaxed">
                Furniture sourcing · Custom-made pieces · Turnkey execution — under
                one unified vision.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Right: statement + image */}
        <div className="lg:col-span-8">
          <Reveal>
            <p className="text-balance font-display text-[clamp(1.75rem,3.4vw,2.9rem)] font-light leading-[1.12] tracking-[-0.01em] text-ink">
              {home.intro.paragraphs[0]}
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            <Reveal delay={1}>
              <p className="text-lg leading-relaxed text-bark/85">
                {home.intro.paragraphs[1]}
              </p>
            </Reveal>
            <MaskImage
              src={img.src}
              alt={img.alt}
              ratio="aspect-[5/4]"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
