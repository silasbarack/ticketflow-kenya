import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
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
 * The "Gate Pass" home hero: headline and quick filters on a night-event photo,
 * beside a phone that floats gently and shows a real, scannable QR code for
 * this site's events. City shortcuts sit underneath.
 */
export default function HomeHero() {
  return (
    <>
      <section className="gp-hero-wrap">
        <div className="container-page">
          <div className="gp-hero">
            <div className="gp-hero-bg" aria-hidden="true">
              <Image src="/hero-party.jpg" alt="" fill priority sizes="100vw" />
            </div>

            <div className="gp-hero-copy">
              <span className="gp-mono gp-hero-kicker tf-rise">Admit one · Kenya&apos;s event pass</span>
              <h1 className="tf-rise" style={{ '--d': '80ms' } as React.CSSProperties}>
                Discover Kenya&apos;s<br />
                <span className="gp-accent">best events.</span>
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

          <nav className="gp-cities" aria-label="Events by city">
            <span className="gp-mono">Cities</span>
            {CITIES.map((city) => (
              <Link key={city} href={'/events?city=' + encodeURIComponent(city)}>{city}</Link>
            ))}
          </nav>
        </div>
      </section>
    </>
  );
}
