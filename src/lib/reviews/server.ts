import { createHmac } from "node:crypto";
import type { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendEmail, escapeHtml } from "@/lib/email";
import { site } from "@/lib/site";
import { publicName } from "./rules";

/** Same secret as the verify-email link: its own setting, else the database string. */
export function secret(): string | null {
  return process.env.EMAIL_VERIFY_SECRET || process.env.DATABASE_URL || null;
}

const HOUR = 60 * 60 * 1000;
export const DAY = 24 * HOUR;

/** True while `key` has had fewer than `max` tries inside the window; counts this one. */
export async function allow(key: string, max: number, windowMs: number): Promise<boolean> {
  const since = new Date(Date.now() - windowMs);
  const used = await prisma.reviewThrottle.count({ where: { key, createdAt: { gte: since } } });
  if (used >= max) return false;
  await prisma.reviewThrottle.create({ data: { key } });
  if (Math.random() < 0.02) {
    await prisma.reviewThrottle.deleteMany({ where: { createdAt: { lt: new Date(Date.now() - 2 * DAY) } } });
  }
  return true;
}

/** A visitor's address, stored only as a keyed hash. */
export function visitor(req: NextRequest): string {
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  return createHmac("sha256", `crafty-visitor:${secret() ?? ""}`).update(ip).digest("base64url").slice(0, 22);
}

export async function readJson(req: NextRequest): Promise<Record<string, unknown> | null> {
  // Only the site's own pages post here, and they always send JSON.
  if (!(req.headers.get("content-type") || "").includes("application/json")) return null;
  try {
    const body = await req.json();
    return body && typeof body === "object" ? (body as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

const button = (url: string, label: string) =>
  `<p><a href="${escapeHtml(url)}" style="display:inline-block;background:#1f4d3a;color:#ffffff;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:bold">${escapeHtml(label)}</a></p>`;

async function send(to: string, subject: string, lines: (string | { url: string; label: string })[]) {
  const html = lines.map((l) => (typeof l === "string" ? `<p>${escapeHtml(l)}</p>` : button(l.url, l.label))).join("\n");
  const text = lines.map((l) => (typeof l === "string" ? l : `${l.label}: ${l.url}`)).join("\n\n");
  return sendEmail({ to, subject, html, text });
}

// The customer's emails say nothing a stranger typed, so the form can't be used to mail text to people.
export function sendConfirmReview(to: string, workerName: string, token: string) {
  const who = publicName(workerName);
  return send(to, `Publish your review of ${who} on Crafty`, [
    `Someone, hopefully you, wrote a review of ${who} on Crafty with this email address.`,
    "It does not show on the site until you open this page, read it over and publish it.",
    { url: `${site.domain}/review/confirm?t=${encodeURIComponent(token)}`, label: "Read and publish my review" },
    "If this wasn't you, ignore this email and nothing will be published.",
    "Crafty by CraftsmanOnDemand",
  ]);
}

export function sendAlreadyReviewed(to: string, workerName: string) {
  const who = publicName(workerName);
  return send(to, `You already reviewed ${who} on Crafty`, [
    `There is already a review of ${who} from this email address, so we didn't add another one.`,
    `To change or remove it, write to ${site.supportEmail}.`,
    "Crafty by CraftsmanOnDemand",
  ]);
}

export function sendNewReview(
  to: string,
  r: { customerName: string; rating: number; comment: string },
  profileUrl: string,
  rateUrl: string,
) {
  const who = publicName(r.customerName);
  return send(to, `${who} reviewed your work on Crafty`, [
    `${who} gave you ${r.rating} out of 5:`,
    r.comment,
    { url: profileUrl, label: "See it on your page" },
    `Now it's your turn: how was ${who} as a customer? Your answer is private and never shows on the site.`,
    { url: rateUrl, label: "Rate this customer" },
    "Crafty by CraftsmanOnDemand",
  ]);
}

export function sendRateLink(to: string, rateUrl: string) {
  return send(to, "Your private link to rate a customer on Crafty", [
    "Use this link after a job to rate the customer. What you write is private and never shows on the site.",
    { url: rateUrl, label: "Rate a customer" },
    "The link is just for you and works for 30 days. If you didn't ask for it, ignore this email.",
    "Crafty by CraftsmanOnDemand",
  ]);
}

export function sendReport(r: { customerName: string; rating: number; comment: string }, profileUrl: string, removeUrl: string) {
  const to = process.env.REVIEW_REPORT_EMAIL || process.env.LEAD_NOTIFICATION_EMAIL || site.supportEmail;
  return send(to, "A review on Crafty was reported", [
    `A visitor reported this review by ${publicName(r.customerName)} (${r.rating} out of 5):`,
    r.comment,
    { url: profileUrl, label: "See the worker's page" },
    { url: removeUrl, label: "Remove this review" },
    "If the review is fair, do nothing and it stays.",
  ]);
}
