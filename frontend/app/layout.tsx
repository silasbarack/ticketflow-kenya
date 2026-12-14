import type { Metadata, Viewport } from 'next';
import { Roboto } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import Providers from './providers';
import { Suspense } from 'react';
import Navbar from '@/components/Navbar';
import NavigationProgress from '@/components/NavigationProgress';
import Footer from '@/components/Footer';
import CookieConsentBanner from '@/components/CookieConsentBanner';
import SupportChat from '@/components/SupportChat';
import IntroSplash from '@/components/IntroSplash';
import { INTRO_SEEN_KEY } from '@/lib/intro';
import { BG_COLOR_KEY, BLACK } from '@/lib/appearance';

// Roboto is the only typeface: body, headings (Black, uppercase), labels and the
// italic "Good Events / Brighter People" script all use it.
const roboto = Roboto({ subsets: ['latin'], weight: ['400', '500', '700', '900'], style: ['normal', 'italic'], variable: '--font-roboto', display: 'swap' });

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
    <html lang="en" className={roboto.variable} suppressHydrationWarning>
      <head>
        <Script
          id="apply-bg-color"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `try{var c=localStorage.getItem('${BG_COLOR_KEY}');if(c){document.documentElement.style.setProperty('--bg-color',c);document.documentElement.dataset.theme=c.toLowerCase()==='${BLACK}'?'dark':'light';}}catch(e){}`,
          }}
        />
        {/* Hide the brand intro before first paint once it has played this session. */}
        <script
          id="intro-seen"
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem('${INTRO_SEEN_KEY}'))document.documentElement.classList.add('tf-intro-done');}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-screen font-sans text-navy-900 antialiased">
        <IntroSplash />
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
