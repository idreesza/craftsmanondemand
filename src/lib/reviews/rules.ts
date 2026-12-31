// Review and chat rules with no dependencies beyond Node, so they can be tested on their own.
import { createHmac, timingSafeEqual } from "node:crypto";

// How much a rating counts, as a percentage. It is worked out from the chat each
// time it is shown, so an early rating counts for more as the chat goes on.
/** "Chatted over 3 times": this many messages from each side. */
export const MESSAGES_FOR_HALF = 4;
export const WEIGHT = { little: 10, chat: 50, job: 100 } as const;

export function progress(messages: { fromWorker: boolean }[]) {
  const worker = messages.filter((m) => m.fromWorker).length;
  return { customer: messages.length - worker, worker, need: MESSAGES_FOR_HALF };
}

export function weigh(chat: { messages: { fromWorker: boolean }[]; customerDoneAt: Date | null; workerDoneAt: Date | null }): number {
  const { customer, worker } = progress(chat.messages);
  if (chat.customerDoneAt && chat.workerDoneAt && customer && worker) return WEIGHT.job;
  return customer >= MESSAGES_FOR_HALF && worker >= MESSAGES_FOR_HALF ? WEIGHT.chat : WEIGHT.little;
}

/** "Maria Gonzalez" shows as "Maria G." */
export function publicName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "Customer";
  if (parts.length === 1) return parts[0];
  return `${parts[0]} ${Array.from(parts[parts.length - 1])[0].toUpperCase()}.`;
}

/** Messages and comments can't carry links, email addresses or phone numbers. */
export function hasContactOrLink(text: string): boolean {
  return (
    /https?:|www\./i.test(text) ||
    /[a-z0-9-]\.(com|net|org|io|co|us|biz|info|me|app|shop|xyz)\b/i.test(text) ||
    /\S@\S+\.\S/.test(text) ||
    /(?:\d[\s().-]{0,2}){10,}/.test(text) || // a full number
    /\b\d{3}[\s.-]\d{4}\b/.test(text) // a local one
  );
}

/** The score, with each rating counting by its weight. One decimal. */
export function average(list: { rating: number; weight: number }[]): number {
  const total = list.reduce((a, r) => a + r.weight, 0);
  if (!total) return 0;
  return Math.round((list.reduce((a, r) => a + r.rating * r.weight, 0) / total) * 10) / 10;
}

// Signed links: nothing is stored for the link itself. "chat-customer" and
// "chat-worker" name one chat and one side of it, "worker" a worker's list of
// chats, "remove" a reported review. `bind` ties a link to the worker's email.
export type LinkKind = "chat-customer" | "chat-worker" | "worker" | "remove" | "group-remove";

const mac = (secret: string, kind: LinkKind, id: string, expires: number, bind: string) =>
  createHmac("sha256", `crafty-reviews:${secret}`).update(`${kind}\n${id}\n${expires}\n${bind}`).digest("base64url");

export function signLink(secret: string, kind: LinkKind, id: string, days: number, bind = "", now = Date.now()): string {
  const expires = now + days * 24 * 60 * 60 * 1000;
  return `${id}.${expires}.${mac(secret, kind, id, expires, bind)}`;
}

export function linkId(token: string): string | null {
  const [id, expires, signature, extra] = token.split(".");
  return id && signature && extra === undefined && /^\d+$/.test(expires ?? "") ? id : null;
}

export function checkLink(secret: string, kind: LinkKind, token: string, bind = "", now = Date.now()): boolean {
  const id = linkId(token);
  if (!id) return false;
  const [, expires, signature] = token.split(".");
  if (Number(expires) < now) return false;
  const expected = Buffer.from(mac(secret, kind, id, Number(expires), bind));
  const given = Buffer.from(signature);
  return expected.length === given.length && timingSafeEqual(expected, given);
}
