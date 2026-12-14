import LegalLayout, { LegalSummary, Placeholder } from '@/components/LegalLayout';

export const metadata = { title: 'Event Organizer Policy | TicketFlow Kenya' };

export default function EventOrganizerPolicyPage() {
  return (
    <LegalLayout title="Event Organizer Policy" effectiveDate="13 January 2027" lastUpdated="14 December 2026">
      <LegalSummary>
        <p>
          <strong>In summary.</strong> To sell Tickets on TicketFlow Kenya you must verify your
          organisation, your representative’s identity and your payout account. Every Event is
          reviewed before it goes live. You keep the full ticket price, and the Customer pays our
          nine per cent (9%) service fee on top. You are the seller of record: you must run the
          Event as advertised, hold the permits it needs, keep Attendees safe, and fund refunds if
          you cancel. Attendee data may be used only for your Event. The full Policy follows; where
          this summary and the full text differ, the full text prevails.
        </p>
      </LegalSummary>

      <p>
        This Event Organizer Policy (hereinafter the “<strong>Policy</strong>”) constitutes the
        formal statement of the obligations which apply to any person or organisation which
        registers on TicketFlow Kenya with an Organizer Account in order to create and publish Events
        and to sell Tickets thereto. This Policy forms an integral part of our{' '}
        <a href="/legal/terms-and-conditions">Terms and Conditions</a>. By applying for Organizer
        verification or submitting an Event for approval, you agree to be bound by this Policy in
        addition to, and without prejudice to, our general Terms, our{' '}
        <a href="/legal/payment-policy">Payment Policy</a> and our{' '}
        <a href="/legal/privacy-policy">Privacy Policy</a>. Where you act for an organisation, you
        confirm that you are authorised to bind it, and references to “you” include that
        organisation.
      </p>

      <h2>1. Definitions</h2>
      <ul>
        <li>
          <strong>“Organizer”</strong> means a User who registers an Organizer Account in order to
          create, manage and publish Events, together with the organisation for which that User acts.
        </li>
        <li>
          <strong>“Representative”</strong> means the natural person who applies for, and acts on
          behalf of, the Organizer Account.
        </li>
        <li>
          <strong>“Verification”</strong> means the review of the Organizer’s business, its
          Representative’s identity and its payout account, which must be completed before Tickets
          may be sold or payouts made.
        </li>
        <li>
          <strong>“Event”</strong> means any gathering, performance, conference, exhibition,
          sporting fixture or other occasion which is listed for ticket sale by an Organizer.
        </li>
        <li>
          <strong>“Ticket Type”</strong> means a category of Ticket for an Event, such as Regular,
          VIP, VVIP, Student or Early Bird, each having its own price and quantity.
        </li>
        <li><strong>“Attendee”</strong> means a person who holds a valid Ticket to an Event.</li>
        <li>
          <strong>“Gate Staff”</strong> means any person whom the Organizer permits to scan or
          validate Tickets using the Organizer Account.
        </li>
        <li>
          <strong>“Check-in”</strong> means the act of scanning or manually validating a Ticket at the
          point of entry to an Event.
        </li>
        <li>
          <strong>“Platform Service Fee”</strong> (which is also referred to as the “<strong>Platform
          Commission</strong>”) means the fee which TicketFlow Kenya charges on each successfully
          paid Ticket, calculated as a percentage of the ticket price and payable by the Customer in
          addition thereto.
        </li>
        <li>
          <strong>“Organizer Earning”</strong> means the full ticket price which the Organizer sets
          for a Ticket, the Platform Service Fee being borne by the Customer.
        </li>
        <li>
          <strong>“Material Change”</strong> bears the meaning given in our{' '}
          <a href="/legal/ticket-purchase-policy">Ticket Purchase Policy</a>.
        </li>
      </ul>

      <h2>2. Registration and Verification</h2>
      <p>
        You may register as an Organizer by selecting the Organizer role at sign-up and providing a
        company or brand name. Before any Ticket to your Events may be sold, and before any payout
        is made, you must complete Verification, which comprises the following:
      </p>
      <ol>
        <li>
          <strong>Business details</strong>: your legal business name, registration number,
          business address, company email address and telephone number.
        </li>
        <li>
          <strong>Business documents</strong>: such of the following as apply to your organisation:
          a certificate of incorporation or business registration, a recent official search, and a
          KRA PIN certificate.
        </li>
        <li>
          <strong>Representative identity</strong>: the full name and role of your Representative,
          an identity check completed through our verification partner, Persona, and, where we
          request them, images of the Representative’s identity document and a selfie.
        </li>
        <li>
          <strong>Authority to act</strong>: where your Representative is not a director or owner,
          a letter from the organisation authorising the Representative to act for it.
        </li>
        <li>
          <strong>Payout account</strong>: the bank account, M-Pesa paybill or M-Pesa till to which
          your Organizer Earnings are to be paid, held in the name of the organisation or of a
          person authorised by it, together with proof of that account.
        </li>
      </ol>
      <p>
        Your Verification progresses through the statuses Not Started, In Progress, Submitted, Under
        Review, Changes Required, Verified and Rejected. Where we require changes, we shall tell you
        what is needed. We may decline or revoke Verification, at our reasonable discretion,
        including where information cannot be confirmed, appears to be false, or belongs to someone
        else. You shall keep your Verification details current and tell us promptly of any change,
        in particular to your payout account, which may require fresh Verification before further
        payouts are made. We shall never ask you for passwords, PINs or one-time codes for any
        account as part of Verification.
      </p>

      <h2>3. Events which may not be Listed</h2>
      <p>You shall not list an Event which:</p>
      <ul>
        <li>does not exist, or which you do not have the right to sell Tickets for;</li>
        <li>is unlawful, or promotes or involves unlawful activity, including illegal gambling or the unlawful sale of alcohol, drugs or weapons;</li>
        <li>promotes hatred, violence or discrimination, or incites ethnic or religious animosity;</li>
        <li>involves adult sexual content, or the sexual exploitation of any person;</li>
        <li>is a fundraising appeal, pyramid scheme, investment scheme or similar arrangement presented as an Event;</li>
        <li>infringes the intellectual property or image rights of any artist, brand or other person, including by advertising performers who have not agreed to appear; or</li>
        <li>is sold elsewhere, where the listing exists only to direct Customers to another seller.</li>
      </ul>
      <p>
        All Tickets for an Event listed on TicketFlow Kenya are sold through the Platform. You shall
        not use your listing to direct Customers to pay you or any other person outside the
        Platform.
      </p>

      <h2>4. The Event Lifecycle</h2>
      <p>Every Event which you create progresses through the following defined statuses:</p>
      <ul>
        <li><strong>Draft</strong>: visible to you alone, fully editable, and not yet submitted.</li>
        <li><strong>Pending Approval</strong>: submitted for review by a TicketFlow Kenya Administrator.</li>
        <li><strong>Published</strong>: approved and visible to Customers, whereupon Tickets may be sold, provided that you are Verified.</li>
        <li><strong>Rejected</strong>: not approved, a reason having been provided, whereupon you may edit and resubmit the Event.</li>
        <li><strong>Cancelled</strong>: withdrawn by you or suspended by an Administrator, whereafter no further sales may be made.</li>
        <li><strong>Completed</strong>: the date of the Event has passed.</li>
      </ul>
      <p>
        Where the core details of a <strong>Published</strong> Event are edited, the Event shall
        revert to <strong>Pending Approval</strong> so that such changes may be reviewed before they
        are made public again. Tickets already sold remain valid during that review.
      </p>

      <h2>5. Approval Review</h2>
      <p>
        We review submitted Events having regard to, among other matters, the accuracy of the
        information provided, prohibited or unlawful content, misleading pricing or descriptions,
        safety concerns, impersonation, and whether the Event appears to be genuine. We may ask you
        for supporting information, such as proof of venue booking or of an artist’s agreement to
        perform. Approval is granted at our reasonable discretion and shall <strong>not</strong> be
        construed as a guarantee or endorsement of the Event. Whereas we endeavour to review
        submissions promptly, we do not guarantee any particular turnaround time, and you should
        submit Events well ahead of the date on which you intend sales to start.
      </p>

      <h2>6. Accuracy of your Listing</h2>
      <p>You shall be responsible for ensuring that your Event listing is accurate, complete and not misleading, including in respect of:</p>
      <ul>
        <li>the correct date, start time, end time, venue and address;</li>
        <li>an accurate description of that which Attendees will receive, including the line-up and the inclusions of each Ticket Type;</li>
        <li>honest Ticket Type names, prices and quantities, without false claims of scarcity or of discounts;</li>
        <li>any age restriction, dress code, prohibited items or other condition of entry;</li>
        <li>accessibility information, where available; and</li>
        <li>a poster image which you own or which you have the legal right to use, and which does not include another person’s logo or likeness without permission.</li>
      </ul>
      <p>
        Should any of these details change after publication, you shall update the listing promptly
        and, where the change is a Material Change, tell us so that Ticket holders can be notified.
      </p>

      <h2>7. Ticket Types and Pricing</h2>
      <p>
        You may create multiple Ticket Types for each Event (for example, Regular, VIP, VVIP,
        Student and Early Bird), each having its own price and quantity, and you may open and close
        sales of each Ticket Type. Prices are set in Kenyan Shillings. Once any sale of a Ticket Type
        has been completed, its quantity may not be reduced below the number already sold, nor may
        it be deleted, in order that Customers who have already purchased that Ticket Type are
        protected. You may at any time prior to the Event add new Ticket Types or increase the
        quantities available, provided that the total does not exceed the safe capacity of the
        venue.
      </p>

      <h2>8. Your Responsibilities as Seller of Record</h2>
      <p>Save as otherwise agreed in writing, you, the Organizer, shall be solely responsible for:</p>
      <ul>
        <li>
          holding the Event as advertised or, failing that, promptly notifying TicketFlow Kenya of
          any change, postponement or cancellation;
        </li>
        <li>
          complying with all applicable Kenyan laws, licences and permits required for the hosting
          of your Event, including venue and county permits, liquor licences, noise permits,
          notifications to the National Police Service where the law requires them, and copyright
          and performance licences for music and other works performed or played;
        </li>
        <li>
          the safety, security, crowd management, first aid and overall experience of Attendees at
          your Event, and keeping the number of people admitted within the venue’s safe capacity;
        </li>
        <li>obtaining such insurance as is appropriate for your Event, which we strongly recommend;</li>
        <li>honouring the Ticket Types and inclusions which you advertised;</li>
        <li>accounting for any tax due on your ticket sales, including VAT where you are registered for it, and issuing any tax documents which the law requires of you;</li>
        <li>making reasonable adjustments for Attendees with disabilities, where the law requires; and</li>
        <li>responding to Attendee enquiries concerning your Event in a timely manner.</li>
      </ul>

      <h2>9. Platform Service Fee and Earnings</h2>
      <p>
        TicketFlow Kenya charges a Platform Service Fee which, unless otherwise notified, amounts to{' '}
        <strong>nine per cent (9%) of the ticket price</strong> on each successfully paid Ticket;
        such fee is added at checkout and paid by the Customer. Your Organizer Earning in respect of
        each Ticket is accordingly the full ticket price which you set. For example, on a Ticket
        priced at KES 1,000 the Customer pays KES 1,090 and your Organizer Earning is KES 1,000. The
        applicable rate, together with any future change thereto, shall be displayed in your
        Organizer dashboard before it applies to new sales, and a change shall not affect Tickets
        already sold. The fee is not charged on failed, expired or cancelled Orders.
      </p>

      <h2>10. Payouts</h2>
      <p>
        Organizer Earnings are paid to your verified payout account in accordance with Section 12 of
        our <a href="/legal/payment-policy">Payment Policy</a>, currently{' '}
        <Placeholder>payout schedule, for example the number of Business Days after the Event
        ends</Placeholder>. We may deduct from a payout, or ask you to repay, any amount refunded to
        Customers for your Event, any payment reversal, and any other amount you owe to us under this
        Policy. We may withhold payouts for an Event which has been cancelled, postponed or reported
        to us as fraudulent, or which is the subject of a significant number of complaints, until the
        matter has been resolved. Payouts are made only to a Verified Organizer and only to the
        verified payout account.
      </p>

      <h2>11. Cancellation, Postponement and Material Changes</h2>
      <ul>
        <li>
          Should you need to cancel your Event, you shall do so as soon as possible by means of the
          “Cancel Event” action in your Organizer dashboard, whereupon further sales shall cease, and
          you shall tell us the reason.
        </li>
        <li>
          Where Tickets have already been sold for a cancelled Event, the affected Customers shall be
          entitled to a refund as described in our{' '}
          <a href="/legal/ticket-purchase-policy">Ticket Purchase Policy</a>. You are responsible for
          funding the refund of the ticket price. Where Organizer Earnings for the Event have already
          been paid out to you, you shall repay them to TicketFlow Kenya on request, within seven (7)
          days, so that Customers can be refunded.
        </li>
        <li>
          In the event that your Event is postponed to a new confirmed date, existing Tickets shall
          remain valid for that date, and Customers who cannot attend may request a refund within the
          period which we communicate. You shall tell us the new date as soon as it is confirmed.
        </li>
        <li>
          You shall tell us promptly of any other Material Change, so that we can notify Ticket
          holders and offer refunds where the Ticket Purchase Policy provides for them.
        </li>
        <li>
          You shall not tell Ticket holders that refunds are unavailable where this Policy or Kenyan
          Law provides for them, nor offer refunds to them outside the Platform without telling us.
        </li>
      </ul>

      <h2>12. Check-in and Ticket Scanning</h2>
      <p>
        You, and any Gate Staff whom you authorise under your Organizer Account, may scan or
        manually validate Tickets at the gate by means of the Platform’s scanner tools. The scanner
        uses your device’s camera in the browser and sends only the decoded Ticket Code to our
        Check-in service. Each Ticket may be Checked-in once only; the Platform automatically rejects
        any second attempt at Check-in, rejects QR codes whose signature does not match, and records
        the Account which performed each Check-in for audit purposes. You shall be responsible for
        the conduct of your Gate Staff, shall share scanning access only with people you trust, and
        shall not admit holders of rejected Tickets without contacting us. You should plan for poor
        network coverage at your venue, for example by having a fallback for manual Ticket Code
        validation.
      </p>

      <h2>13. Attendee Data</h2>
      <p>
        You may view and export the Attendee list (comprising name, email address, telephone number,
        Ticket Type and Check-in status) for Events which you created, for the purposes of managing
        entry, ensuring safety and providing customer service. In relation to that data you act as an
        independent data controller, and you shall:
      </p>
      <ul>
        <li>use it solely for purposes relating to the Event concerned;</li>
        <li>not sell, rent or share it with any third party, save your own service providers acting on your instructions for the Event;</li>
        <li>not use it for marketing unrelated to the Event unless the Attendee has given you consent to do so, and honour any request to stop;</li>
        <li>keep it secure and delete it once it is no longer needed for the Event, its accounts and any legal claims; and</li>
        <li>handle it in accordance with the Data Protection Act, 2019, including by telling us promptly of any loss or unauthorised disclosure of it.</li>
      </ul>

      <h2>14. Marketing and AI Assistants</h2>
      <p>
        You may promote your Event and link to its Event page. Should you use the Platform’s AI
        event or marketing assistants, you remain responsible for checking and approving any text
        before you publish or send it, and for ensuring that it is accurate and lawful. The
        assistants do not send messages on your behalf. You shall send marketing messages only to
        people who have agreed to receive them from you.
      </p>

      <h2>15. Content Licence</h2>
      <p>
        You grant TicketFlow Kenya the licence to use your event descriptions, poster images and
        other Content which is set out in Section 11 of our{' '}
        <a href="/legal/terms-and-conditions">Terms and Conditions</a>, including the right to show
        your Event in listings, search results, emails and promotions of the Platform.
      </p>

      <h2>16. Suspension of Events or Accounts</h2>
      <p>
        We may suspend a Published Event, pause its sales, withhold related payouts or suspend your
        Organizer Account where we reasonably suspect fraud, a safety issue, a breach of this Policy
        or a failure to comply with the law, or where a competent authority so requires. Where
        possible and lawful, we shall explain the reason therefor and afford you a reasonable
        opportunity to respond before any suspension becomes permanent. Where an Event is suspended
        and does not proceed, it shall be treated as cancelled for the purposes of refunds.
      </p>

      <h2>17. Indemnity</h2>
      <p>
        You shall indemnify, defend and hold harmless TicketFlow Kenya, its directors, employees and
        agents from and against any and all claims, losses, liabilities, fines, penalties and
        damages, including reasonable legal fees, howsoever arising from your Event, including any
        injury, loss or damage suffered at it, from your conduct or that of your Gate Staff, from
        your Content, from any refund which you fail to fund, or from your breach of this Policy or
        of applicable law.
      </p>

      <h2>18. Limitation of Liability</h2>
      <p>
        To the maximum extent permitted by Kenyan Law, TicketFlow Kenya shall not be liable to you
        for any loss of ticket sales, profit, revenue or goodwill arising from the unavailability of
        the Platform, the rejection or suspension of an Event, or any delay in a payout which results
        from Verification, from a dispute or from a third-party payment provider. Our total liability
        to you in connection with an Event shall not exceed the Platform Service Fee earned from that
        Event, save that this limit shall not apply to Organizer Earnings which are due to you and
        unpaid.
      </p>

      <h2>19. Relationship of the Parties</h2>
      <p>
        TicketFlow Kenya acts as your agent for the limited purposes of selling Tickets, collecting
        payment and validating Tickets. Nothing else in this Policy shall be construed as creating a
        partnership, joint venture, employment or general agency relationship between you and
        TicketFlow Kenya. You shall at all times act as an independent Organizer and shall not hold
        yourself out as acting for TicketFlow Kenya.
      </p>

      <h2>20. Ending your Organizer Account</h2>
      <p>
        You may close your Organizer Account by writing to{' '}
        <strong>organizers@ticketflow.co.ke</strong>, provided that you have no Published Event which
        has not yet taken place, or that you have first cancelled such Events. Your obligations in
        respect of Events already held or cancelled, including refunds, repayments and the protection
        of Attendee data, shall survive closure.
      </p>

      <h2>21. Amendments to this Policy</h2>
      <p>
        We may amend this Policy from time to time, and we shall give you not less than thirty (30)
        days’ notice of a material amendment by email and in your Organizer dashboard. An amendment
        shall not affect Tickets already sold. Your continued use of your Organizer Account following
        the effective date of any amendment shall constitute your acceptance of the revised Policy.
      </p>

      <h2>22. Contact</h2>
      <p>
        For Organizer support, including matters of Verification, payouts, approval and event
        changes, you may contact <strong>organizers@ticketflow.co.ke</strong>. For payment queries,
        write to <strong>payments@ticketflow.co.ke</strong>.
      </p>
    </LegalLayout>
  );
}
