import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Rhythm Collection',
  description: 'Rhythm furniture by Surí: natural materials, mindful proportions, and handcrafted Costa Rican woodwork.',
};

const products = [
  { name: 'Dining Table', code: 'RHYT–100', image: '/photos/home/08.webp', href: '/surifurniturecollections/rhythm-dining-table' },
  { name: 'Carved Sideboard', code: 'RHYT–200', image: '/photos/atelier/01.webp' },
  { name: 'Media Console', code: 'RHYT–300', image: '/photos/home/14.webp' },
  { name: 'Platform Bed', code: 'RHYT–400', image: '/photos/home/09.webp' },
  { name: 'Sculptural Table', code: 'RHYT–500', image: '/photos/home/12.webp' },
  { name: 'Hand-carved Cabinet', code: 'RHYT–600', image: '/photos/atelier/03.webp' },
] as const;

export default function CollectionsPage() {
  return (
    <>
      <section className="shell pt-36 pb-14 md:pt-44 md:pb-20">
        <div className="grid gap-10 border-b border-stone pb-16 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <div>
            <p className="eyebrow">03 Collections</p>
            <p className="mt-10 text-sm font-semibold uppercase tracking-[0.2em] text-olive">Rhythm</p>
            <h1 className="mt-7 max-w-xl font-display text-[clamp(3rem,5.5vw,5.2rem)] font-medium leading-[0.98]">Furniture designed<br />to live in rhythm.</h1>
            <p className="mt-8 max-w-lg text-lg leading-8 text-bark">Natural materials and mindful proportions—each piece brings warmth, balance, and a lasting presence to your space.</p>
            <a href="#collection" className="group mt-9 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-olive">Explore the collection <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></a>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden bg-linen">
            <Image src="/photos/home/08.webp" alt="Live-edge wood dining table made by Surí" fill loading="eager" sizes="(max-width:1024px) 100vw, 52vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section id="collection" className="shell pb-24">
        <div className="flex flex-wrap gap-x-9 gap-y-3 border-b border-stone pb-5 text-[0.72rem] font-semibold uppercase tracking-[0.14em]">
          <span className="border-b border-olive pb-2 text-olive">All</span>
          <span>Tables</span><span>Storage</span><span>Bedroom</span><span>Custom</span>
        </div>
        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
            const content = (
              <>
                <div className="relative aspect-[4/3] overflow-hidden bg-linen">
                  <Image src={product.image} alt={product.name} fill loading={product.image === '/photos/home/08.webp' ? 'eager' : 'lazy'} sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 32vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-medium">{product.name}</h2>
                <p className="mt-1 text-xs font-medium tracking-[0.08em] text-bark">{product.code}</p>
              </>
            );
            return 'href' in product ? <Link key={product.name} href={product.href} className="group">{content}</Link> : <article key={product.name} className="group">{content}</article>;
          })}
        </div>
      </section>
    </>
  );
}
