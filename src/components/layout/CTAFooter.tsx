import Image from 'next/image';
import { ArrowRight, Mail } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { WhatsappIcon } from '@/components/brand/SocialIcons';
import { home, business } from '@/content/site';
import { photos } from '@/content/images';

/**
 * The final brand moment before the footer — an immersive image + espresso
 * overlay with a strong, warm CTA. Not a flat panel.
 */
export default function CTAFooter() {
  const image = photos.home[8];

  return (
    <section className="relative isolate overflow-hidden bg-espresso">
      {/* Background photo */}
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="100vw"
        className="object-cover object-center opacity-70"
      />
      {/* Warm espresso wash for contrast */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/85 to-espresso/45"
      />

      <div className="shell relative z-10 flex min-h-[72vh] flex-col justify-end py-20 md:py-28">
        <div className="max-w-3xl">
          <Reveal>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-clay-gold">
              {home.startProject.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-6 type-display text-cream">
              Every project begins with a conversation.
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-7 max-w-xl type-lead text-cream/80">
              {home.startProject.body}
            </p>
          </Reveal>

          <Reveal delay={3}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href={business.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-cream px-7 py-4 font-semibold tracking-tight text-espresso transition-[background-color,transform] duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-clay-warm"
              >
                <WhatsappIcon className="h-5 w-5" />
                WhatsApp us
                <ArrowRight className="h-4 w-4 transition-transform duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
              </a>
              <a
                href={`mailto:${business.email}`}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-cream/30 px-7 py-4 font-medium tracking-tight text-cream transition-colors duration-[280ms] hover:border-cream hover:bg-cream/5"
              >
                <Mail className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.75} />
                Email the studio
                <ArrowRight className="h-4 w-4 transition-transform duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
