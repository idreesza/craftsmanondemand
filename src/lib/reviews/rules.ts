// Review rules with no dependencies beyond Node, so they can be tested on their own.
import { createHmac, timingSafeEqual } from "node:crypto";

/** One person, one key: drops "+tag" and, for Gmail, dots, so aliases can't add extra reviews. */
export function emailKey(email: string): string {
  const [local = "", domain = ""] = email.trim().toLowerCase().split("@");
  let name = local.split("+")[0];
  const host = domain === "googlemail.com" ? "gmail.com" : domain;
  if (host === "gmail.com") name = name.replace(/\./g, "");
  return `${name}@${host}`;
}

/** "Maria Gonzalez" shows as "Maria G." */
export function publicName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "Customer";
  if (parts.length === 1) return parts[0];
  return `${parts[0]} ${Array.from(parts[parts.length - 1])[0].toUpperCase()}.`;
}

/** Comments can't carry links, email addresses or phone numbers. */
export function hasContactOrLink(text: string): boolean {
  return (
    /https?:|www\./i.test(text) ||
    /[a-z0-9-]\.(com|net|org|io|co|us|biz|info|me|app|shop|xyz)\b/i.test(text) ||
    /\S@\S+\.\S/.test(text) ||
    /(?:\d[\s().-]{0,2}){10,}/.test(text) || // a full number
    /\b\d{3}[\s.-]\d{4}\b/.test(text) // a local one
  );
}

export function average(ratings: number[]): number {
  if (ratings.length === 0) return 0;
  return Math.round((ratings.reduce((a, b) => a + b, 0) / ratings.length) * 10) / 10;
}

// Signed links: nothing is stored for the link itself. `bind` ties a link to
// the exact content it was made for (an email address, a review's wording).
export type LinkKind = "confirm" | "worker" | "remove";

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
