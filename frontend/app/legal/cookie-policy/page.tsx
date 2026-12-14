import LegalLayout, { LegalSummary } from '@/components/LegalLayout';

export const metadata = { title: 'Cookie Policy | TicketFlow Kenya' };

export default function CookiePolicyPage() {
  return (
    <LegalLayout title="Cookie Policy" effectiveDate="13 January 2027" lastUpdated="14 December 2026">
      <LegalSummary>
        <p>
          <strong>In summary.</strong> TicketFlow Kenya stores a small amount of information in your
          browser so that you stay signed in, your cart and favourites are kept, and checkout and
          password reset work. We do not use advertising cookies, and at present we use no
          analytics cookies either. Should we add analytics in future, they will run only if you
          choose “Accept all”. The full Policy, including a list of everything we store, follows;
          where this summary and the full text differ, the full text prevails.
        </p>
      </LegalSummary>

      <p>
        This Cookie Policy (hereinafter the “<strong>Policy</strong>”) constitutes the formal
        statement which explains what cookies and similar technologies are, which of them TicketFlow
        Kenya uses and for what purpose, how long they last, the lawful basis upon which they are
        used, and the means by which you may control them. This Policy forms an integral part of our{' '}
        <a href="/legal/privacy-policy">Privacy Policy</a>, which explains more generally how we
        handle personal data in accordance with the Data Protection Act, 2019.
      </p>

      <h2>1. Definitions</h2>
      <ul>
        <li>
          <strong>“Cookie”</strong> means a small text file which a website places on your device in
          order to store information about your visit.
        </li>
        <li>
          <strong>“Similar Technologies”</strong> means browser storage mechanisms, such as{' '}
          <code>localStorage</code> and <code>sessionStorage</code>, and scripts which serve a
          purpose comparable to that of Cookies. In this Policy, references to Cookies include
          Similar Technologies unless the context otherwise requires.
        </li>
        <li>
          <strong>“localStorage”</strong> means browser storage which persists on your device until
          it is deleted, whether by the Platform or by you.
        </li>
        <li>
          <strong>“sessionStorage”</strong> means browser storage which is deleted automatically
          when you close the browser tab.
        </li>
        <li>
          <strong>“Strictly Necessary Cookies”</strong> means those Cookies which are required for
          the Platform to function, or to provide a feature which you have expressly requested, and
          which accordingly do not require your consent.
        </li>
        <li>
          <strong>“Optional Cookies”</strong> means any other Cookies, such as analytics Cookies,
          which are used only with your consent.
        </li>
        <li>
          <strong>“First-party”</strong> means stored by TicketFlow Kenya itself, and{' '}
          <strong>“third-party”</strong> means stored by another organisation whose service is used
          on the Platform.
        </li>
        <li>
          <strong>“Session”</strong> means the period during which you are signed in to, and
          actively using, the Platform.
        </li>
      </ul>

      <h2>2. The Nature of Cookies and Similar Technologies</h2>
      <p>
        Cookies and Similar Technologies enable a website to recognise your device and to remember
        information about your visit, for instance whether you are signed in or what is in your cart.
        The Platform relies principally upon <code>localStorage</code> and{' '}
        <code>sessionStorage</code> rather than traditional Cookies. Information held in this way
        stays on your device; it is read by the Platform’s code in your browser and is sent to our
        servers only where a feature needs it, for example your sign-in token, which accompanies
        your requests so that we know who you are.
      </p>

      <h2>3. Lawful Basis for the Use of Cookies</h2>
      <p>
        We rely upon our <strong>legitimate interest</strong> in operating a secure and functional
        Platform, and upon the <strong>performance of our contract</strong> with you, in respect of
        Strictly Necessary Cookies, which do not require consent under the Data Protection Laws. We
        rely upon <strong>your consent</strong> for any Optional Cookies, such consent being obtained
        by means of the cookie banner described in Section 7. You may withdraw your consent at any
        time.
      </p>

      <h2>4. What We Store on your Device</h2>
      <p>
        The table below lists every item which the Platform currently stores in your browser. All of
        them are first-party.
      </p>
      <div className="legal-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Purpose</th>
              <th>Category</th>
              <th>Storage and duration</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>tfk_token</code></td>
              <td>Your sign-in token, which keeps you signed in and proves who you are when you use your Account</td>
              <td>Strictly necessary</td>
              <td>localStorage, until you sign out; it stops working when it expires or when you change your password</td>
            </tr>
            <tr>
              <td><code>tfk_user</code></td>
              <td>Your Account profile, such as your name, email address and role, so that the Platform can show the right menus without reloading them</td>
              <td>Strictly necessary</td>
              <td>localStorage, until you sign out</td>
            </tr>
            <tr>
              <td><code>tfk_cookie_consent</code></td>
              <td>Your choice on the cookie banner, so that we do not ask you again on every page</td>
              <td>Strictly necessary</td>
              <td>localStorage, until you clear your browser data</td>
            </tr>
            <tr>
              <td><code>tfk_cart</code></td>
              <td>The Tickets you have added to your cart</td>
              <td>Strictly necessary (feature you requested)</td>
              <td>localStorage, until you empty your cart or clear your browser data</td>
            </tr>
            <tr>
              <td><code>tfk_favorites</code></td>
              <td>The Events you have saved as favourites</td>
              <td>Strictly necessary (feature you requested)</td>
              <td>localStorage, until you remove them or clear your browser data</td>
            </tr>
            <tr>
              <td><code>tfk_bg_color</code></td>
              <td>The background colour you chose in your appearance settings</td>
              <td>Strictly necessary (feature you requested)</td>
              <td>localStorage, until you change it or clear your browser data</td>
            </tr>
            <tr>
              <td>Checkout payment number</td>
              <td>The M-Pesa number you confirmed at checkout, carried to the payment screen so that the prompt goes to the right telephone</td>
              <td>Strictly necessary</td>
              <td>sessionStorage, deleted when you close the tab</td>
            </tr>
            <tr>
              <td><code>tfk_pwreset_request</code>, <code>tfk_pwreset_auth</code></td>
              <td>Your progress through the password reset steps</td>
              <td>Strictly necessary</td>
              <td>sessionStorage, deleted when you close the tab or the reset expires</td>
            </tr>
            <tr>
              <td><code>tfk_support_chat</code></td>
              <td>A reference to your support conversation and the access key which keeps it private to you</td>
              <td>Strictly necessary (feature you requested)</td>
              <td>sessionStorage, deleted when you close the tab</td>
            </tr>
            <tr>
              <td><code>tf_intro_seen</code></td>
              <td>Records that the opening animation has been shown, so that it is not repeated on every page</td>
              <td>Strictly necessary</td>
              <td>sessionStorage, deleted when you close the tab</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        None of these items is used to track you across other websites or to build an advertising
        profile of you. Whereas your sign-in token is personal to you, you should not use the
        Platform on a shared device without signing out afterwards.
      </p>

      <h2>5. Analytics and Advertising</h2>
      <h3>5.1 Analytics</h3>
      <p>
        At the date of this Policy, the Platform uses <strong>no analytics Cookies</strong> or
        third-party analytics scripts. Our servers keep ordinary technical logs, such as IP addresses
        and the pages requested, for security and troubleshooting, as described in our{' '}
        <a href="/legal/privacy-policy">Privacy Policy</a>. Should we introduce analytics in future,
        we shall first update this Policy to name the provider, the information collected and the
        duration, and analytics shall run only for visitors who have chosen “Accept all”.
      </p>
      <h3>5.2 Advertising</h3>
      <p>
        We do <strong>not</strong> use advertising Cookies, tracking pixels or cross-site tracking,
        nor do we sell or share to advertisers any information collected by means of Cookies.
      </p>

      <h2>6. Third-Party Technologies</h2>
      <p>Certain functionality is provided by third parties, as follows:</p>
      <ul>
        <li>
          <strong>M-Pesa</strong>: payment prompts are sent by Safaricom directly to your telephone,
          and our servers communicate with Safaricom directly. No Safaricom script runs, and no
          Safaricom Cookie is set, in your browser during checkout.
        </li>
        <li>
          <strong>Identity verification</strong>: when an Organizer Representative completes the
          identity check, a script from our verification partner, Persona, is loaded on that page
          only. Persona may set its own Cookies or use Similar Technologies for the purpose of the
          check and to prevent fraud, in accordance with its own privacy notice. Customers never
          encounter this script.
        </li>
        <li>
          <strong>Gate scanner</strong>: the camera and QR-scanning code used on the Organizer’s
          gate-scanning page runs entirely within the browser and transmits no images whatsoever,
          save that decoded Ticket Codes are sent to our Check-in service.
        </li>
        <li>
          <strong>Fonts and images</strong>: the fonts, logos and posters used on the Platform are
          served from our own servers, so that no third-party font or image service learns of your
          visit.
        </li>
      </ul>

      <h2>7. Management of your Cookie Preferences</h2>
      <p>
        Upon your first visit to the Platform, you shall be presented with a cookie banner by which
        you may choose either “<strong>Accept all</strong>” or “<strong>Necessary only</strong>”.
        Choosing “Necessary only” does not prevent you from buying Tickets or using any feature of
        the Platform. At present, as explained in Section 5, “Accept all” enables no additional
        Cookies, but it would enable any analytics which we introduce in future in accordance with
        this Policy.
      </p>
      <p>You may change your choice, or remove what we store, at any time:</p>
      <ol>
        <li>
          by clearing your browser’s site data for TicketFlow Kenya, whereupon the banner shall be
          displayed again on your next visit;
        </li>
        <li>
          by signing out, which removes your sign-in token and cached profile from the browser; or
        </li>
        <li>
          by using your browser’s settings or private browsing mode to block or delete storage.
        </li>
      </ol>
      <p>
        Provided, however, that blocking Strictly Necessary storage shall prevent you from remaining
        signed in, keeping a cart or completing a purchase. Guidance on managing site data is
        available in the help pages of each browser.
      </p>

      <h2>8. Retention of Cookie Data</h2>
      <p>
        The duration of each item is shown in Section 4. Items held in sessionStorage are deleted
        when you close the tab. Items held in localStorage remain until you sign out, remove them
        through the Platform or clear your browser data. Your sign-in token ceases to be accepted by
        our servers when it expires or when your password is changed, even if it remains in your
        browser.
      </p>

      <h2>9. Do Not Track</h2>
      <p>
        Because we do not track you across other websites, the Platform behaves in the same way
        whether or not your browser sends a “Do Not Track” signal.
      </p>

      <h2>10. Amendments to this Policy</h2>
      <p>
        We may amend this Cookie Policy as the technologies which we use evolve, and we shall update
        the table in Section 4 before any new item is stored. Where we introduce Optional Cookies, we
        shall ask for your consent before they are used. Your continued use of the Platform following
        any other amendment shall constitute your acceptance of the revised Policy.
      </p>

      <h2>11. Contact</h2>
      <p>
        Any enquiry concerning this Cookie Policy may be addressed to{' '}
        <strong>privacy@ticketflow.co.ke</strong>.
      </p>
    </LegalLayout>
  );
}
