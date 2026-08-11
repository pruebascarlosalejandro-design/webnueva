import type { Metadata } from 'next';
import { Cormorant_Garamond, Instrument_Sans } from 'next/font/google';
import './globals.css';
import { business } from '@/content/site';
import SmoothScroll from '@/components/layout/SmoothScroll';
import Header from '@/components/layout/Header';
import MainFooter from '@/components/layout/MainFooter';

// Display serif — Cormorant Garamond. Warm, high-craft, editorial. Used at
// medium weights (not hairline) so it reads confident, not delicate.
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

// Body + UI + nav + labels — Instrument Sans. Modern, architectural, warm.
// Two families total (Cormorant + Instrument).
const instrument = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-instrument',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.surifurnishing.com'),
  title: {
    default: `${business.fullName} — ${business.tagline}`,
    template: `%s — ${business.fullName}`,
  },
  description:
    'Surí Furnishing & Design delivers curated furnishing, turnkey execution, and custom Atelier craftsmanship for premium residences, vacation rentals, and hospitality spaces in Guanacaste, Costa Rica.',
  keywords: [
    'furnishing Costa Rica',
    'turnkey furnishing',
    'custom furniture Guanacaste',
    'hospitality furnishing',
    'vacation rental furnishing',
    'interior styling Costa Rica',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: `${business.fullName} — ${business.tagline}`,
    description:
      'Curated furnishing, turnkey execution, and custom craftsmanship for premium spaces in Costa Rica.',
    siteName: business.fullName,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${instrument.variable}`}
    >
      <body>
        <SmoothScroll>
          <Header />
          <main id="main">{children}</main>
          <MainFooter />
        </SmoothScroll>
      </body>
    </html>
  );
}
