import LegalLayout from '@/components/LegalLayout';

export const metadata = { title: 'Ticket Purchase Policy | TicketFlow Kenya' };

export default function TicketPurchasePolicyPage() {
  return (
    <LegalLayout title="Ticket Purchase Policy" effectiveDate="13 January 2027" lastUpdated="13 December 2026">
      <p>
        This Ticket Purchase Policy (hereinafter the “<strong>Policy</strong>”) constitutes the
        formal statement of the manner in which Tickets are purchased on TicketFlow Kenya, of the
        entitlements of a purchaser, and of the consequences which follow where an Event is changed
        or cancelled. This Policy forms an integral part of our{' '}
        <a href="/legal/terms-and-conditions">Terms and Conditions</a>.
      </p>

      <h2>1. Definitions</h2>
      <ul>
        <li>
          <strong>“Ticket”</strong> means a digital right of entry to an Event, which bears a QR code
          and is issued upon the successful payment of an Order.
        </li>
        <li>
          <strong>“Order”</strong> means a request by a Customer to purchase one or more Tickets.
        </li>
        <li>
          <strong>“Event Organizer”</strong> or <strong>“Organizer”</strong> means the person or
          entity responsible for hosting the Event to which a Ticket relates.
        </li>
        <li>
          <strong>“Ticket Code”</strong> means the unique alphanumeric identifier, together with the
          accompanying QR code, which is generated for each Ticket.
        </li>
        <li>
          <strong>“Check-in”</strong> means the act of scanning or manually validating a Ticket at the
          point of entry to an Event.
        </li>
      </ul>

      <h2>2. The Party from whom You Purchase</h2>
      <p>
        Upon purchasing a Ticket, you enter into a contract with the <strong>Event
        Organizer</strong>, who bears responsibility for the Event itself. TicketFlow Kenya acts
        solely as the ticketing and payment platform which issues your Ticket and processes your
        payment; accordingly, it is not a party to the underlying contract for the Event.
      </p>

      <h2>3. Placing an Order</h2>
      <ol>
        <li>You select an Event and choose one or more Ticket Types, together with the quantities thereof.</li>
        <li>
          We verify availability and reserve the selected Tickets so that they may not be sold to
          any other person whilst you complete payment.
        </li>
        <li>
          An Order is created which shows the ticket subtotal, the Platform Service Fee added at
          checkout, and the final total payable by you.
        </li>
        <li>
          You complete payment, ordinarily by M-Pesa STK Push, as more particularly described in our{' '}
          <a href="/legal/payment-policy">Payment Policy</a>.
        </li>
      </ol>
      <p>
        Reserved Tickets are guaranteed to you only once your payment has been confirmed as
        successful. In the event that payment fails, is cancelled or expires, your reservation shall
        be released and the Tickets shall once again become available to other Customers.
      </p>

      <h2>4. Circumstances in which a Purchase cannot be Completed</h2>
      <p>You shall be unable to complete a purchase where, at the time of checkout:</p>
      <ul>
        <li>the Event has been cancelled;</li>
        <li>the Event has already taken place or been marked <strong>Completed</strong>, or its start time has passed; or</li>
        <li>the selected Ticket Type is sold out, that is to say, the quantity requested exceeds the quantity which remains available.</li>
      </ul>

      <h2>5. Your e-Ticket</h2>
      <p>
        Once payment has been confirmed, we shall generate a unique QR-code e-Ticket for each Ticket
        purchased, which shall be available under “My Tickets” and may be viewed or printed from its
        Ticket page. Each e-Ticket contains a unique Ticket Code and QR code. You are required to{' '}
        <strong>keep it confidential</strong> and to refrain from sharing screenshots thereof
        publicly, inasmuch as any person who holds a valid and unused code may be able to use it to
        gain entry.
      </p>

      <h2>6. Entry and Check-in</h2>
      <ul>
        <li>You shall present the QR code on your e-Ticket, or your Ticket Code for manual Check-in, at the entrance to the Event.</li>
        <li>
          <strong>Each Ticket may be used once only.</strong> Upon Check-in, a Ticket is marked
          “Used”, whereupon any further attempt to use it, including by way of a duplicate or a
          screenshot shared with another person, shall be rejected.
        </li>
        <li>The exact time of Check-in is recorded for the Organizer’s records and for the purpose of preventing fraud.</li>
        <li>You may be required, at the Organizer’s discretion, to produce identification which matches the name on the Order.</li>
      </ul>

      <h2>7. Ticket Statuses</h2>
      <ul>
        <li><strong>Active</strong>: the Ticket is valid and has not yet been used.</li>
        <li><strong>Used</strong>: the Ticket has already been Checked-in at the Event gate.</li>
        <li><strong>Cancelled</strong>: the Ticket has been voided, ordinarily by reason of the cancellation of the related Event or Order.</li>
        <li><strong>Refunded</strong>: a refund has been issued in respect of the Ticket, which is accordingly no longer valid for entry.</li>
      </ul>

      <h2>8. Changes of Mind and Transfers</h2>
      <p>
        Save as provided in Section 9 below, or as required by Kenyan consumer protection law,
        Tickets are <strong>non-refundable and non-exchangeable</strong> once payment has succeeded.
        Furthermore, the Platform does <strong>not</strong> at present support the transfer of a
        Ticket to the account of another person. You should therefore treat your Ticket Code and QR
        code as you would treat cash, and share them only with a person whom you intend to permit to
        use that particular Ticket.
      </p>

      <h2>9. Cancelled or Postponed Events</h2>
      <ul>
        <li>
          <strong>In the event that the Organizer cancels the Event</strong> and does not reschedule
          it, you shall be entitled to a refund of the amount which you paid for the Order
          concerned.
        </li>
        <li>
          <strong>In the event that the Event is postponed</strong> to a new confirmed date, your
          existing Ticket or Tickets shall ordinarily remain valid for that new date. Notwithstanding
          the foregoing, should you be unable to attend on the new date, you may request a refund
          within the period communicated in respect of that Event.
        </li>
        <li>
          Refunds approved pursuant to this Section shall be issued to the original payment method,
          for example the M-Pesa number used for the Order, insofar as is technically possible, and
          ordinarily within <strong>fourteen (14) business days</strong> of approval.
        </li>
      </ul>

      <h2>10. Disputed or Failed Entry</h2>
      <p>
        Should you be wrongly refused entry whilst holding a valid and unused Ticket, or should you
        believe that your Ticket was fraudulently used by another person prior to your arrival, you
        are requested to contact us forthwith at <strong>support@ticketflow.co.ke</strong>, quoting
        your Ticket Code and Order number, and also to raise the matter with the Organizer’s staff at
        the venue. We shall investigate by reference to our Check-in audit records, which show
        precisely when, and by whom, each Ticket was scanned.
      </p>

      <h2>11. Accuracy of Attendee Details</h2>
      <p>
        You shall be responsible for providing accurate contact details, including your name, email
        address and telephone number, at the time of registration, inasmuch as such information is
        used to identify you as the Ticket holder and to contact you in connection with your Order.
      </p>

      <h2>12. Limitation of Liability</h2>
      <p>
        TicketFlow Kenya shall not be responsible for the conduct, quality or actual occurrence of
        any Event, which remains the responsibility of the Organizer. Our role is limited to
        ticketing, payment processing and Check-in validation, as more particularly described in our{' '}
        <a href="/legal/terms-and-conditions">Terms and Conditions</a>.
      </p>

      <h2>13. Severability</h2>
      <p>
        In the event that any provision of this Policy is held to be invalid or unenforceable, the
        remaining provisions shall, notwithstanding such finding, continue in full force and effect.
      </p>

      <h2>14. Amendments to this Policy</h2>
      <p>
        We may amend this Policy from time to time. Notwithstanding any such amendment, the version
        of this Policy in force at the time of your Order shall apply to that Order.
      </p>

      <h2>15. Contact</h2>
      <p>
        For assistance with an Order or a Ticket, you may contact <strong>support@ticketflow.co.ke</strong>,
        quoting your Order number or Ticket Code.
      </p>
    </LegalLayout>
  );
}
