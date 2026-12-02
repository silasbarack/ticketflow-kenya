import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, IBM_Plex_Mono, Instrument_Serif, Plus_Jakarta_Sans } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import Providers from './providers';
import { Suspense } from 'react';
import Navbar from '@/components/Navbar';
import NavigationProgress from '@/components/NavigationProgress';
import Footer from '@/components/Footer';
import CookieConsentBanner from '@/components/CookieConsentBanner';
import SupportChat from '@/components/SupportChat';
import { BG_COLOR_KEY, BLACK } from '@/lib/appearance';

// Three faces, each with one job: Plus Jakarta Sans for body text and UI,
// Bricolage Grotesque for headings and display numbers, and Instrument Serif
// italic for the red accent words and the "Good Events / Brighter People" script,
// plus IBM Plex Mono for small ticket-style labels (dates, codes, eyebrows).
const bodySans = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-body', display: 'swap' });
const displaySans = Bricolage_Grotesque({ subsets: ['latin'], weight: ['500', '600', '700', '800'], variable: '--font-display', display: 'swap' });
const ticketMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['500', '600'], variable: '--font-mono', display: 'swap' });
const accentSerif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-accent', display: 'swap' });

export const metadata: Metadata = {
  title: {
    default: 'TicketFlow Kenya | Discover Events & Book with M-Pesa',
    template: '%s | TicketFlow Kenya',
  },
  description: 'Discover Kenya’s best events — concerts, festivals, theatre, sports and more. Book securely with M-Pesa and get instant QR e-tickets.',
  openGraph: {
    title: 'TicketFlow Kenya',
    description: 'Discover events across Kenya and book securely with M-Pesa.',
    type: 'website',
    locale: 'en_KE',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TicketFlow Kenya',
    description: 'Discover events across Kenya and book securely with M-Pesa.',
  },
};

export const viewport: Viewport = { themeColor: '#e6002d' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bodySans.variable} ${displaySans.variable} ${accentSerif.variable} ${ticketMono.variable}`} suppressHydrationWarning>
      <head>
        <Script
          id="apply-bg-color"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `try{var c=localStorage.getItem('${BG_COLOR_KEY}');if(c){document.documentElement.style.setProperty('--bg-color',c);document.documentElement.dataset.theme=c.toLowerCase()==='${BLACK}'?'dark':'light';}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-screen font-sans text-navy-900 antialiased">
        <Providers>
          {/* useSearchParams() inside needs a Suspense boundary. */}
          <Suspense fallback={null}>
            <NavigationProgress />
          </Suspense>
          <Navbar />
          {children}
          <Footer />
          <CookieConsentBanner />
          <SupportChat />
        </Providers>
      </body>
    </html>
  );
}
