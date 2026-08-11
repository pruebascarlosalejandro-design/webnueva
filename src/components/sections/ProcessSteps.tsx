import Reveal from '@/components/ui/Reveal';
import Eyebrow from '@/components/ui/Eyebrow';

type Step = { index: string; title: string; body: string };

/**
 * Numbered process — the atelier "spec sheet" made into a section.
 * Each step is a row with a mono index, a serif title, and a note.
 */
export default function ProcessSteps({
  eyebrow,
  steps,
}: {
  eyebrow: string;
  steps: readonly Step[];
}) {
  return (
    <section className="shell py-24 md:py-32">
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Reveal>
      <div className="mt-12 border-t border-stone">
        {steps.map((step, i) => (
          <Reveal key={step.index} delay={i}>
            <div className="grid grid-cols-1 gap-4 border-b border-stone py-10 md:grid-cols-12 md:items-baseline md:gap-8">
              <span className="font-mono text-sm text-clay md:col-span-2">
                {step.index}
              </span>
              <h3 className="text-[clamp(1.5rem,2.6vw,2.25rem)] font-normal leading-tight md:col-span-4">
                {step.title}
              </h3>
              <p className="leading-relaxed text-bark/85 md:col-span-6">{step.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
