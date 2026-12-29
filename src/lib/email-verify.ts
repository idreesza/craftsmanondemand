import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Signed "verify my email" links for worker signups. Nothing is stored for the
 * link itself: it is signed with a server-only secret and checked on click.
 * EMAIL_VERIFY_SECRET is optional; without it the database connection string
 * (already secret, and the same on preview and production) seeds the signature.
 */
const LINK_DAYS = 30;

function signingKey(): string | null {
  const secret = process.env.EMAIL_VERIFY_SECRET || process.env.DATABASE_URL;
  return secret ? `crafty-email-verify:${secret}` : null;
}

function sign(key: string, id: string, email: string, expires: number) {
  return createHmac("sha256", key).update(`${id}\n${email}\n${expires}`).digest("base64url");
}

export function createVerifyToken(id: string, email: string, now = Date.now()): string | null {
  const key = signingKey();
  if (!key) return null;
  const expires = now + LINK_DAYS * 24 * 60 * 60 * 1000;
  return `${id}.${expires}.${sign(key, id, email, expires)}`;
}

export type VerifyToken = { id: string; expires: number; signature: string };

export function parseVerifyToken(token: string): VerifyToken | null {
  const [id, expires, signature, extra] = token.split(".");
  if (!id || !expires || !signature || extra !== undefined || !/^\d+$/.test(expires)) return null;
  return { id, expires: Number(expires), signature };
}

export function checkVerifyToken(token: VerifyToken, email: string, now = Date.now()): boolean {
  const key = signingKey();
  if (!key || token.expires < now) return false;
  const expected = Buffer.from(sign(key, token.id, email, token.expires));
  const given = Buffer.from(token.signature);
  return expected.length === given.length && timingSafeEqual(expected, given);
}
