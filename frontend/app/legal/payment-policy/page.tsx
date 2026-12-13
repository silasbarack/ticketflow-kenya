import LegalLayout from '@/components/LegalLayout';

export const metadata = { title: 'Payment Policy | TicketFlow Kenya' };

export default function PaymentPolicyPage() {
  return (
    <LegalLayout title="Payment Policy" effectiveDate="13 January 2027" lastUpdated="13 December 2026">
      <p>
        This Payment Policy (hereinafter the “<strong>Policy</strong>”) constitutes the formal
        statement which governs the processing of payments on the TicketFlow Kenya platform
        (hereinafter the “<strong>Platform</strong>”), including payments made by M-Pesa, the
        calculation of the Platform Service Fee, and the consequences which follow where a payment
        succeeds, fails or is disputed. This Policy forms an integral part of our{' '}
        <a href="/legal/terms-and-conditions">Terms and Conditions</a> and shall be read together
        therewith.
      </p>

      <h2>1. Definitions</h2>
      <ul>
        <li>
          <strong>“Order”</strong> means a request by a Customer to purchase one or more Tickets,
          together with its associated payment record.
        </li>
        <li>
          <strong>“Payment”</strong> means the monetary transaction associated with an Order, which
          is initiated by means of a supported payment method.
        </li>
        <li>
          <strong>“M-Pesa STK Push”</strong> (also known as “Lipa na M-Pesa Online”) means the mobile
          money checkout mechanism of Safaricom, which is accessed through the Daraja application
          programming interface.
        </li>
        <li>
          <strong>“Daraja”</strong> means the official application programming interface platform of
          Safaricom, by which M-Pesa payments are initiated and confirmed.
        </li>
        <li>
          <strong>“Platform Service Fee”</strong> (which is also referred to as the “<strong>Platform
          Commission</strong>”) means the fee which TicketFlow Kenya charges on each successfully
          paid Ticket, calculated as a percentage of the ticket price and payable by the Customer
          in addition thereto.
        </li>
        <li>
          <strong>“Organizer Earning”</strong> means the full ticket price set by the Organizer,
          which is credited to the Organizer’s account, the Platform Service Fee being borne by the
          Customer.
        </li>
        <li>
          <strong>“Callback”</strong> means the secure message which a payment provider sends to our
          servers in order to communicate the outcome of a Payment.
        </li>
        <li>
          <strong>“Status Enquiry”</strong> means a request which our servers make directly to
          Safaricom in order to ascertain the outcome of a Payment.
        </li>
      </ul>

      <h2>2. Supported Payment Methods</h2>
      <p>
        At present, TicketFlow Kenya accepts payment by <strong>M-Pesa STK Push</strong> (Lipa na
        M-Pesa Online), being Safaricom’s mobile money checkout. Inasmuch as our payment
        architecture is deliberately modular, additional methods, such as card payments,
        Flutterwave or Paystack, may be introduced in future without any fundamental change to the
        manner in which Orders and Tickets operate.
      </p>

      <h2>3. The M-Pesa Payment Process</h2>
      <ol>
        <li>
          You select Tickets and create an Order. The Order is thereupon held as{' '}
          <strong>Pending</strong>, and the selected Tickets are reserved so that they may not be
          sold to any other Customer whilst the payment is being completed.
        </li>
        <li>You enter the M-Pesa telephone number with which you wish to pay, and confirm it.</li>
        <li>We send an STK Push request to Daraja, whereupon a payment prompt appears on the said telephone number.</li>
        <li>
          You authorise the payment by entering your M-Pesa PIN on your own device. We shall at no
          time see, transmit or store your PIN.
        </li>
        <li>
          Safaricom informs us whether the Payment succeeded or failed, either by means of a
          Callback or in response to a Status Enquiry.
        </li>
        <li>
          <strong>A Payment may be marked as successful only upon such confirmation from
          Safaricom.</strong> Accordingly, neither your Ticket nor your Order shall be marked “Paid”
          on the basis of anything which your browser reports, whereby both Customers and Organizers
          are protected against manipulated or spoofed payment confirmations.
        </li>
        <li>
          Upon a successful Payment, your QR-code Ticket or Tickets shall be generated forthwith and
          made available under “My Tickets”.
        </li>
      </ol>

      <h2>4. Payment Statuses</h2>
      <ul>
        <li><strong>Pending</strong>: the Payment has been initiated and confirmation is awaited.</li>
        <li><strong>Success</strong>: Safaricom has confirmed the Payment, and the Tickets have been issued.</li>
        <li>
          <strong>Failed</strong>: the Payment was not completed, for example by reason of
          insufficient funds or an incorrect PIN, whereupon any reserved Tickets are released back
          into inventory.
        </li>
        <li><strong>Cancelled</strong>: the Payment attempt was cancelled prior to its completion.</li>
        <li>
          <strong>Expired</strong>: the payment prompt was not answered in time. Inasmuch as no
          money has left your account, you may simply request a fresh prompt.
        </li>
      </ul>

      <h2>5. Order Statuses</h2>
      <ul>
        <li><strong>Pending</strong>: the Order has been created and a successful Payment is awaited.</li>
        <li><strong>Paid</strong>: the Payment has been confirmed and the Tickets have been issued.</li>
        <li><strong>Failed</strong>: the Payment did not succeed, and accordingly the Order did not result in a sale.</li>
        <li><strong>Cancelled</strong>: the Order was cancelled prior to, or in lieu of, Payment.</li>
      </ul>

      <h2>6. Platform Service Fee</h2>
      <p>
        TicketFlow Kenya charges a Platform Service Fee on each Order which, unless otherwise
        notified, amounts to <strong>nine per cent (9%) of the ticket price</strong>. The fee is
        added to the ticket price and paid by the Customer at checkout, whereas the full ticket
        price, being the Organizer Earning, is recorded against the Organizer’s account. The fee is
        chargeable only upon completed and successful sales; accordingly, <strong>no fee</strong> is
        charged in respect of pending, failed, expired or cancelled Orders. Any future change to the
        default rate shall be communicated to Organizers in advance and shall apply only to sales
        made after such change takes effect.
      </p>

      <h2>7. Currency and Pricing</h2>
      <p>
        Save as otherwise stated, all prices on the Platform are listed and charged in{' '}
        <strong>Kenyan Shillings (KES)</strong>. Organizers shall be solely responsible for setting
        accurate ticket prices, including any applicable taxes for which they are required to
        account under Kenyan law.
      </p>

      <h2>8. Unsuccessful and Pending Payments</h2>
      <p>
        In the event that an M-Pesa prompt expires, is cancelled or fails, the Order shall be marked{' '}
        <strong>Failed</strong> and any reserved ticket stock shall be released automatically so
        that other Customers may purchase it, whereupon you may attempt the purchase afresh.
        Notwithstanding the foregoing, should Safaricom subsequently confirm that the Payment was in
        fact successful, TicketFlow Kenya shall honour that confirmation and issue your Tickets. If
        M-Pesa has debited your account but your Order continues to show as Pending or Failed after
        a reasonable time, you should contact us forthwith at{' '}
        <strong>payments@ticketflow.co.ke</strong>, quoting your M-Pesa transaction message, so that
        we may investigate the matter.
      </p>

      <h2>9. Refunds</h2>
      <p>
        Eligibility for a refund depends upon the circumstances of the Order concerned, as more
        particularly set out in our <a href="/legal/ticket-purchase-policy">Ticket Purchase
        Policy</a>. In summary:
      </p>
      <ul>
        <li>
          where an Event is cancelled by its Organizer and is not rescheduled, the affected Ticket
          holders shall be entitled to a refund;
        </li>
        <li>
          we do not process card or M-Pesa chargebacks directly; approved refunds shall be issued to
          the original payment method, for example the M-Pesa number used, insofar as is
          technically possible; and
        </li>
        <li>
          refunds are <strong>not available</strong> merely because a Customer has changed his or
          her mind, save where Kenyan consumer protection law requires otherwise.
        </li>
      </ul>

      <h2>10. Disputes and Chargebacks</h2>
      <p>
        Should you believe that you have been charged in error, you are requested first to contact
        us at <strong>payments@ticketflow.co.ke</strong>, quoting your Order number and M-Pesa
        transaction code, so that we may investigate the matter by reference to our payment and
        audit records. We endeavour to resolve Payment disputes within{' '}
        <strong>fourteen (14) business days</strong> of receipt of a complete report.
      </p>

      <h2>11. Payouts to Organizers</h2>
      <p>
        Organizer Earnings accrue to the Organizer’s account as sales are confirmed. Payout
        schedules, methods and any minimum payout thresholds shall be communicated separately to
        Organizers and may be revised as the Platform develops. Further detail is set out in our{' '}
        <a href="/legal/event-organizer-policy">Event Organizer Policy</a>.
      </p>

      <h2>12. Prevention of Fraud and Compliance</h2>
      <p>
        We reserve the right to delay, withhold or decline any Payment, Order or payout where we
        reasonably suspect fraud, money laundering, or a breach of the Policies or of applicable
        law, including any obligation arising under Kenyan anti-money-laundering legislation. Where
        practicable, we shall notify the affected User of the action taken and of the reason
        therefor.
      </p>

      <h2>13. Security</h2>
      <p>
        We do not store M-Pesa PINs, card numbers or card CVV codes. Payment outcomes are accepted
        only from Safaricom, whether by means of an authenticated Callback or in response to a
        Status Enquiry. Sensitive payment events are recorded in an internal audit log for the
        purposes of fraud detection and dispute resolution.
      </p>

      <h2>14. Limitation of Liability</h2>
      <p>
        To the maximum extent permitted by Kenyan law, TicketFlow Kenya shall not be liable for any
        delay or failure in the processing of a Payment which is caused by a third-party payment
        provider, including Safaricom Daraja, by network outages, or by any other event beyond our
        reasonable control.
      </p>

      <h2>15. Amendments to this Policy</h2>
      <p>
        We may amend this Payment Policy as new payment methods are introduced or as regulatory
        requirements change. Notwithstanding any such amendment, the version of this Policy in force
        at the time of a transaction shall apply to that transaction.
      </p>

      <h2>16. Contact</h2>
      <p>
        Any enquiry concerning a Payment should be addressed to <strong>payments@ticketflow.co.ke</strong>.
      </p>
    </LegalLayout>
  );
}
