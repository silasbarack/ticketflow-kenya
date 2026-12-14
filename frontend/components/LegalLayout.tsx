'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ReactNode } from 'react';
import clsx from 'clsx';

const POLICIES = [
  { label: 'Privacy Policy', href: '/legal/privacy-policy' },
  { label: 'Terms and Conditions', href: '/legal/terms-and-conditions' },
  { label: 'Payment Policy', href: '/legal/payment-policy' },
  { label: 'Ticket Purchase Policy', href: '/legal/ticket-purchase-policy' },
  { label: 'Event Organizer Policy', href: '/legal/event-organizer-policy' },
  { label: 'Cookie Policy', href: '/legal/cookie-policy' },
];

/**
 * A fact the policies need but the business has not confirmed yet (registered
 * name, address, DPO contact...). Rendered highlighted so it cannot go live
 * unnoticed; search the legal pages for `<Placeholder` to find every one.
 */
export function Placeholder({ children }: { children: ReactNode }) {
  return <span className="legal-placeholder">[PLACEHOLDER: {children}]</span>;
}

/** A plain-language summary box shown at the top of a policy. */
export function LegalSummary({ children }: { children: ReactNode }) {
  return <div className="legal-summary">{children}</div>;
}

export default function LegalLayout({
  title,
  effectiveDate,
  lastUpdated,
  children,
}: {
  title: string;
  effectiveDate: string;
  /** When the text was last revised, if that differs from when it takes effect. */
  lastUpdated?: string;
  children: ReactNode;
}) {
  const pathname = usePathname();

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:h-fit">
          <p className="px-1 text-xs font-semibold uppercase tracking-wide text-gray-400">Legal</p>
          <nav className="mt-3 flex flex-col gap-1">
            {POLICIES.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className={clsx(
                  'rounded-btn px-3 py-3 text-sm font-medium transition',
                  pathname === p.href ? 'bg-brand-50 text-brand-700' : 'text-gray-600 hover:bg-gray-100',
                )}
              >
                {p.label}
              </Link>
            ))}
          </nav>
        </aside>

        <article className="border-t-4 border-brand-600 bg-white px-2 py-6 sm:px-8">
          <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
          <p className="mt-2 text-sm text-gray-400">
            {lastUpdated ? <>Last updated: {lastUpdated} · </> : null}Effective date: {effectiveDate}
          </p>
          <div className="prose-legal mt-8 space-y-6 text-sm leading-6 text-gray-700 sm:text-base">{children}</div>
        </article>
      </div>
    </main>
  );
}
