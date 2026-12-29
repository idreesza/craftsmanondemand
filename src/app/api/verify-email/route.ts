import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { parseVerifyToken, checkVerifyToken } from "@/lib/email-verify";
import { signLink } from "@/lib/reviews/rules";
import { secret } from "@/lib/reviews/server";

/** The "Verify my email" button in the worker welcome email lands here. */
export async function GET(req: NextRequest) {
  const done = (status: "ok" | "invalid" | "error", chatKey?: string) => {
    const url = new URL(`/verify-email?status=${status}`, req.url);
    // The worker just proved the address is theirs, so this browser gets their key to their chats.
    if (chatKey) url.hash = `k=${chatKey}`;
    return NextResponse.redirect(url, 303);
  };

  const token = parseVerifyToken(req.nextUrl.searchParams.get("t") || "");
  if (!token) return done("invalid");

  try {
    const worker = await prisma.worker.findUnique({
      where: { id: token.id },
      select: { email: true, emailVerifiedAt: true },
    });
    if (!worker || !checkVerifyToken(token, worker.email)) return done("invalid");
    if (!worker.emailVerifiedAt) {
      await prisma.worker.update({ where: { id: token.id }, data: { emailVerifiedAt: new Date() } });
    }
    const key = secret();
    return done("ok", key ? signLink(key, "worker", token.id, 365, worker.email) : undefined);
  } catch (err) {
    console.error("Failed to verify worker email:", err);
    return done("error");
  }
}
