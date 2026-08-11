import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { business } from '@/content/site';

export const metadata: Metadata = {
  title: 'Rhythm Dining Table',
  description: 'Solid wood Rhythm dining table by Surí Furnishing & Design.',
};

const gallery = ['/photos/home/08.webp', '/photos/services/01.webp', '/photos/home/07.webp', '/photos/home/12.webp'];

export default function ProductPage() {
  const inquiry = `mailto:${business.email}?subject=${encodeURIComponent('Rhythm Dining Table inquiry')}`;

  return (
    <>
      <section className="shell pt-32 pb-20 md:pt-40">
        <Link href="/surifurniturecollections" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-bark hover:text-olive"><ArrowLeft className="h-4 w-4" /> Back to Rhythm</Link>
        <div className="mt-8 grid gap-12 lg:grid-cols-[1.55fr_0.75fr] lg:items-start">
          <div className="grid gap-4 sm:grid-cols-[7rem_1fr]">
            <div className="order-2 flex gap-3 overflow-x-auto sm:order-1 sm:flex-col">
              {gallery.map((src, index) => <div key={src} className="relative aspect-square w-24 shrink-0 overflow-hidden bg-linen sm:w-full"><Image src={src} alt={`Rhythm dining table view ${index + 1}`} fill loading={index === 0 ? 'eager' : 'lazy'} sizes="7rem" className="object-cover" /></div>)}
            </div>
            <div className="order-1 sm:order-2 lg:sticky lg:top-32">
              <div className="relative aspect-[5/4] overflow-hidden bg-linen">
                <Image src={gallery[0]} alt="Rhythm solid wood dining table" fill loading="eager" sizes="(max-width:1024px) 100vw, 55vw" className="object-cover" />
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-32">
            <p className="eyebrow">Dining table</p>
            <h1 className="mt-4 font-display text-[clamp(2.8rem,4.5vw,4.2rem)] font-medium leading-none">Rhythm</h1>
            <p className="mt-5 text-xl text-bark">From $2,950 USD</p>
            <p className="mt-1 text-sm text-sand">Final price depends on dimensions and finish.</p>
            <div className="mt-8 space-y-6 border-y border-stone py-7 text-sm">
              <div><p className="spec-note">Dimensions</p><p className="mt-2 text-bark">200 cm L × 100 cm W × 75 cm H</p></div>
              <div><p className="spec-note">Seats</p><p className="mt-2 text-bark">Comfortably seats 6–8</p></div>
              <div><p className="spec-note">Material</p><p className="mt-2 text-bark">Solid tropical hardwood</p></div>
              <div><p className="spec-note">Finish</p><p className="mt-2 text-bark">Natural oil finish</p></div>
            </div>
            <a href={inquiry} className="mt-8 flex w-full items-center justify-center bg-olive px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-cream hover:bg-ink">Request this piece</a>
            <a href={business.whatsappHref} target="_blank" rel="noreferrer" className="mt-4 flex items-center justify-center gap-2 text-sm text-bark hover:text-olive"><MessageCircle className="h-4 w-4" /> Speak with a designer</a>
          </aside>
        </div>
      </section>

      <section className="border-t border-stone bg-paper">
        <div className="shell grid gap-10 py-16 md:grid-cols-[0.9fr_1.1fr] md:py-24">
          <div>
            <p className="eyebrow">Description</p>
            <p className="mt-7 max-w-lg text-lg leading-8 text-bark">Defined by generous proportions and a one-of-a-kind live edge, the Rhythm Dining Table brings together Surí craftsmanship and the natural character of Costa Rican wood.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {['Solid wood construction', 'Hand-finished in Costa Rica', 'Seats 6–8 comfortably', 'Made to order'].map((feature) => <p key={feature} className="border-b border-stone pb-4 text-sm text-bark">{feature}</p>)}
          </div>
        </div>
      </section>
    </>
  );
}
