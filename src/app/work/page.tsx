import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Selected residential and hospitality furnishing projects by Surí in Costa Rica.',
};

const projects = [
  ['Villa El Encanto', 'Guanacaste, Costa Rica', '/photos/work/01.webp'],
  ['Casa Melitón', 'Nosara, Costa Rica', '/photos/work/02.webp'],
  ['Pacific Residence', 'Playa Hermosa, Costa Rica', '/photos/work/03.webp'],
  ['The Pavilion', 'Tamarindo, Costa Rica', '/photos/work/04.webp'],
  ['Casa Brisa', 'Papagayo, Costa Rica', '/photos/work/05.webp'],
  ['Hillside Retreat', 'Las Catalinas, Costa Rica', '/photos/work/06.webp'],
] as const;

export default function WorkPage() {
  return (
    <>
      <section className="shell pt-36 pb-12 md:pt-44 md:pb-16">
        <p className="eyebrow">04 Projects</p>
        <h1 className="mt-7 max-w-3xl font-display text-[clamp(3rem,6vw,5.5rem)] font-medium leading-[0.98]">Thoughtfully furnished.<br />Perfectly executed.</h1>
        <p className="mt-7 max-w-xl text-lg leading-8 text-bark">From refined residences to inviting hospitality spaces, each project is a collaboration in craftsmanship and design.</p>
        <div className="mt-10 flex gap-8 border-b border-stone pb-5 text-xs font-semibold uppercase tracking-[0.15em]"><span className="border-b border-olive pb-2 text-olive">All</span><span>Residential</span><span>Hospitality</span></div>
      </section>

      <section className="shell pb-24">
        <div className="grid gap-x-6 gap-y-10 md:grid-cols-2">
          {projects.map(([name, location, image]) => (
            <article key={name} className="group">
              <div className="relative aspect-[16/10] overflow-hidden bg-linen"><Image src={image} alt={`${name}, furnished by Surí`} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.025]" /></div>
              <h2 className="mt-4 font-display text-2xl font-medium">{name}</h2>
              <p className="mt-1 text-sm text-bark">{location}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
