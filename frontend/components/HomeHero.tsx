import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, Sparkles } from 'lucide-react';
import Logo from '@/components/Logo';
import SiteQrCode from '@/components/SiteQrCode';

export const CITIES = ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret', 'Diani', 'Naivasha', 'Thika', 'Nanyuki', 'Malindi'];

/** One-tap shortcuts into the catalogue; each is a plain /events filter link. */
const QUICK_FILTERS = [
  { label: 'This weekend', href: '/events?date=weekend' },
  { label: 'Concerts', href: '/events?category=music' },
  { label: 'Festivals', href: '/events?category=festival' },
  { label: 'Mombasa', href: '/events?city=Mombasa' },
  { label: 'Next 30 days', href: '/events?date=month' },
];

/**
 * The "Poster Wall" home hero: a photo from a live night show, darkened so the
 * headline and quick filters read, with faint TicketFlow Kenya logos drifting across
 * it and a phone that floats gently showing a real, scannable QR code for this
 * site's events. Underneath, the red ribbon scrolls Kenya's major towns; each town
 * links to its events.
 */
export default function HomeHero() {
  return (
    <>
      <section className="gp-hero-wrap">
        <div className="container-page">
          <div className="gp-hero">
            <div className="gp-hero-photo" aria-hidden="true">
              <Image src="/hero-party.jpg" alt="" fill priority sizes="(max-width: 1320px) 100vw, 1240px" />
            </div>
            {/* Faint TicketFlow Kenya logos drifting slowly across the photo. */}
            <div className="gp-hero-brand" aria-hidden="true">
              {[0, 1].map((copy) => (
                <span key={copy}>
                  {Array.from({ length: 5 }, (_, index) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={index} src="/brand/ticketflow-logo-horizontal-light.png" alt="" draggable={false} />
                  ))}
                </span>
              ))}
            </div>
            <div className="gp-hero-copy">
              <span className="gp-sticker tf-rise">Now on sale</span>
              <h1 className="tf-rise" style={{ '--d': '80ms' } as React.CSSProperties}>
                Kenya.<br />Live.<br />
                <span className="gp-hero-pop">Tonight.</span>
              </h1>
              <p className="gp-hero-lead tf-rise" style={{ '--d': '160ms' } as React.CSSProperties}>
                Concerts, festivals, theatre and sport across Kenya. Pick your tickets, pay with M-Pesa,
                and walk in with a QR ticket.
              </p>
              <nav className="gp-quick tf-rise" style={{ '--d': '240ms' } as React.CSSProperties} aria-label="Quick filters">
                {QUICK_FILTERS.map((item, index) => (
                  <Link key={item.label} href={item.href} className={index === 0 ? 'on' : ''}>{item.label}</Link>
                ))}
              </nav>
            </div>

            <div className="gp-hero-visual tf-rise" style={{ '--d': '200ms' } as React.CSSProperties}>
              <div className="tf-phone gp-phone" aria-hidden="true">
                <div className="tf-phone-screen">
                  <span className="tf-phone-notch" />
                  <Logo variant="stacked" theme="light" />
                  <span className="gp-mono gp-phone-label">E-ticket · Scan to explore</span>
                  <div className="tf-phone-qr"><SiteQrCode /></div>
                  <span className="tf-script">Good Events<br /><b>Brighter People</b></span>
                  <span className="tf-phone-chip">ADMIT ONE · VIP</span>
                </div>
              </div>
              <div className="tf-hero-toast gp-toast" aria-hidden="true">
                <span><CheckCircle2 size={20} /></span>
                <span><b>Payment confirmed</b><small>Your QR ticket is ready</small></span>
              </div>
            </div>
          </div>

        </div>
      </section>

      <nav className="tf-marquee gp-ribbon" aria-label="Events by town">
        <div className="tf-marquee-track">
          {[0, 1].map((copy) => (
            <span key={copy} aria-hidden={copy === 1 ? true : undefined}>
              {CITIES.map((city) => (
                <span key={city + copy}>
                  <Sparkles size={14} aria-hidden="true" />
                  <Link href={'/events?city=' + encodeURIComponent(city)} tabIndex={copy === 1 ? -1 : undefined}>{city}</Link>
                </span>
              ))}
            </span>
          ))}
        </div>
      </nav>
    </>
  );
}
