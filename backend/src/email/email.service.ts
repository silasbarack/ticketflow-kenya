import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import * as fs from 'fs';
import * as path from 'path';

export interface TicketEmailPayload {
  to: string;
  buyerName: string;
  eventName: string;
  ticketType: string;
  ticketCode: string;
  venue: string;
  eventDateTime: string;
  pdfBuffer: Buffer;
}

export interface PasswordResetCodeEmailPayload {
  to: string;
  firstName: string;
  code: string;
  expiresInMinutes: number;
}

export interface NotificationEmailPayload {
  to: string;
  subject: string;
  heading: string;
  /** Plain text paragraphs; HTML-escaped before rendering. */
  paragraphs: string[];
  cta?: { label: string; url: string };
}

export interface PolicyUpdateEmailPayload {
  to: string;
  firstName: string;
  /** Date the revised policies take effect, written out, e.g. "13 January 2027". */
  effectiveDate: string;
  /** Date of the notice itself, written out. */
  noticeDate: string;
  /** Public site origin the policy links point at, without a trailing slash. */
  siteUrl: string;
}

export const POLICY_LINKS: ReadonlyArray<{ label: string; path: string }> = [
  { label: 'Terms and Conditions', path: '/legal/terms-and-conditions' },
  { label: 'Privacy Policy', path: '/legal/privacy-policy' },
  { label: 'Payment Policy', path: '/legal/payment-policy' },
  { label: 'Ticket Purchase Policy', path: '/legal/ticket-purchase-policy' },
  { label: 'Event Organizer Policy', path: '/legal/event-organizer-policy' },
  { label: 'Cookie Policy', path: '/legal/cookie-policy' },
];

const POLICY_CHANGES = [
  'The Policies have been restated in formal language; save as set out below, your principal rights and obligations thereunder remain unchanged.',
  'The service fee of nine per cent (9%) is payable by the buyer in addition to the ticket price, whereas the Event Organizer receives the full ticket price.',
  'An M-Pesa prompt that is not answered is recorded as “Expired”, which is distinct from a payment that has failed (for example, by reason of an incorrect PIN or insufficient funds).',
  'Safaricom’s confirmation of a payment may be received either by callback or by way of a status enquiry.',
  'Notwithstanding that a prompt has expired, a payment which Safaricom subsequently confirms shall be honoured and the corresponding tickets issued.',
];

export interface OutgoingAttachment {
  filename: string;
  content: Buffer;
  contentType: string;
  /** Set for images referenced from the HTML as `cid:<contentId>`. */
  contentId?: string;
}

export interface OutgoingEmail {
  to: string;
  subject: string;
  html: string;
  text?: string;
  attachments: OutgoingAttachment[];
}

const RESEND_API_URL = 'https://api.resend.com/emails';
const RESEND_TIMEOUT_MS = 20_000;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function loadLogoPng(): Buffer | null {
  try {
    return fs.readFileSync(path.join(__dirname, '..', '..', 'assets', 'logo.png'));
  } catch {
    return null;
  }
}

