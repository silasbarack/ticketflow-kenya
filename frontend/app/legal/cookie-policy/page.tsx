import LegalLayout from '@/components/LegalLayout';

export const metadata = { title: 'Cookie Policy | TicketFlow Kenya' };

export default function CookiePolicyPage() {
  return (
    <LegalLayout title="Cookie Policy" effectiveDate="13 January 2027" lastUpdated="13 December 2026">
      <p>
        This Cookie Policy (hereinafter the “<strong>Policy</strong>”) constitutes the formal
        statement which explains what cookies and similar technologies are, which of them TicketFlow
        Kenya uses, the lawful basis upon which they are used, and the means by which you may control
        them. This Policy forms an integral part of our <a href="/legal/privacy-policy">Privacy
        Policy</a>.
      </p>

      <h2>1. Definitions</h2>
      <ul>
        <li>
          <strong>“Cookie”</strong> means a small text file which a website places on your device in
          order to store information about your visit.
        </li>
        <li>
          <strong>“Similar Technologies”</strong> means browser storage mechanisms, such as{' '}
          <code>localStorage</code> and <code>sessionStorage</code>, which serve a purpose comparable
          to that of Cookies.
        </li>
        <li>
          <strong>“Strictly Necessary Cookies”</strong> means those Cookies which are required for the
          Platform to function and which accordingly cannot be switched off.
        </li>
        <li>
          <strong>“Session”</strong> means the period during which you are logged in to, and actively
          using, the Platform.
        </li>
      </ul>

      <h2>2. The Nature of Cookies</h2>
      <p>
        Cookies are small text files which are placed on your device when you visit a website. In
        addition thereto, we use Similar Technologies, such as <code>localStorage</code>, for the
        same purposes as are described below. Such technologies enable a website to recognise your
        device and to remember information about your visit, for instance whether you are logged in.
      </p>

      <h2>3. Lawful Basis for the Use of Cookies</h2>
      <p>
        We rely upon <strong>your consent</strong> for non-essential Cookies, such consent being
        obtained by means of the cookie banner described in Section 6, whereas we rely upon our{' '}
        <strong>legitimate interest</strong> in operating a secure and functional Platform in respect
        of Strictly Necessary Cookies, which do not require consent under the Data Protection Laws.
      </p>

      <h2>4. Categories of Cookies which We Use</h2>
      <h3>4.1 Strictly necessary</h3>
      <p>
        These Cookies are required for the Platform to function and cannot be switched off. They
        include your session or login token, which is stored in your browser so that you remain
        logged in, together with a record of your cookie consent choice itself.
      </p>
      <h3>4.2 Functional</h3>
      <p>
        These Cookies remember your preferences, such as the filters which you have applied whilst
        browsing Events, in order that your next visit may be more convenient.
      </p>
      <h3>4.3 Analytics</h3>
      <p>
        These Cookies assist us in understanding how the Platform is used, for example which Events
        are viewed most frequently and which pages contain errors, so that we may improve it. Where
        used, analytics data is aggregated and shall <strong>not</strong> be used to identify you
        personally for marketing purposes.
      </p>
      <h3>4.4 Payment-related</h3>
      <p>
        These Cookies are used during checkout to track the status of an M-Pesa payment in progress,
        so that we may display an up-to-date confirmation to you without requiring you to refresh the
        page.
      </p>

      <h2>5. Cookies which We Do Not Use</h2>
      <p>
        We do <strong>not</strong> use third-party advertising Cookies, nor do we sell to advertisers
        any information collected by means of Cookies.
      </p>

      <h2>6. Management of Your Cookie Preferences</h2>
      <p>
        Upon your first visit to the Platform, you shall be presented with a cookie banner by which
        you may either accept all Cookies or proceed with Strictly Necessary Cookies only. You may
        change your choice at any time by clearing your browser’s site data for TicketFlow Kenya,
        whereupon the banner shall be displayed again on your next visit. Most browsers also permit
        you to block or delete Cookies directly by way of their settings; provided, however, that the
        blocking of Strictly Necessary Cookies or storage shall prevent you from remaining logged in
        or completing a purchase.
      </p>

      <h2>7. Third-Party Cookies</h2>
      <p>
        Certain functionality is provided by third parties, who may set their own Cookies whilst
        their component is active on the page, for example:
      </p>
      <ul>
        <li>our payment provider, Safaricom M-Pesa Daraja, during checkout; and</li>
        <li>
          the camera and QR-scanning libraries used on the Organizer’s gate-scanning page, which run
          entirely within your browser and transmit no images whatsoever, save that decoded Ticket
          codes are sent to our check-in service.
        </li>
      </ul>

      <h2>8. Retention of Cookie Data</h2>
      <p>
        Strictly Necessary Cookies ordinarily expire at the end of your Session or upon your logging
        out. Functional and analytics Cookies, where enabled, persist for such limited period as is
        defined by their purpose, whereafter they expire automatically.
      </p>

      <h2>9. Amendments to this Policy</h2>
      <p>
        We may amend this Cookie Policy as the technologies which we use evolve. Your continued use
        of the Platform following any amendment shall constitute your acceptance of the revised
        Policy.
      </p>

      <h2>10. Contact</h2>
      <p>
        Any enquiry concerning this Cookie Policy may be addressed to <strong>privacy@ticketflow.co.ke</strong>.
      </p>
    </LegalLayout>
  );
}
