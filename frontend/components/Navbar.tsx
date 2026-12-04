'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, Search, ShoppingCart, Smartphone } from 'lucide-react';
import clsx from 'clsx';
import { useAuth } from '@/hooks/useAuth';
import { useCart } from '@/hooks/useCart';
import Logo from '@/components/Logo';
import UserMenu from '@/components/UserMenu';
import { PRIMARY_NAV } from '@/lib/nav';

export default function Navbar() {
  const { user } = useAuth();
  const { totalItems } = useCart();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
    <div className="gp-utility">
      <div className="container-page gp-utility-inner">
        <span><Smartphone size={15} aria-hidden="true" /> Pay with M-Pesa. Your QR ticket lands in seconds.</span>
        <span className="gp-utility-links">
          <Link href="/legal/ticket-purchase-policy">Help</Link>
          <Link href="/#for-organizers">Sell tickets</Link>
        </span>
      </div>
    </div>
    <header className={clsx('tf-header', scrolled && 'scrolled')}>
      <div className="container-page tf-header-inner">
        <Link href="/" className="tf-header-logo" aria-label="TicketFlow Kenya home">
          <Logo theme="dark" className="h-full" />
        </Link>

        <form action="/events" className="gp-nav-search" role="search" aria-label="Search events">
          <Search size={17} aria-hidden="true" />
          <input name="q" type="search" placeholder="Search events, artists or venues" aria-label="Search events" />
        </form>

        <nav className="tf-nav" aria-label="Primary navigation">
          {PRIMARY_NAV.map(({ label, href }) => {
            const active = href === '/' ? pathname === '/' : href === '/events' ? pathname.startsWith('/events') : false;
            return <Link key={label} href={href} className={active ? 'active' : ''} aria-current={active ? 'page' : undefined}>{label}</Link>;
          })}
        </nav>

        <div className="tf-header-right">
          <Link href="/events" className="tf-icon-btn gp-search-icon" aria-label="Search events"><Search size={19} /></Link>
          <Link href="/cart" className="tf-icon-btn" aria-label={'Cart with ' + totalItems + ' tickets'}>
            <ShoppingCart size={19} />
            {totalItems > 0 && <span key={totalItems} className="tf-badge">{totalItems > 99 ? '99+' : totalItems}</span>}
          </Link>

          <div className="tf-auth">
            {user ? <UserMenu /> : (
              <>
                <Link href="/login" className="tf-login-btn">Log In</Link>
                <Link href="/register" className="tf-signup-btn tf-shine">Sign Up</Link>
              </>
            )}
          </div>

          <Link
            href="/menu"
            className={clsx('tf-icon-btn tf-menu-btn', pathname === '/menu' && 'active')}
            aria-label="Menu"
            aria-current={pathname === '/menu' ? 'page' : undefined}
          >
            <Menu size={23} />
          </Link>
        </div>
      </div>
    </header>
    </>
  );
}
