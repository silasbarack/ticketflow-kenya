import LegalLayout, { LegalSummary, Placeholder } from '@/components/LegalLayout';

export const metadata = { title: 'Payment Policy | TicketFlow Kenya' };

export default function PaymentPolicyPage() {
  return (
    <LegalLayout title="Payment Policy" effectiveDate="13 January 2027" lastUpdated="14 December 2026">
      <LegalSummary>
        <p>
          <strong>In summary.</strong> You pay by M-Pesa. We send a prompt to the number you
          confirm, you enter your PIN on your own phone, and your Tickets are issued only once
          Safaricom confirms the payment. A Platform Service Fee of nine per cent (9%) of the ticket
          price is added and shown before you pay. If a prompt fails or is not answered, nothing is
          charged and your reserved Tickets are released. If you are charged but receive no
          Tickets, or charged twice, write to payments@ticketflow.co.ke and we shall put it right.
          The full Policy follows; where this summary and the full text differ, the full text
          prevails.
        </p>
      </LegalSummary>

      <p>
        This Payment Policy (hereinafter the “<strong>Policy</strong>”) constitutes the formal
        statement which governs the processing of payments on the TicketFlow Kenya platform
        (hereinafter the “<strong>Platform</strong>”), including payments made by M-Pesa, the
        calculation of the Platform Service Fee, the treatment of taxes, the consequences which
        follow where a payment succeeds, fails, expires or is disputed, the processing of refunds,
        and the payment of Organizer Earnings. This Policy forms an integral part of our{' '}
        <a href="/legal/terms-and-conditions">Terms and Conditions</a> and shall be read together
        therewith. TicketFlow Kenya collects payment for Tickets as the agent of the relevant Event
        Organizer.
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
          <strong>“M-Pesa STK Push”</strong> (also known as “Lipa na M-Pesa Online”) means the
          mobile money checkout mechanism of Safaricom, by which a payment prompt is sent to the
          Customer’s telephone and accessed through the Daraja application programming interface.
        </li>
        <li>
          <strong>“Daraja”</strong> means the official application programming interface platform of
          Safaricom, by which M-Pesa payments are initiated and confirmed.
        </li>
        <li>
          <strong>“Ticket Subtotal”</strong> means the sum of the prices, set by the Organizer, of
          the Tickets in an Order.
        </li>
        <li>
          <strong>“Platform Service Fee”</strong> (which is also referred to as the “<strong>Platform
          Commission</strong>”) means the fee which TicketFlow Kenya charges on each successfully
          paid Order, calculated as a percentage of the Ticket Subtotal and payable by the Customer
          in addition thereto.
        </li>
        <li>
          <strong>“Order Total”</strong> means the Ticket Subtotal plus the Platform Service Fee,
          being the amount which the Customer pays.
        </li>
        <li>
          <strong>“Organizer Earning”</strong> means the Ticket Subtotal, which is credited to the
          Organizer’s account, the Platform Service Fee being borne by the Customer.
        </li>
        <li>
          <strong>“Callback”</strong> means the message which Safaricom sends to our servers in order
          to communicate the outcome of a Payment.
        </li>
        <li>
          <strong>“Status Enquiry”</strong> means a request which our servers make directly to
          Safaricom in order to ascertain the outcome of a Payment.
        </li>
        <li>
          <strong>“M-Pesa Receipt Number”</strong> means the transaction code which Safaricom sends
          you by SMS when a payment succeeds.
        </li>
        <li>
          <strong>“Business Day”</strong> means any day other than a Saturday, Sunday or public
          holiday in Kenya.
        </li>
      </ul>

      <h2>2. Supported Payment Methods</h2>
      <p>
        At present, TicketFlow Kenya accepts payment by <strong>M-Pesa STK Push</strong> (Lipa na
        M-Pesa Online), being Safaricom’s mobile money checkout. To pay, you need an active M-Pesa
        account with sufficient funds, or an available Fuliza limit where you choose to use it,
        within your daily and per-transaction M-Pesa limits.
      </p>
      <p>
        We do not at present accept card payments, bank transfers, cash or cheques for Tickets.
        Inasmuch as our payment architecture is deliberately modular, additional methods, such as
        card payments, Flutterwave or Paystack, may be introduced in future; we shall update this
        Policy before any new method is offered. You should never pay for a TicketFlow Kenya Ticket
        by sending money to a personal M-Pesa number, nor in response to a message asking you to do
        so; all genuine payments are started from the Platform’s checkout.
      </p>

      <h2>3. The M-Pesa Payment Process</h2>
      <ol>
        <li>
          You select Tickets and create an Order. The Order is thereupon held as{' '}
          <strong>Pending</strong>, and the selected Tickets are reserved so that they may not be
          sold to any other Customer whilst the payment is being completed.
        </li>
        <li>
          Checkout shows the Ticket Subtotal, the Platform Service Fee and the Order Total. You
          enter the M-Pesa telephone number with which you wish to pay, and confirm it.
        </li>
        <li>
          We send an STK Push request to Daraja, whereupon a payment prompt for the Order Total
          appears on the said telephone. Only one live prompt is sent for each Order at a time, so
          that pressing Pay twice or refreshing the page does not charge you twice.
        </li>
        <li>
          You authorise the payment by entering your M-Pesa PIN on your own device. We shall at no
          time see, transmit or store your PIN, and no member of our team will ever ask for it.
        </li>
        <li>
          Safaricom informs us whether the Payment succeeded or failed, either by means of a
          Callback or in response to a Status Enquiry. The payment screen checks the status
          regularly and shows you the outcome; you may keep it open until it does.
        </li>
        <li>
          <strong>A Payment may be marked as successful only upon such confirmation from
          Safaricom.</strong> Accordingly, neither your Ticket nor your Order shall be marked “Paid”
          on the basis of anything which your browser reports, and the mere fact that a prompt was
          sent does not mean that you have paid. Both Customers and Organizers are thereby protected
          against manipulated or spoofed payment confirmations.
        </li>
        <li>
          Upon a successful Payment, your QR-code Ticket or Tickets shall be generated forthwith,
          made available under “My Tickets” and sent to the email address on your Account.
        </li>
      </ol>
      <p>
        If you close the payment screen before the outcome is shown, our systems continue to check
        with Safaricom in the background, and your Tickets shall still be issued if the payment
        succeeded.
      </p>

      <h2>4. Payment Statuses</h2>
      <ul>
        <li><strong>Pending</strong>: the Payment has been initiated and confirmation from Safaricom is awaited.</li>
        <li><strong>Success</strong>: Safaricom has confirmed the Payment, and the Tickets have been issued.</li>
        <li>
          <strong>Failed</strong>: the Payment was not completed, for example by reason of
          insufficient funds or an incorrect PIN, whereupon any reserved Tickets are released back
          into inventory.
        </li>
        <li><strong>Cancelled</strong>: the payment prompt was declined or the attempt was cancelled prior to its completion.</li>
        <li>
          <strong>Expired</strong>: the payment prompt was not answered in time. Inasmuch as no
          money has left your account, you may simply request a fresh prompt. An expired prompt is
          distinct from a failed payment.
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
        notified, amounts to <strong>nine per cent (9%) of the Ticket Subtotal</strong>. The fee is
        calculated when the Order is created and is rounded to the nearest cent. It is added to the
        Ticket Subtotal and paid by the Customer at checkout, whereas the full Ticket Subtotal,
        being the Organizer Earning, is recorded against the Organizer’s account.
      </p>
      <div className="legal-table">
        <table>
          <thead>
            <tr>
              <th>Example</th>
              <th>Amount (KES)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Ticket Subtotal (for example, two Tickets at KES 1,500 each)</td><td>3,000.00</td></tr>
            <tr><td>Platform Service Fee at 9%</td><td>270.00</td></tr>
            <tr><td>Order Total paid by the Customer</td><td>3,270.00</td></tr>
            <tr><td>Organizer Earning</td><td>3,000.00</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        The fee is chargeable only upon completed and successful sales; accordingly,{' '}
        <strong>no fee</strong> is charged in respect of pending, failed, expired or cancelled
        Orders. Any future change to the default rate shall be communicated to Organizers and shown
        to Customers at checkout in advance, and shall apply only to Orders created after such change
        takes effect. The treatment of the fee on refunds is set out in Section 10.
      </p>

      <h2>7. Currency, Pricing and Taxes</h2>
      <p>
        Save as otherwise stated, all prices on the Platform are listed and charged in{' '}
        <strong>Kenyan Shillings (KES)</strong>. Organizers shall be solely responsible for setting
        accurate ticket prices and for accounting for any tax due on the ticket price, including
        Value Added Tax where the Organizer is registered for it, and any entertainment or other
        levy which applies to their Event.
      </p>
      <p>
        The Platform Service Fee is a charge for TicketFlow Kenya’s own services.{' '}
        <Placeholder>state whether TicketFlow Kenya is registered for VAT and, if so, that the
        Platform Service Fee includes VAT at the applicable rate</Placeholder>. Where Kenyan Law
        requires it, we issue electronic tax invoices and credit notes through the Kenya Revenue
        Authority’s eTIMS system, and we keep tax records as described in our{' '}
        <a href="/legal/privacy-policy">Privacy Policy</a>.
      </p>
      <p>
        Charges which Safaricom applies to your M-Pesa transaction, if any, are governed by
        Safaricom’s own tariff and are not set or received by TicketFlow Kenya.
      </p>

      <h2>8. Unsuccessful, Expired and Pending Payments</h2>
      <ul>
        <li>
          Where an M-Pesa prompt fails, is declined or is cancelled, no money is taken, the Order is
          marked accordingly and any reserved ticket stock is released so that other Customers may
          purchase it. You may try again, provided that Tickets remain available.
        </li>
        <li>
          Where a prompt expires unanswered, you may request a fresh prompt. If the Tickets you
          chose have meanwhile sold out, we shall tell you, and you shall not be charged.
        </li>
        <li>
          Should Safaricom subsequently confirm that a Payment was in fact successful, even after
          the prompt was shown as expired or the Order as failed, TicketFlow Kenya shall honour that
          confirmation and issue your Tickets. If the Tickets have sold out meanwhile, we shall
          refund the Payment in full.
        </li>
        <li>
          If M-Pesa has debited your account but your Order continues to show as Pending or Failed
          after thirty (30) minutes, you should contact us at{' '}
          <strong>payments@ticketflow.co.ke</strong>, quoting your Order number and your M-Pesa
          Receipt Number, so that we may investigate the matter. Please do not pay a second time for
          the same Order while we investigate.
        </li>
      </ul>

      <h2>9. Duplicate Payments and Payments Made in Error</h2>
      <p>
        Our checkout is designed so that only one prompt is live for each Order. Should you
        nevertheless be charged more than once for the same Order, or charged an amount different
        from the Order Total shown, we shall, once Safaricom’s records confirm the duplicate or
        excess payment, refund it in full, including any Platform Service Fee on it, within
        fourteen (14) Business Days. You may also report it to us as described in Section 11.
      </p>

      <h2>10. Refunds</h2>
      <p>
        Eligibility for a refund depends upon the circumstances of the Order concerned, as more
        particularly set out in our <a href="/legal/ticket-purchase-policy">Ticket Purchase
        Policy</a>. The amount refunded is as follows:
      </p>
      <div className="legal-table">
        <table>
          <thead>
            <tr>
              <th>Reason</th>
              <th>Amount refunded</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Event cancelled by the Organizer and not rescheduled</td>
              <td>The full Order Total, including the Platform Service Fee</td>
            </tr>
            <tr>
              <td>Event postponed and you cannot attend the new date</td>
              <td>
                The ticket price in full, together with{' '}
                <Placeholder>state whether the Platform Service Fee is also refunded on a postponement
                refund (in full, in part or not at all)</Placeholder>
              </td>
            </tr>
            <tr>
              <td>Duplicate payment, overcharge or payment made in error</td>
              <td>The duplicate or excess amount in full</td>
            </tr>
            <tr>
              <td>Tickets sold out before a late payment was confirmed</td>
              <td>The full amount paid</td>
            </tr>
            <tr>
              <td>Change of mind</td>
              <td>No refund, save where Kenyan Law requires otherwise or the Organizer agrees</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Refunds are processed on the following terms:</p>
      <ul>
        <li>
          approved refunds shall be issued to the original payment method, ordinarily the M-Pesa
          number used for the Order, within <strong>fourteen (14) Business Days</strong> of approval;
        </li>
        <li>
          should the original M-Pesa number no longer be in use, we may ask you to confirm another
          number registered in your own name, and we may ask reasonable questions to confirm that
          you are the Customer before paying it;
        </li>
        <li>
          once a refund is issued, the related Tickets are marked <strong>Refunded</strong> and
          cease to be valid for entry;
        </li>
        <li>
          refunds are made in Kenyan Shillings and shall not exceed the amount which you actually
          paid; and
        </li>
        <li>refund decisions are made by our team; the support assistant cannot approve a refund.</li>
      </ul>

      <h2>11. Disputes and Payment Reversals</h2>
      <p>
        Should you believe that you have been charged in error, you are requested first to contact
        us at <strong>payments@ticketflow.co.ke</strong>, quoting your Order number, your M-Pesa
        Receipt Number, the date and time of the transaction and the telephone number used, so that
        we may investigate the matter by reference to our payment and audit records and to
        Safaricom’s records. We shall acknowledge your report promptly and
        endeavour to resolve Payment disputes within <strong>fourteen (14) Business Days</strong>{' '}
        of receipt of a complete report, keeping you informed where more time is needed.
      </p>
      <p>
        Should you also ask Safaricom to reverse a payment, please tell us, so that a refund is not
        paid twice. Where a payment is reversed after Tickets have been issued, the related Tickets
        shall be cancelled.
      </p>

      <h2>12. Payouts to Organizers</h2>
      <p>
        Organizer Earnings accrue to the Organizer’s account as sales are confirmed. Payouts are made
        only to an Organizer which has completed verification, to the payout account which was
        verified for it, and in accordance with the following terms:
      </p>
      <ul>
        <li><strong>Payout method</strong>: to the payout account, such as an M-Pesa till or paybill or a bank account, which was verified for the Organizer;</li>
        <li><strong>Payout timing</strong>: <Placeholder>payout schedule, for example the number of Business Days after the Event ends</Placeholder>;</li>
        <li><strong>Minimum payout</strong>: <Placeholder>minimum payout amount, if any</Placeholder>;</li>
        <li>
          <strong>Deductions</strong>: amounts refunded to Customers, payment reversals, and any
          amount which the Organizer owes to TicketFlow Kenya under the Event Organizer Policy may be
          deducted from a payout; and
        </li>
        <li>
          <strong>Reserves</strong>: where an Event is cancelled, postponed or the subject of
          disputes or suspected fraud, we may withhold the related Organizer Earnings until refunds
          and disputes have been resolved.
        </li>
      </ul>
      <p>
        Further detail is set out in our{' '}
        <a href="/legal/event-organizer-policy">Event Organizer Policy</a>.
      </p>

      <h2>13. Prevention of Fraud and Compliance</h2>
      <p>
        We reserve the right to delay, withhold, reverse or decline any Payment, Order, refund or
        payout where we reasonably suspect fraud, money laundering, the financing of terrorism, or a
        breach of the Policies or of applicable law, including any obligation arising under the
        Proceeds of Crime and Anti-Money Laundering Act, 2009 and the National Payment System Act,
        2011. Our systems flag unusual patterns, such as repeated failed payments or double charges,
        for review by a member of our team. Where practicable and lawful, we shall notify the
        affected User of the action taken and of the reason therefor. We may report suspicious
        transactions to the relevant authorities where Kenyan Law requires us to do so.
      </p>

      <h2>14. Security</h2>
      <ul>
        <li>We do not store M-Pesa PINs, card numbers or card security codes.</li>
        <li>Payment outcomes are accepted only from Safaricom, whether by means of an authenticated Callback or in response to a Status Enquiry.</li>
        <li>Successful Callbacks are checked against the amount due and against reuse of a receipt number before they settle an Order.</li>
        <li>Sensitive payment events are recorded in an internal audit log for the purposes of fraud detection and dispute resolution.</li>
      </ul>
      <p>
        We shall never ask you to send money to a personal number, to approve a prompt which you did
        not start, or to share a PIN or one-time code. Should you receive such a request in our name,
        please report it to <strong>payments@ticketflow.co.ke</strong>.
      </p>

      <h2>15. Limitation of Liability</h2>
      <p>
        To the maximum extent permitted by Kenyan Law, TicketFlow Kenya shall not be liable for any
        delay or failure in the processing of a Payment which is caused by Safaricom, by network or
        power outages, by the limits or status of your own M-Pesa account, or by any other event
        beyond our reasonable control. In every such case, we shall nevertheless honour any Payment
        which Safaricom confirms, either by issuing the Tickets or by refunding the Payment as set out
        in this Policy. Nothing in this Policy limits your rights under the Consumer Protection Act,
        2012.
      </p>

      <h2>16. Amendments to this Policy</h2>
      <p>
        We may amend this Payment Policy as new payment methods are introduced, as our fees change or
        as regulatory requirements change. We shall give not less than thirty (30) days’ notice of a
        material amendment. Notwithstanding any such amendment, the version of this Policy in force
        at the time of a transaction shall apply to that transaction.
      </p>

      <h2>17. Contact</h2>
      <p>
        Any enquiry concerning a Payment, refund or payout should be addressed to{' '}
        <strong>payments@ticketflow.co.ke</strong>. Please include your Order number and M-Pesa
        Receipt Number, and never include your M-Pesa PIN.
      </p>
    </LegalLayout>
  );
}
