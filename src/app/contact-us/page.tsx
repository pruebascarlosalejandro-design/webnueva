import type { Metadata } from 'next';
import Image from 'next/image';
import { Clock3, Mail, MapPin, Phone } from 'lucide-react';
import ContactForm from '@/components/forms/ContactForm';
import { business } from '@/content/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Start a furnishing project with Surí in Guanacaste, Costa Rica.',
};

export default function ContactPage() {
  return (
    <section className="shell pt-36 pb-24 md:pt-44">
      <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div>
          <p className="eyebrow">Contact</p>
          <h1 className="mt-7 font-display text-[clamp(3rem,5vw,5rem)] font-medium leading-[0.98]">Let’s create something extraordinary together.</h1>
          <p className="mt-7 max-w-lg text-lg leading-8 text-bark">We’d love to hear about your project. Tell us a little about your space and how we can help bring it to life.</p>

          <div className="mt-12 bg-linen p-8 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-olive">Contact information</p>
            <div className="mt-8 space-y-7 text-sm text-bark">
              <div className="flex gap-4"><MapPin className="h-6 w-6 shrink-0 text-olive" strokeWidth={1.5} /><p><strong className="block text-xs uppercase tracking-[0.12em] text-ink">Studio</strong><span className="mt-1 block">{business.location}<br />By appointment</span></p></div>
              <div className="flex gap-4"><Mail className="h-6 w-6 shrink-0 text-olive" strokeWidth={1.5} /><p><strong className="block text-xs uppercase tracking-[0.12em] text-ink">Email</strong><a href={`mailto:${business.email}`} className="mt-1 block hover:text-olive">{business.email}</a></p></div>
              <div className="flex gap-4"><Phone className="h-6 w-6 shrink-0 text-olive" strokeWidth={1.5} /><p><strong className="block text-xs uppercase tracking-[0.12em] text-ink">WhatsApp</strong><a href={business.whatsappHref} className="mt-1 block hover:text-olive">{business.whatsappDisplay}</a></p></div>
              <div className="flex gap-4"><Clock3 className="h-6 w-6 shrink-0 text-olive" strokeWidth={1.5} /><p><strong className="block text-xs uppercase tracking-[0.12em] text-ink">Hours</strong><span className="mt-1 block">Monday – Friday<br />9:00 AM – 5:00 PM</span></p></div>
            </div>
          </div>
        </div>

        <div className="border-l border-stone lg:pl-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-olive">Send us a message</p>
          <div className="mt-7"><ContactForm /></div>
          <div className="relative mt-12 aspect-[16/10] overflow-hidden bg-linen"><Image src="/photos/home/29.webp" alt="Surí outdoor furnishing overlooking the Pacific at sunset" fill sizes="(max-width:1024px) 100vw, 48vw" className="object-cover" /></div>
        </div>
      </div>
    </section>
  );
}