function emailFrame(logoSrc: string, title: string, intro: string, body: string) {
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only"></head>
<!-- Black page and card. The black backgrounds also carry a gradient
     image so Gmail's dark mode leaves them alone, like the bands below. -->
<body bgcolor="#000000" style="margin:0;background-color:#000000;background-image:linear-gradient(#000000,#000000);font-family:'Noto Sans',Arial,sans-serif;color:#f2f3f5">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#000000" style="padding:28px 14px;background-color:#000000;background-image:linear-gradient(#000000,#000000)">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#000000" style="max-width:620px;background-color:#000000;background-image:linear-gradient(#000000,#000000);border:1px solid #26282d;border-radius:18px;overflow:hidden">
        <tr>
          <!-- White logo band across the full card width. Gmail's dark mode
               recolours plain background colours but leaves background images
               alone, so the gradient keeps it white (as with the red band). -->
          <td bgcolor="#ffffff" style="padding:22px 24px;background-color:#ffffff;background-image:linear-gradient(#ffffff,#ffffff)">
            <img src="${logoSrc}" width="190" alt="TicketFlow Kenya" style="display:block;width:190px;height:auto;max-width:100%;border:0">
          </td>
        </tr>
        <tr>
          <td style="padding:26px 24px 24px;background:#e6002d;background-image:linear-gradient(135deg,#ff2a52 0%,#e6002d 55%,#b00022 100%)">
            <div style="font-size:11px;font-weight:700;letter-spacing:2px;color:#ffd3dc;text-transform:uppercase">Good Events &middot; Brighter People</div>
            <h1 style="margin:8px 0 8px;font-size:28px;line-height:1.15;color:#ffffff">${title}</h1>
            <p style="margin:0;font-size:14px;line-height:1.7;color:#ffe9ee">${intro}</p>
          </td>
        </tr>
        <tr>
          <td bgcolor="#000000" style="padding:26px 24px 30px;background-color:#000000;background-image:linear-gradient(#000000,#000000);color:#f2f3f5">
            ${body}
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:28px;border-top:1px solid #26282d">
              <tr><td style="padding-top:18px;font-size:12px;line-height:1.7;color:#a3a7ae">
                Events make a <strong style="color:#ff2a52">brighter Kenya</strong>.<br>
                <strong style="color:#ffffff">TicketFlow Kenya</strong> &middot;
                <a href="mailto:support@ticketflow.co.ke" style="color:#ff2a52;text-decoration:none">support@ticketflow.co.ke</a>
              </td></tr>
            </table>
          </td>
        </tr>
      </table>
      <p style="margin:14px 0 0;font-size:11px;color:#8b8f96">&copy; TicketFlow Kenya &middot; Nairobi, Kenya</p>
    </td></tr>
  </table>
</body>
</html>`;
}

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  private transporter: nodemailer.Transporter | null = null;
  private readonly resendApiKey: string | null;
  private readonly logoPng = loadLogoPng();

  constructor(private configService: ConfigService) {
    // Resend sends over HTTPS, so it works where outbound SMTP ports are
    // blocked (Render's free tier). It takes precedence; SMTP remains for
    // local development and other hosts.
    this.resendApiKey = this.configService.get<string>('RESEND_API_KEY')?.trim() || null;

    const host = this.configService.get<string>('SMTP_HOST');
    if (!this.resendApiKey && host) {
      this.transporter = nodemailer.createTransport({
        host,
        port: parseInt(this.configService.get<string>('SMTP_PORT') || '587', 10),
        secure: this.configService.get<string>('SMTP_PORT') === '465',
        auth: {
          user: this.configService.get<string>('SMTP_USER'),
          pass: this.configService.get<string>('SMTP_PASS'),
        },
      });
    }

    this.logger.log(
      this.resendApiKey
        ? 'Email delivery: Resend API'
        : this.transporter
          ? 'Email delivery: SMTP'
          : 'Email delivery: not configured (set RESEND_API_KEY or SMTP_HOST)',
    );
  }

  /** True when either Resend or SMTP is set up. */
  isConfigured() {
    return Boolean(this.resendApiKey || this.transporter);
  }

  private fromAddress() {
    return (
      this.configService.get<string>('EMAIL_FROM')
      || this.configService.get<string>('SMTP_FROM')
      || 'TicketFlow Kenya <tickets@ticketflow.co.ke>'
    );
  }

  private getLogoSrc() {
    if (this.logoPng) return 'cid:ticketflow-logo';
    return this.configService.get<string>('EMAIL_LOGO_URL')
      || 'https://ticketflow-frontend-w47s.onrender.com/brand/ticketflow-logo-horizontal.png';
  }

  private logoAttachment(): OutgoingAttachment[] {
    if (!this.logoPng) return [];
    return [{
      filename: 'ticketflow-logo.png',
      content: this.logoPng,
      contentType: 'image/png',
      contentId: 'ticketflow-logo',
    }];
  }

  /** Sends through Resend or SMTP. Throws on failure; callers log it. */
  private async deliver(message: OutgoingEmail): Promise<void> {
    if (this.resendApiKey) {
      await this.deliverViaResend(message);
      return;
    }
    if (!this.transporter) throw new Error('Email delivery is not configured');
    await this.transporter.sendMail({
      from: this.fromAddress(),
      to: message.to,
      subject: message.subject,
      html: message.html,
      text: message.text,
      attachments: message.attachments.map((attachment) => ({
        filename: attachment.filename,
        content: attachment.content,
        contentType: attachment.contentType,
        cid: attachment.contentId,
      })),
    });
  }

  private async deliverViaResend(message: OutgoingEmail): Promise<void> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), RESEND_TIMEOUT_MS);
    try {
      const response = await fetch(RESEND_API_URL, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: this.fromAddress(),
          to: [message.to],
          subject: message.subject,
          html: message.html,
          ...(message.text ? { text: message.text } : {}),
          attachments: message.attachments.map((attachment) => ({
            filename: attachment.filename,
            content: attachment.content.toString('base64'),
            content_type: attachment.contentType,
            ...(attachment.contentId ? { content_id: attachment.contentId } : {}),
          })),
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let detail = response.statusText;
        try {
          const body = (await response.json()) as { message?: string; name?: string };
          detail = [body.name, body.message].filter(Boolean).join(': ') || detail;
        } catch {
          // Non-JSON error body; keep the status text.
        }
        throw new Error(`Resend rejected the email (${response.status}): ${detail}`);
      }
    } catch (error: any) {
      if (error?.name === 'AbortError') throw new Error('Resend did not respond in time');
      throw error;
    } finally {
      clearTimeout(timeout);
    }
  }

  async sendTicketEmail(payload: TicketEmailPayload): Promise<boolean> {
    if (!this.isConfigured()) {
      this.logger.warn('Email not configured — skipping ticket email for ' + payload.to);
      return false;
    }

    const buyer = escapeHtml(payload.buyerName);
    const event = escapeHtml(payload.eventName);
    const ticketType = escapeHtml(payload.ticketType);
    const ticketCode = escapeHtml(payload.ticketCode);
    const venue = escapeHtml(payload.venue);
    const eventDateTime = escapeHtml(payload.eventDateTime);

    const details = `
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #2a2c31;border-radius:12px;overflow:hidden">
        <tr><td colspan="2" style="padding:11px 14px;background:#1a0a0e;color:#ff2a52;font-size:11px;font-weight:800;letter-spacing:1px">YOUR E-TICKET</td></tr>
        <tr><td style="padding:11px 14px;color:#a3a7ae;font-size:12px;width:120px;border-top:1px solid #2a2c31">Event</td><td style="padding:11px 14px;font-size:13px;font-weight:700;color:#ffffff;border-top:1px solid #2a2c31">${event}</td></tr>
        <tr><td style="padding:11px 14px;color:#a3a7ae;font-size:12px;border-top:1px solid #2a2c31">Ticket</td><td style="padding:11px 14px;font-size:13px;font-weight:700;color:#ffffff;border-top:1px solid #2a2c31">${ticketType}</td></tr>
        <tr><td style="padding:11px 14px;color:#a3a7ae;font-size:12px;border-top:1px solid #2a2c31">Code</td><td style="padding:11px 14px;font-size:15px;font-weight:900;color:#ff2a52;border-top:1px solid #2a2c31;font-family:monospace">${ticketCode}</td></tr>
        <tr><td style="padding:11px 14px;color:#a3a7ae;font-size:12px;border-top:1px solid #2a2c31">Venue</td><td style="padding:11px 14px;font-size:13px;font-weight:700;color:#ffffff;border-top:1px solid #2a2c31">${venue}</td></tr>
        <tr><td style="padding:11px 14px;color:#a3a7ae;font-size:12px;border-top:1px solid #2a2c31">Date</td><td style="padding:11px 14px;font-size:13px;font-weight:700;color:#ffffff;border-top:1px solid #2a2c31">${eventDateTime}</td></tr>
      </table>
      <p style="margin:18px 0 0;font-size:13px;line-height:1.7;color:#c4c7cc">Your PDF ticket is attached. Keep the QR code private and present it at the entrance for verification.</p>
    `;

    const html = emailFrame(
      this.getLogoSrc(),
      'Your ticket is ready',
      `Hi ${buyer}, your payment is confirmed and your TicketFlow ticket is ready.`,
      details,
    );

    try {
      await this.deliver({
        to: payload.to,
        subject: 'Your TicketFlow Kenya Ticket is Ready',
        html,
        attachments: [
          ...this.logoAttachment(),
          {
            filename: `ticket-${payload.ticketCode}.pdf`,
            content: payload.pdfBuffer,
            contentType: 'application/pdf',
          },
        ],
      });
      this.logger.log(`Ticket email sent to ${payload.to} for ticket ${payload.ticketCode}`);
      return true;
    } catch (error: any) {
      this.logger.error(`Failed to send ticket email: ${error?.message}`);
      return false;
    }
  }

  async sendPasswordResetCodeEmail(payload: PasswordResetCodeEmailPayload): Promise<boolean> {
    if (!this.isConfigured()) {
      this.logger.warn('Email not configured — password reset code email not sent');
      return false;
    }

    const firstName = escapeHtml(payload.firstName || 'there');
    const code = escapeHtml(payload.code);

    const body = `
      <div style="padding:22px;border:1px solid #3a1a22;border-radius:14px;background:#1a0a0e;text-align:center">
        <div style="font-size:10px;font-weight:800;letter-spacing:2px;color:#a3a7ae;text-transform:uppercase">Verification code</div>
        <div style="margin-top:10px;font-size:38px;font-weight:900;letter-spacing:10px;color:#ff2a52;font-family:monospace">${code}</div>
      </div>
      <p style="margin:18px 0 0;font-size:13px;line-height:1.7;color:#c4c7cc">This code expires in <strong>${payload.expiresInMinutes} minutes</strong> and can only be used once. Never share it with anyone.</p>
    `;

    const html = emailFrame(
      this.getLogoSrc(),
      'Reset your password',
      `Hi ${firstName}, we received a request to reset your TicketFlow Kenya password.`,
      body,
    );

    const text = [
      `Hi ${payload.firstName || 'there'},`,
      '',
      `Your TicketFlow Kenya verification code is ${payload.code}.`,
      `It expires in ${payload.expiresInMinutes} minutes.`,
      '',
      'If you did not request this, ignore this email.',
      'TicketFlow Kenya · support@ticketflow.co.ke',
    ].join('\n');

    try {
      await this.deliver({
        to: payload.to,
        subject: 'TicketFlow Kenya Password Reset Code',
        text,
        html,
        attachments: this.logoAttachment(),
      });
      this.logger.log('Password reset code email sent');
      return true;
    } catch (error: any) {
      this.logger.error(`Failed to send password reset code email: ${error?.message}`);
      return false;
    }
  }

  /**
   * Builds the advance notice of revised policies. Kept separate from sending
   * so the exact message can be previewed before a bulk run.
   */
  buildPolicyUpdateEmail(payload: PolicyUpdateEmailPayload): OutgoingEmail {
    const firstName = payload.firstName?.trim() || 'Customer';
    const effective = escapeHtml(payload.effectiveDate);
    const noticeDate = escapeHtml(payload.noticeDate);
    const site = payload.siteUrl.replace(/\/+$/, '');
    const para = (html: string) => `<p style="margin:0 0 14px;font-size:14px;line-height:1.7;color:#c4c7cc">${html}</p>`;

    const changes = POLICY_CHANGES
      .map((c) => `<tr><td valign="top" style="padding:7px 10px 7px 0;color:#ff2a52;font-size:14px;font-weight:900">&bull;</td><td style="padding:7px 0;font-size:13px;line-height:1.65;color:#e4e6ea">${escapeHtml(c)}</td></tr>`)
      .join('');
    const links = POLICY_LINKS
      .map((p) => `<tr><td style="padding:9px 14px;border-top:1px solid #2a2c31"><a href="${escapeHtml(site + p.path)}" style="color:#ffffff;font-size:13px;font-weight:700;text-decoration:none">${escapeHtml(p.label)} <span style="color:#ff2a52">&rarr;</span></a></td></tr>`)
      .join('');

    const body = `
      ${para(`We write to inform you that we have revised our Terms and Conditions, Privacy Policy, Payment Policy, Ticket Purchase Policy, Event Organizer Policy and Cookie Policy (hereinafter, the &ldquo;Policies&rdquo;).`)}
      <div style="margin:4px 0 18px;padding:18px;border:1px solid #3a1a22;border-radius:14px;background:#1a0a0e;text-align:center">
        <div style="font-size:10px;font-weight:800;letter-spacing:2px;color:#a3a7ae;text-transform:uppercase">The revised Policies take effect on</div>
        <div style="margin-top:8px;font-size:26px;font-weight:900;color:#ffffff">${effective}</div>
        <div style="margin-top:4px;font-size:12px;color:#a3a7ae">one month from the date of this notice (${noticeDate})</div>
      </div>
      <div style="margin:0 0 6px;font-size:11px;font-weight:800;letter-spacing:1.5px;color:#ff2a52;text-transform:uppercase">Principal changes</div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 18px">${changes}</table>
      ${para(`Until ${effective}, the Policies currently in force shall continue to govern your use of TicketFlow Kenya. Notwithstanding the foregoing, you may review the revised Policies at any time by way of the links below.`)}
      ${para(`Should you continue to use TicketFlow Kenya on or after ${effective}, you shall be deemed to have accepted the revised Policies. In the event that you do not agree therewith, you may, prior to that date, request the closure of your account by writing to <a href="mailto:support@ticketflow.co.ke" style="color:#ff2a52;text-decoration:none">support@ticketflow.co.ke</a>. Any ticket already purchased shall remain valid, without prejudice to the terms on which it was sold.`)}
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 18px;border:1px solid #2a2c31;border-radius:12px;overflow:hidden">
        <tr><td style="padding:11px 14px;background:#1a0a0e;color:#ff2a52;font-size:11px;font-weight:800;letter-spacing:1px">READ THE REVISED POLICIES</td></tr>
        ${links}
      </table>
      <p style="margin:0;font-size:12px;line-height:1.7;color:#8b8f96">This is a service notice concerning your TicketFlow Kenya account. It is sent to every registered user and is not a marketing message; accordingly, it is sent irrespective of your marketing preferences.</p>
    `;

    const html = emailFrame(
      this.getLogoSrc(),
      'Our policies are changing',
      `Dear ${escapeHtml(firstName)}, please take note of the following revisions to the terms on which TicketFlow Kenya is provided to you.`,
      body,
    );

    const text = [
      `Dear ${firstName},`,
      '',
      'We write to inform you that we have revised our Terms and Conditions, Privacy Policy, Payment Policy, Ticket Purchase Policy, Event Organizer Policy and Cookie Policy (hereinafter, the "Policies").',
      '',
      `The revised Policies take effect on ${payload.effectiveDate}, one month from the date of this notice (${payload.noticeDate}).`,
      '',
      'Principal changes:',
      ...POLICY_CHANGES.map((c) => `- ${c}`),
      '',
      `Until ${payload.effectiveDate}, the Policies currently in force shall continue to govern your use of TicketFlow Kenya. Notwithstanding the foregoing, you may review the revised Policies at any time:`,
      ...POLICY_LINKS.map((p) => `${p.label}: ${site}${p.path}`),
      '',
      `Should you continue to use TicketFlow Kenya on or after ${payload.effectiveDate}, you shall be deemed to have accepted the revised Policies. In the event that you do not agree therewith, you may, prior to that date, request the closure of your account by writing to support@ticketflow.co.ke.`,
      '',
      'This is a service notice concerning your TicketFlow Kenya account, not a marketing message.',
      'TicketFlow Kenya · support@ticketflow.co.ke',
    ].join('\n');

    return {
      to: payload.to,
      subject: `Notice of revised TicketFlow Kenya policies, effective ${payload.effectiveDate}`,
      html,
      text,
      attachments: this.logoAttachment(),
    };
  }

  /** Sends the policy notice. Throws on delivery failure so a bulk run can record it. */
  async sendPolicyUpdateEmail(payload: PolicyUpdateEmailPayload): Promise<boolean> {
    if (!this.isConfigured()) {
      this.logger.warn('Email not configured — policy update notice not sent');
      return false;
    }
    await this.deliver(this.buildPolicyUpdateEmail(payload));
    return true;
  }

  /**
   * Generic transactional notice used by the automation engine (payment
   * failures, event reminders, verification nudges, admin alerts).
   *
   * Unlike the methods above it THROWS when delivery fails, so the job queue
   * can retry with backoff. Returns false only when email is not configured
   * at all — retrying cannot help that.
   */
  async sendNotificationEmail(payload: NotificationEmailPayload): Promise<boolean> {
    if (!this.isConfigured()) {
      this.logger.warn(`Email not configured — "${payload.subject}" not sent`);
      return false;
    }

    const paragraphs = payload.paragraphs
      .map((p) => `<p style="margin:0 0 14px;font-size:14px;line-height:1.7;color:#c4c7cc">${escapeHtml(p)}</p>`)
      .join('');
    const safeCtaUrl = payload.cta && /^https?:\/\//i.test(payload.cta.url) ? payload.cta.url : null;
    const cta = payload.cta && safeCtaUrl
      ? `<p style="margin:20px 0 0"><a href="${escapeHtml(safeCtaUrl)}" style="display:inline-block;padding:12px 22px;border-radius:10px;background:#e6002d;color:#ffffff;font-weight:800;font-size:14px;text-decoration:none">${escapeHtml(payload.cta.label)}</a></p>`
      : '';

    const html = emailFrame(this.getLogoSrc(), escapeHtml(payload.heading), '', paragraphs + cta);
    const text = [
      payload.heading,
      '',
      ...payload.paragraphs,
      ...(payload.cta && safeCtaUrl ? ['', `${payload.cta.label}: ${safeCtaUrl}`] : []),
      '',
      'TicketFlow Kenya · support@ticketflow.co.ke',
    ].join('\n');

    await this.deliver({
      to: payload.to,
      subject: payload.subject,
      html,
      text,
      attachments: this.logoAttachment(),
    });
    return true;
  }
}
