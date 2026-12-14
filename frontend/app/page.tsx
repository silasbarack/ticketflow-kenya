'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowRight, BriefcaseBusiness, Check, Drama, Martini, Music2, PartyPopper, Trophy, UsersRound,
} from 'lucide-react';
import { api } from '@/lib/api';
import { EventItem } from '@/types';
import { formatCurrency } from '@/lib/format';
import { SERVICE_FEE_PERCENT } from '@/lib/fees';
import HomeHero from '@/components/HomeHero';
import EventCard, { cardDate, lowestPrice } from '@/components/EventCard';
import EventPoster from '@/components/EventPoster';
import Reveal from '@/components/Reveal';
import { EventCardSkeletonGrid } from '@/components/ui/Skeleton';

const CATEGORIES = [
  { label: 'Concerts', icon: Music2, href: '/events?category=music' },
  { label: 'Festivals', icon: PartyPopper, href: '/events?category=festival' },
  { label: 'Theatre', icon: Drama, href: '/events?category=culture' },
  { label: 'Sports', icon: Trophy, href: '/events?category=sports' },
  { label: 'Conferences', icon: BriefcaseBusiness, href: '/events?category=technology' },
  { label: 'Nightlife', icon: Martini, href: '/events?category=nightlife' },
  { label: 'Family', icon: UsersRound, href: '/events?category=entertainment' },
];

const STEPS = [
  { n: '01 — Pick', title: 'Choose your tickets', text: 'Find an event, pick a tier and quantity, and see the full price with the ' + SERVICE_FEE_PERCENT + '% service fee before you pay.' },
  { n: '02 — Pay', title: 'Confirm on M-Pesa', text: 'An M-Pesa prompt pops up on your phone. Enter your PIN and Safaricom confirms the payment.' },
  { n: '03 — Go', title: 'Scan in at the gate', text: 'Your QR ticket arrives in the app and by email. One scan at the gate and you are in.' },
];

const PERKS = [
  { title: 'Keep your full ticket price', text: 'Buyers pay the ' + SERVICE_FEE_PERCENT + '% service fee, shown before they pay.' },
  { title: 'Every event reviewed', text: 'Listings are approved before they go on sale.' },
  { title: 'Live sales and check-ins', text: 'Watch orders and gate scans as they happen.' },
  { title: 'Gate scanner on your phone', text: 'Scan QR tickets with any smartphone camera.' },
];

/** The #1 trending event: poster on the left, details on the right, so the poster's own artwork stays unobstructed. */
function FeaturedEvent({ event }: { event: EventItem }) {
  const date = cardDate(event.startDateTime);
  const price = lowestPrice(event);
  const url = '/events/' + event.slug;
  return (
    <Link href={url} className="gp-featured">
      <span className="gp-featured-poster">
        <EventPoster src={event.posterUrl} alt={event.posterAlt || event.title} priority objectPosition="center" sizes="(max-width: 860px) 100vw, 55vw" />
      </span>
      <span className="gp-featured-body">
        <span className="gp-sticker">#1 trending{event.category?.name ? ' · ' + event.category.name : ''}</span>
        <span className="gp-featured-title">{event.title}</span>
        <span className="gp-featured-meta">{date.label} · {event.venue}, {event.city}</span>
        <span className="gp-tear" aria-hidden="true" />
        <span className="gp-featured-foot">
          <span className="gp-featured-price">{price ? <>From {formatCurrency(price)}</> : 'View tickets'}</span>
          <span className="gp-btn gp-btn-red">Get tickets</span>
        </span>
      </span>
    </Link>
  );
}

export default function HomePage() {
  const { data, isLoading } = useQuery({
    queryKey: ['home-events'],
    queryFn: async () => (await api.get('/events', { params: { take: 30 } })).data as { events: EventItem[]; total: number },
  });

  const events = useMemo(() => {
    return (data?.events || [])
      .filter((event) => Date.parse(event.endDateTime) >= Date.now())
      .sort((a, b) => Date.parse(a.startDateTime) - Date.parse(b.startDateTime));
  }, [data]);

  const [featured, ...rest] = events;
  const trending = rest.slice(0, 4);

  return (
    <main className="tf-home gp-home">
      <HomeHero />

      {/* ---------------- Trending ---------------- */}
      <section className="gp-section">
        <div className="container-page">
          <Reveal className="gp-section-head">
            <h2>Hot <span className="gp-accent">this week</span></h2>
            <Link href="/events" className="tf-link">View all events <ArrowRight size={16} /></Link>
          </Reveal>
          {isLoading && events.length === 0 ? (
            <EventCardSkeletonGrid count={4} />
          ) : (
            <>
              {featured && <Reveal><FeaturedEvent event={featured} /></Reveal>}
              <div className="gp-card-grid">
                {trending.map((event, index) => (
                  <Reveal key={event.id} delay={index * 90} className="flex">
                    <EventCard event={event} priority={index < 2} />
                  </Reveal>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* ---------------- Categories ---------------- */}
      <section className="gp-section" id="categories">
        <div className="container-page">
          <Reveal><h2 className="gp-h2-sm">Pick your scene</h2></Reveal>
          <div className="gp-cat-grid">
            {CATEGORIES.map(({ label, icon: Icon, href }, index) => (
              <Reveal key={label} delay={index * 50} className="flex">
                <Link href={href} className="gp-cat"><span><Icon size={22} /></span><b>{label}</b></Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- How it works ---------------- */}
      <section className="gp-section" id="about">
        <div className="container-page">
          <Reveal className="gp-steps">
            <div className="gp-steps-head">
              <h2>From tap to gate<br /><span className="gp-accent">in three steps.</span></h2>
              <p>No card and no printing. Prices include every fee before you pay.</p>
            </div>
            <ol>
              {STEPS.map((step) => (
                <li key={step.n}>
                  <span className="gp-mono gp-red">{step.n}</span>
                  <b>{step.title}</b>
                  <span>{step.text}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Organizers ---------------- */}
      <section className="gp-section" id="for-organizers">
        <div className="container-page">
          <Reveal className="gp-org">
            <div className="gp-org-photo" aria-hidden="true">
              <Image src="/organizers-night.jpg" alt="" fill sizes="(max-width: 1320px) 100vw, 1240px" />
            </div>
            <div className="gp-org-copy">
              <span className="gp-mono">For event organizers</span>
              <h2>Sell out your next event.<br /><span className="gp-accent gp-accent-white">No website needed.</span></h2>
              <p>List your event, sell tickets through M-Pesa and scan guests in at the gate from your phone.</p>
              <div className="gp-org-actions">
                <Link href="/register" className="gp-btn gp-btn-white">Create an event</Link>
                <Link href="/login" className="gp-btn gp-btn-ghost">Organizer sign in</Link>
              </div>
            </div>
            <ul className="gp-org-perks">
              {PERKS.map((perk) => (
                <li key={perk.title}><Check size={22} strokeWidth={2.6} aria-hidden="true" /><span><b>{perk.title}</b><small>{perk.text}</small></span></li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
