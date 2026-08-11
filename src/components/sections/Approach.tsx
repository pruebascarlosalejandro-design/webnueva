import Reveal from '@/components/ui/Reveal';
import Eyebrow from '@/components/ui/Eyebrow';
import { home } from '@/content/site';

export default function Approach() {
  return (
    <section className="shell py-28 md:py-40">
      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <Eyebrow className="justify-center">{home.approach.eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={1}>
          <p className="mt-8 text-balance font-display text-[clamp(2rem,5.5vw,4.25rem)] font-light leading-[1.05] tracking-[-0.02em]">
            {home.approach.headline}
          </p>
        </Reveal>
        <Reveal delay={2}>
          <p className="mx-auto mt-9 max-w-xl text-lg leading-relaxed text-bark/80">
            {home.approach.body}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
