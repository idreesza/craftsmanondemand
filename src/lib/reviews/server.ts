import { createHmac } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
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

export const bad = (message: string, status = 422) => NextResponse.json({ error: message }, { status });

/** Previews share the live database, so they save nothing. */
export const previewOnly = () =>
  process.env.VERCEL_ENV === "preview" ? bad("This is the preview, so nothing is saved or sent.", 403) : null;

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

export const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max + 1) : "");

export function rating(value: unknown): number | null {
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 && n <= 5 ? n : null;
}

// The only email reviews send: a visitor reported one, and the owner has to see it.
export function sendReport(r: { customerName: string; rating: number; comment: string }, profileUrl: string, removeUrl: string) {
  const to = process.env.REVIEW_REPORT_EMAIL || process.env.LEAD_NOTIFICATION_EMAIL || site.supportEmail;
  const intro = `A visitor reported this review by ${publicName(r.customerName)} (${r.rating} out of 5):`;
  return sendEmail({
    to,
    subject: "A review on Crafty was reported",
    html: `<p>${escapeHtml(intro)}</p><p>${escapeHtml(r.comment)}</p><p><a href="${escapeHtml(profileUrl)}">See the worker's page</a></p><p><a href="${escapeHtml(removeUrl)}">Remove this review</a></p><p>If the review is fair, do nothing and it stays.</p>`,
    text: `${intro}\n\n${r.comment}\n\nSee the worker's page: ${profileUrl}\n\nRemove this review: ${removeUrl}\n\nIf the review is fair, do nothing and it stays.`,
  });
}
