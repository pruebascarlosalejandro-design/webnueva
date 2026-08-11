import type { Metadata } from 'next';
import Image from 'next/image';
import { CalendarCheck, PackageCheck, PencilRuler, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our Process',
  description: 'Surí’s simple, clear, and collaborative furnishing process.',
};

const steps = [
  { number: '01', title: 'Listen', text: 'We start with a conversation about your needs, style, and way of life.', icon: Users },
  { number: '02', title: 'Design', text: 'We develop a tailored concept with thoughtful layouts, materials, and furniture selections.', icon: CalendarCheck },
  { number: '03', title: 'Build & Source', text: 'We craft, curate, and source every detail with precision and care.', icon: PencilRuler },
  { number: '04', title: 'Deliver & Install', text: 'Our team delivers and styles the space beautifully, ready for you to enjoy.', icon: PackageCheck },
] as const;

export default function ServicesPage() {
  return (
    <section className="shell pt-36 pb-24 md:pt-44">
      <div className="grid gap-12 lg:grid-cols-[0.76fr_1.24fr] lg:gap-16">
        <div>
          <p className="eyebrow">Our Process</p>
          <h1 className="mt-7 font-display text-[clamp(3rem,5.6vw,5.3rem)] font-medium leading-[0.98]">Simple, clear<br />and collaborative.</h1>
          <p className="mt-8 max-w-md text-lg leading-8 text-bark">We guide you through every step with care, clarity, and intention to bring your vision to life.</p>

          <div className="relative mt-14 space-y-0 before:absolute before:bottom-10 before:left-7 before:top-10 before:w-px before:bg-stone">
            {steps.map(({ number, title, text, icon: Icon }) => (
              <div key={number} className="relative grid grid-cols-[3.5rem_3rem_1fr] gap-4 py-6">
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-olive bg-bone font-display text-xl text-olive">{number}</span>
                <Icon className="mt-4 h-6 w-6 text-olive" strokeWidth={1.5} />
                <div><h2 className="text-sm font-semibold uppercase tracking-[0.1em]">{title}</h2><p className="mt-2 text-sm leading-6 text-bark">{text}</p></div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5 lg:pt-1">
          <div className="relative aspect-[16/8.5] overflow-hidden bg-linen"><Image src="/photos/about/artisan-reference.png" alt="Furniture concept development and material study" fill priority sizes="(max-width:1024px) 100vw, 58vw" className="object-cover" /></div>
          <div className="relative aspect-[4/3] overflow-hidden bg-linen"><Image src="/photos/services/01.webp" alt="Finished dining furniture installed by Surí" fill sizes="(max-width:1024px) 100vw, 58vw" className="object-cover" /></div>
          <div className="grid grid-cols-4 gap-3">
            {['/photos/atelier/02.webp','/photos/home/08.webp','/photos/atelier/03.webp','/photos/services/04.webp'].map((src, index) => <div key={src} className="relative aspect-square overflow-hidden bg-linen"><Image src={src} alt={`Material and craftsmanship detail ${index + 1}`} fill sizes="15vw" className="object-cover" /></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
