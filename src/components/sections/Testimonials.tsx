import Reveal from '@/components/ui/Reveal';
import Eyebrow from '@/components/ui/Eyebrow';
import { home } from '@/content/site';

export default function Testimonials() {
  const { eyebrow, items } = home.testimonials;
  const [lead, ...rest] = items;

  return (
    <section className="relative overflow-hidden border-t border-stone bg-paper py-24 text-ink md:py-32">
      <div className="grain" />
      <div className="shell relative z-10">
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>

        {/* Lead quote — large pull-quote */}
        <Reveal delay={1}>
          <blockquote className="mt-10 max-w-4xl">
            <p className="text-balance font-display text-[clamp(1.6rem,3.4vw,2.75rem)] font-light italic leading-[1.18] text-ink">
              “{lead.quote}”
            </p>
            <footer className="mt-8 flex items-center gap-4">
              <span aria-hidden className="h-px w-10 bg-clay" />
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-bark/70">
                {lead.name} · {lead.role}
              </span>
            </footer>
          </blockquote>
        </Reveal>

        {/* Supporting quotes */}
        <div className="mt-20 grid grid-cols-1 gap-12 border-t border-stone pt-14 md:grid-cols-2">
          {rest.map((t, i) => (
            <Reveal key={t.name} delay={i + 1}>
              <blockquote>
                <p className="text-lg leading-relaxed text-bark/85">“{t.quote}”</p>
                <footer className="mt-6 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-clay">
                  {t.name}
                  <span className="text-sand"> · {t.role}</span>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
