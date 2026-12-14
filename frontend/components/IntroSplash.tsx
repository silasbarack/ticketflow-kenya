'use client';

import { useEffect, useRef, useState } from 'react';
import { INTRO_SEEN_KEY } from '@/lib/intro';

/**
 * Brand intro shown on a visitor's first page load of the session: the
 * TicketFlow ticket streaks in, the wordmark is drawn out behind it, a light
 * sweeps across, then the curtain lifts to reveal the page.
 *
 * The markup is server-rendered so it covers the page from the first paint
 * (no flash of content). An inline script in the root layout adds
 * `tf-intro-done` to <html> before paint when the intro has already played,
 * which hides it with CSS. The animation is pure CSS and ends hidden, so it
 * also clears itself without JavaScript. A tap, click or key skips it.
 */
export default function IntroSplash() {
  const [mounted, setMounted] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (document.documentElement.classList.contains('tf-intro-done')) {
      setMounted(false);
      return;
    }
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, '1');
    } catch {
      // Storage blocked: the intro simply plays again next time.
    }
    const skip = () => setLeaving(true);
    window.addEventListener('keydown', skip, { once: true });
    const fallback = window.setTimeout(() => setMounted(false), 4500);
    return () => {
      window.removeEventListener('keydown', skip);
      window.clearTimeout(fallback);
    };
  }, []);

  useEffect(() => {
    if (!leaving) return;
    const t = window.setTimeout(() => setMounted(false), 500);
    return () => window.clearTimeout(t);
  }, [leaving]);

  if (!mounted) return null;

  return (
    <div
      ref={ref}
      className={'tf-intro' + (leaving ? ' is-leaving' : '')}
      role="presentation"
      aria-hidden="true"
      onClick={() => setLeaving(true)}
      onAnimationEnd={(e) => {
        if (e.target === ref.current && e.animationName === 'tf-intro-lift') setMounted(false);
      }}
    >
      <div className="tf-intro-glow" />
      <div className="tf-intro-stage">
        <div className="tf-intro-lockup">
          <span className="tf-intro-mark">
            <span className="tf-intro-trail" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/intro-mark.png" alt="" width={345} height={189} draggable={false} />
          </span>
          <span className="tf-intro-word">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/intro-wordmark-light.png" alt="" width={623} height={189} draggable={false} />
            <span className="tf-intro-shine" />
          </span>
        </div>
        <p className="tf-intro-tagline">Good Events <span>·</span> Brighter People</p>
        <span className="tf-intro-bar" />
      </div>
    </div>
  );
}
