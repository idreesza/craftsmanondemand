import { Resend } from "resend";

/**
 * Email through Resend (https://resend.com), using the account that already
 * sends Titanium Garage Door's booking emails.
 *
 * Needs these Vercel environment variables on the craftsmanondemand project:
 *   RESEND_API_KEY          – an API key from that Resend account
 *   MAIL_FROM_EMAIL         – a sender on craftsmanondemand.com, once that domain is verified in Resend
 *                             (defaults to hello@craftsmanondemand.com)
 *   LEAD_NOTIFICATION_EMAIL – where internal "new signup / new job" notices go
 *
 * If the key isn't set yet (local dev, or before Resend is connected), every
 * send quietly no-ops and logs instead of failing the request. The signup or job
 * request is already saved to the database either way.
 */

const apiKey = process.env.RESEND_API_KEY;
const fromEmail = process.env.MAIL_FROM_EMAIL || "hello@craftsmanondemand.com";
const fromName = "Crafty by CraftsmanOnDemand";
const notifyEmail = process.env.LEAD_NOTIFICATION_EMAIL;

const resend = apiKey ? new Resend(apiKey) : null;

type SendInput = { to: string; subject: string; html: string; text?: string };

export async function sendEmail({ to, subject, html, text }: SendInput): Promise<boolean> {
  if (!resend) {
    console.log(`[email skipped — no RESEND_API_KEY set] ${subject}`);
    return false;
  }

  try {
    const { error } = await resend.emails.send({
      from: `${fromName} <${fromEmail}>`,
      to,
      subject,
      html,
      ...(text ? { text } : {}),
    });
    if (error) {
      console.error("Resend send failed:", error);
      return false;
    }
    return true;
  } catch (err) {
    // Never let an email failure break the form submission.
    console.error("Resend send error:", err);
    return false;
  }
}

/** Internal notice to the team when a new lead or worker signup comes in. */
export async function notifyNewLead(subject: string, html: string) {
  if (!notifyEmail) {
    console.log(`[notice skipped — no LEAD_NOTIFICATION_EMAIL set] ${subject}`);
    return;
  }
  await sendEmail({ to: notifyEmail, subject, html });
}

export function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

const firstName = (fullName: string) => fullName.trim().split(/\s+/)[0] || fullName;

/** Confirmation to a worker who just signed up, with the link that verifies their email. */
export async function sendWorkerWelcome(to: string, fullName: string, verifyUrl: string | null, pageUrl?: string, chatsUrl?: string) {
  const first = firstName(fullName);
  const pageHtml = pageUrl
    ? `<p>Your page, where customers can message you: <a href="${escapeHtml(pageUrl)}">${escapeHtml(pageUrl)}</a><br>You can review each other; a review counts most once you both mark the job done.</p>`
    : "";
  const chatsHtml = chatsUrl
    ? `<p><a href="${escapeHtml(chatsUrl)}">Your messages</a> (a private link, just for you: keep this email)</p>`
    : "";
  const pageText =
    (pageUrl ? `Your page, where customers can message you (you can review each other; a review counts most once you both mark the job done):\n${pageUrl}\n\n` : "") +
    (chatsUrl ? `Your messages (a private link, just for you: keep this email):\n${chatsUrl}\n\n` : "");
  const verifyHtml = verifyUrl
    ? `<p>Verifying your email is optional. When Crafty lists workers, those with a verified email will rank higher.</p>
<p><a href="${escapeHtml(verifyUrl)}" style="display:inline-block;background:#1f4d3a;color:#ffffff;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:bold">Verify my email</a></p>
<p>If the button doesn't work, open this link:<br>${escapeHtml(verifyUrl)}</p>`
    : "";
  const verifyText = verifyUrl ? `Verifying your email is optional. When Crafty lists workers, those with a verified email will rank higher. To verify, open this link:\n${verifyUrl}\n\n` : "";
  await sendEmail({
    to,
    subject: verifyUrl ? "Welcome to Crafty: verify your email" : "Welcome to Crafty",
    html: `<p>Hi ${escapeHtml(first)},</p>
<p>Thanks for creating your free profile on Crafty. Your first 6 months are free, and there are no lead fees.</p>
${verifyHtml}
${pageHtml}
${chatsHtml}
<p>Crafty by CraftsmanOnDemand</p>`,
    text: `Hi ${first},\n\nThanks for creating your free profile on Crafty. Your first 6 months are free, and there are no lead fees.\n\n${verifyText}${pageText}Crafty by CraftsmanOnDemand`,
  });
}

/** Confirmation to a homeowner who just sent a job request. */
export async function sendRequestReceived(to: string, fullName: string, title: string) {
  const first = firstName(fullName);
  await sendEmail({
    to,
    subject: "We got your job request",
    html: `<p>Hi ${escapeHtml(first)},</p>
<p>Thanks for your request: <strong>${escapeHtml(title)}</strong>.</p>
<p>We'll share it with pros near you, and they'll contact you directly.</p>
<p>Crafty by CraftsmanOnDemand</p>`,
    text: `Hi ${first},\n\nThanks for your request: ${title}.\n\nWe'll share it with pros near you, and they'll contact you directly.\n\nCrafty by CraftsmanOnDemand`,
  });
}
