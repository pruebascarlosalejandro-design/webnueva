import Link from 'next/link';
import { Mail, MapPin } from 'lucide-react';
import { business } from '@/content/site';
import { InstagramIcon, WhatsappIcon } from '@/components/brand/SocialIcons';

const year = new Date().getFullYear();

const channels = [
  { label: 'Email', value: business.email, href: `mailto:${business.email}`, icon: Mail },
  { label: 'WhatsApp', value: business.whatsappDisplay, href: business.whatsappHref, icon: WhatsappIcon },
  { label: 'Instagram', value: '@surifurnishing', href: business.instagram, icon: InstagramIcon },
] as const;

export default function MainFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#a99b88] text-cream">
      <div aria-hidden className="absolute inset-0 bg-[url('/footer-palm-shadow.png')] bg-cover bg-left opacity-20 mix-blend-multiply" />
      <div className="shell relative z-10 py-12 md:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_2.9fr] lg:items-center">
          <div className="border-cream/35 lg:border-r lg:pr-10">
            <p className="font-display text-4xl font-medium text-cream">Start a Project</p>
            <p className="mt-3 max-w-sm text-sm leading-6 text-cream/85">
              Share your project details and a member of our team will be in touch.
            </p>
            <Link href="/contact-us" className="mt-5 inline-flex border-b border-cream/60 pb-1 text-xs font-semibold uppercase tracking-[0.17em] hover:border-cream">
              Tell us about your space
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {channels.map(({ label, value, href, icon: Icon }) => (
              <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined} className="group flex items-center gap-4 sm:border-r sm:border-cream/30 sm:last:border-0">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-cream/70 transition-colors group-hover:bg-cream group-hover:text-[#897a68]">
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-cream/75">{label}</span>
                  <span className="mt-1 block text-sm text-cream">{value}</span>
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-cream/30 pt-6 text-[0.65rem] uppercase tracking-[0.12em] text-cream/75 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {business.fullName}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {business.location}</span>
            <Link href="/faq" className="hover:text-cream">FAQ</Link>
            <Link href="/contact-us" className="hover:text-cream">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
