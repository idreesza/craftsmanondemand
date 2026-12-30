// Who is asking, and which group chats they belong to. A worker is known by the
// private link they got at signup, the same one that opens their messages.
import { prisma } from "@/lib/prisma";
import { sendEmail, escapeHtml } from "@/lib/email";
import { site } from "@/lib/site";
import { checkLink, linkId, publicName } from "@/lib/reviews/rules";
import { secret } from "@/lib/reviews/server";
import { roomsFor, type Room } from "./rooms";

/** The password for /groups/watch. Unset or too short, the page stays closed. */
export function ownerKey(): string | null {
  const key = process.env.GROUP_OWNER_KEY || "";
  return key.length >= 16 ? key : null;
}

/** This many different workers reporting a message hides it. */
export const REPORTS_TO_HIDE = 3;

export type Member = { id: string; fullName: string; rooms: Room[]; lockedOut: boolean };

export async function member(token: unknown): Promise<Member | null> {
  const key = secret();
  const id = typeof token === "string" && token.length < 300 ? linkId(token) : null;
  if (!key || !id) return null;
  const worker = await prisma.worker.findUnique({
    where: { id },
    select: { id: true, fullName: true, email: true, zipcode: true, trades: { select: { tradeSlug: true }, orderBy: { createdAt: "asc" } } },
  });
  if (!worker || !checkLink(key, "worker", token as string, worker.email)) return null;
  const lockedOut = Boolean(await prisma.groupBan.findUnique({ where: { workerId: id } }));
  return { id, fullName: worker.fullName, rooms: roomsFor(worker.zipcode, worker.trades.map((t) => t.tradeSlug)), lockedOut };
}

export async function lockedOutIds(): Promise<string[]> {
  return (await prisma.groupBan.findMany({ select: { workerId: true } })).map((b) => b.workerId);
}

// The only email group chats send, and only while /groups/watch has no password:
// the first report on a message, to the site owner.
export function sendGroupReport(m: { name: string; room: string; text: string; why: string }, removeUrl: string) {
  const to = process.env.REVIEW_REPORT_EMAIL || process.env.LEAD_NOTIFICATION_EMAIL || site.supportEmail;
  const intro = `A worker reported this post by ${publicName(m.name)} in ${m.room}. Reason: ${m.why}.`;
  return sendEmail({
    to,
    subject: "A group chat message on Crafty was reported",
    html: `<p>${escapeHtml(intro)}</p><p>${escapeHtml(m.text)}</p><p><a href="${escapeHtml(removeUrl)}">Remove the message or lock this worker out</a></p><p>If the message is fine, do nothing. It is hidden only if ${REPORTS_TO_HIDE} workers report it.</p>`,
    text: `${intro}\n\n${m.text}\n\nRemove the message or lock this worker out: ${removeUrl}\n\nIf the message is fine, do nothing. It is hidden only if ${REPORTS_TO_HIDE} workers report it.`,
  });
}
