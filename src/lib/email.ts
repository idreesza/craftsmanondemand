/**
 * Email through Mailjet's Send API v3.1 (https://api.mailjet.com/v3.1/send).
 *
 * Needs these Vercel environment variables:
 *   MAILJET_API_KEY         – Mailjet public API key
 *   MAILJET_API_SECRET      – Mailjet secret key
 *   MAIL_FROM_EMAIL         – a sender verified in Mailjet, e.g. hello@craftsmanondemand.com
 *   LEAD_NOTIFICATION_EMAIL – where internal "new signup / new job" notices go
 *
 * If the keys aren't set yet (local dev, or before Mailjet is connected), every
 * send quietly no-ops and logs instead of failing the request. The signup or job
 * request is already saved to the database either way.
 */

const apiKey = process.env.MAILJET_API_KEY;
const apiSecret = process.env.MAILJET_API_SECRET;
const fromEmail = process.env.MAIL_FROM_EMAIL || "hello@craftsmanondemand.com";
const fromName = "CraftsmanOnDemand";
const notifyEmail = process.env.LEAD_NOTIFICATION_EMAIL;

type SendInput = { to: string; subject: string; html: string; text?: string };

export async function sendEmail({ to, subject, html, text }: SendInput): Promise<boolean> {
  if (!apiKey || !apiSecret) {
    console.log(`[email skipped — no MAILJET_API_KEY/MAILJET_API_SECRET set] ${subject}`);
    return false;
  }

  try {
    const res = await fetch("https://api.mailjet.com/v3.1/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Basic " + btoa(`${apiKey}:${apiSecret}`),
      },
      body: JSON.stringify({
        Messages: [
          {
            From: { Email: fromEmail, Name: fromName },
            To: [{ Email: to }],
            Subject: subject,
            HTMLPart: html,
            ...(text ? { TextPart: text } : {}),
          },
        ],
      }),
    });
    const json = (await res.json().catch(() => null)) as { Messages?: { Status?: string }[] } | null;
    const ok = res.ok && json?.Messages?.[0]?.Status === "success";
    if (!ok) console.error("Mailjet send failed:", res.status, JSON.stringify(json));
    return ok;
  } catch (err) {
    // Never let an email failure break the form submission.
    console.error("Mailjet send error:", err);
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

/** Confirmation to a worker who just signed up. */
export async function sendWorkerWelcome(to: string, fullName: string) {
  const first = firstName(fullName);
  await sendEmail({
    to,
    subject: "Welcome to CraftsmanOnDemand",
    html: `<p>Hi ${escapeHtml(first)},</p>
<p>Thanks for creating your free profile on CraftsmanOnDemand. Your first 6 months are free, and there are no lead fees.</p>
<p>Next, add photos of your work so homeowners can see what you do.</p>
<p>CraftsmanOnDemand</p>`,
    text: `Hi ${first},\n\nThanks for creating your free profile on CraftsmanOnDemand. Your first 6 months are free, and there are no lead fees.\n\nNext, add photos of your work so homeowners can see what you do.\n\nCraftsmanOnDemand`,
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
<p>CraftsmanOnDemand</p>`,
    text: `Hi ${first},\n\nThanks for your request: ${title}.\n\nWe'll share it with pros near you, and they'll contact you directly.\n\nCraftsmanOnDemand`,
  });
}
