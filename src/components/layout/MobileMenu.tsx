'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as Dialog from '@radix-ui/react-dialog';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Mail, X } from 'lucide-react';
import { business, nav } from '@/content/site';
import SuriLogo from '@/components/brand/SuriLogo';
import { WhatsappIcon } from '@/components/brand/SocialIcons';
import { cn } from '@/lib/utils';

const ease = [0.22, 1, 0.36, 1] as const;

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label="Open menu"
          className="group flex h-11 w-11 flex-col items-center justify-center gap-[6px]"
        >
          <span className="block h-px w-6 bg-ink transition-transform group-hover:translate-x-1" />
          <span className="block h-px w-6 bg-ink" />
          <span className="block h-px w-6 bg-ink transition-transform group-hover:-translate-x-1" />
        </button>
      </Dialog.Trigger>

      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                className="fixed inset-0 z-[60] bg-ink/45 backdrop-blur-[2px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              />
            </Dialog.Overlay>
            <Dialog.Content asChild aria-describedby={undefined}>
              <motion.aside
                className="fixed inset-y-0 right-0 z-[61] grid w-full max-w-[76rem] overflow-y-auto bg-paper shadow-2xl md:grid-cols-[38%_62%]"
                initial={reduce ? { opacity: 0 } : { x: '100%' }}
                animate={{ x: 0, opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { x: '100%' }}
                transition={{ duration: 0.48, ease }}
              >
                <div className="relative hidden min-h-screen overflow-hidden md:block">
                  <Image
                    src="/photos/home/01.webp"
                    alt="Surí furnished residence overlooking the Pacific"
                    fill
                    sizes="38vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-ink/35" />
                </div>

                <div className="flex min-h-screen flex-col px-6 py-6 sm:px-10 md:px-14 md:py-10 lg:px-20">
                  <div className="flex items-center justify-between">
                    <Dialog.Title asChild>
                      <Link href="/" aria-label="Surí home">
                        <SuriLogo variant="lockup" className="h-11 text-ink" />
                      </Link>
                    </Dialog.Title>
                    <Dialog.Close aria-label="Close menu" className="flex h-12 w-12 items-center justify-center text-ink hover:text-olive">
                      <X className="h-7 w-7" strokeWidth={1.25} />
                    </Dialog.Close>
                  </div>

                  <nav className="mt-10 border-t border-stone md:mt-14" aria-label="Menu">
                    {nav.map((item, index) => (
                      <motion.div
                        key={item.href}
                        initial={reduce ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.12 + index * 0.04, duration: 0.38, ease }}
                      >
                        <Dialog.Close asChild>
                          <Link
                            href={item.href}
                            className={cn(
                              'group flex min-h-[4.2rem] items-center justify-between border-b border-stone py-4 text-[0.85rem] font-semibold uppercase tracking-[0.22em] transition-colors md:min-h-[4.75rem] md:text-[0.98rem]',
                              pathname === item.href ? 'bg-linen px-5 text-olive' : 'text-ink hover:bg-linen/70 hover:px-5',
                            )}
                          >
                            {item.label}
                            <ArrowRight className="h-5 w-5 opacity-0 transition-opacity group-hover:opacity-100" strokeWidth={1.4} />
                          </Link>
                        </Dialog.Close>
                      </motion.div>
                    ))}
                  </nav>

                  <div className="mt-10 max-w-lg md:mt-auto md:pt-12">
                    <p className="font-display text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.02] text-ink">
                      Curated furnishing for premium spaces.
                    </p>
                    <p className="mt-5 max-w-md text-sm leading-7 text-bark">
                      Curated collections, turnkey execution, and custom craftsmanship under one unified vision.
                    </p>
                    <Dialog.Close asChild>
                      <Link href="/contact-us" className="mt-7 inline-flex items-center gap-3 bg-olive px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-cream hover:bg-ink">
                        Start a project <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Dialog.Close>

                    <div className="mt-8 flex flex-col gap-3 border-t border-stone pt-6 text-sm sm:flex-row sm:gap-8">
                      <a href={`mailto:${business.email}`} className="flex items-center gap-2 text-bark hover:text-olive">
                        <Mail className="h-4 w-4" /> {business.email}
                      </a>
                      <a href={business.whatsappHref} className="flex items-center gap-2 text-bark hover:text-olive" target="_blank" rel="noreferrer">
                        <WhatsappIcon className="h-4 w-4" /> {business.whatsappDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </motion.aside>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
