import type { Metadata } from 'next';
import Image from 'next/image';
import { HeartHandshake, Leaf, Medal, ScanLine } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Surí',
  description: 'Three generations connected to wood, craftsmanship, and thoughtful furnishing in Costa Rica.',
};

const values = [
  { title: 'Craft Transparency', text: 'Every piece reveals the beauty of materials and the care behind our craft.', icon: ScanLine },
  { title: 'Quality', text: 'We select premium materials and build for lasting use.', icon: Medal },
  { title: 'Relationships', text: 'We build trust by listening and designing together.', icon: HeartHandshake },
  { title: 'Sustainability', text: 'Natural materials, responsible processes, and local collaboration.', icon: Leaf },
] as const;

export default function AboutPage() {
  return (
    <>
      <section className="pt-[5.4rem] md:pt-[6.25rem]">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[34rem] bg-linen lg:min-h-[44rem]"><Image src="/photos/about/artisan-reference.png" alt="A Surí artisan working a solid wood surface" fill priority sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" /></div>
          <div className="flex items-center bg-paper px-[clamp(1.5rem,6vw,6rem)] py-16 lg:py-24">
            <div className="max-w-xl">
              <p className="eyebrow">Our Story</p>
              <h1 className="mt-7 font-display text-[clamp(3rem,5.5vw,5rem)] font-medium leading-[0.98]">Three generations<br />connected to wood.</h1>
              <p className="mt-8 text-lg leading-8 text-bark">What began as a small carpentry workshop more than five decades ago has grown into a way of understanding how spaces are lived in.</p>
              <p className="mt-5 text-lg leading-8 text-bark">Today, Surí brings together curated furnishing, turnkey execution, and custom craftsmanship—always with deep respect for the material and the people who use each space.</p>
              <div className="mt-10 grid grid-cols-3 gap-5 border-t border-stone pt-7"><div><strong className="font-display text-4xl font-medium text-olive">50+</strong><span className="mt-1 block text-xs text-bark">Years</span></div><div><strong className="font-display text-4xl font-medium text-olive">3</strong><span className="mt-1 block text-xs text-bark">Generations</span></div><div><strong className="font-display text-4xl font-medium text-olive">CR</strong><span className="mt-1 block text-xs text-bark">Made locally</span></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="shell py-16 md:py-20">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ title, text, icon: Icon }) => <article key={title} className="border-r border-stone pr-7 last:border-0"><Icon className="h-8 w-8 text-olive" strokeWidth={1.4} /><h2 className="mt-5 text-xs font-semibold uppercase tracking-[0.12em]">{title}</h2><p className="mt-3 text-sm leading-6 text-bark">{text}</p></article>)}
        </div>
      </section>

      <section className="border-t border-stone bg-linen">
        <div className="shell grid items-center gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:py-24">
          <div><p className="eyebrow">Our Philosophy</p><h2 className="mt-6 font-display text-[clamp(2.6rem,4.5vw,4.3rem)] font-medium leading-[1.02]">Spaces should feel effortless, beautiful, and timeless.</h2><p className="mt-7 max-w-lg text-lg leading-8 text-bark">Calm, intentional design where every detail serves a purpose—and furniture becomes part of your life and your story.</p></div>
          <div className="relative aspect-[16/10] overflow-hidden bg-stone"><Image src="/photos/about/01.webp" alt="Three generations of the Surí family in the workshop" fill sizes="(max-width:1024px) 100vw, 55vw" className="object-cover object-center" /></div>
        </div>
      </section>
    </>
  );
}
