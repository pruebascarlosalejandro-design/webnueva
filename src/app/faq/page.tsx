import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Answers about Surí materials, custom furniture, timelines, delivery, and project collaboration.',
};

const questions = [
  ['What materials do you use?', 'We work primarily with selected tropical hardwoods, natural stone, woven fibers, performance fabrics, and finishes chosen for Costa Rica’s climate.'],
  ['Do you offer custom furniture?', 'Yes. Our Atelier develops select custom pieces for residential, hospitality, and commercial spaces.'],
  ['What is the lead time for custom furniture?', 'Lead times vary by scope and material availability. We confirm a production schedule after approving dimensions, finishes, and specifications.'],
  ['How does delivery and installation work?', 'Our team coordinates delivery, placement, assembly, and final styling so each space is ready to use.'],
  ['Do you work with architects and interior designers?', 'Yes. We collaborate with architects, designers, developers, property managers, and hospitality teams.'],
  ['Do you ship internationally?', 'International shipping is reviewed case by case. Contact the studio with the destination and pieces you are considering.'],
  ['Do you offer a warranty?', 'Warranty terms depend on the product and project scope and are included in the final proposal.'],
] as const;

export default function FAQPage() {
  return (
    <>
      <section className="shell pt-36 pb-16 md:pt-44 md:pb-24">
        <p className="eyebrow">Home / FAQ</p>
        <h1 className="mt-7 max-w-3xl font-display text-[clamp(3rem,5.5vw,5.25rem)] font-medium leading-[0.98]">Questions &amp; Answers.<br />Frequently asked questions.</h1>
        <p className="mt-7 max-w-lg text-lg leading-8 text-bark">Below you’ll find answers to common questions about our furniture, process, and services.</p>
        <div className="mt-12 border-t border-stone">
          {questions.map(([question, answer]) => (
            <details key={question} className="group border-b border-stone">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-base text-ink marker:content-none"><span>{question}</span><span className="text-3xl font-light text-olive transition-transform group-open:rotate-45">+</span></summary>
              <p className="max-w-3xl pb-7 pr-12 text-sm leading-7 text-bark">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="grid border-t border-stone md:grid-cols-2">
        <div className="flex items-center bg-linen px-[clamp(1.5rem,6vw,6rem)] py-16 md:py-24"><div><h2 className="font-display text-[clamp(2.8rem,5vw,4.7rem)] font-medium leading-[1.02]">Still have questions?<br />We’re here to help.</h2><p className="mt-6 text-lg text-bark">From our team of experts to your home.</p><Link href="/contact-us" className="mt-8 inline-flex bg-olive px-8 py-4 text-xs font-semibold uppercase tracking-[0.17em] text-cream hover:bg-ink">Contact us</Link></div></div>
        <div className="relative min-h-[28rem] bg-stone"><Image src="/photos/home/15.webp" alt="Round handcrafted Surí dining table" fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" /></div>
      </section>
    </>
  );
}
