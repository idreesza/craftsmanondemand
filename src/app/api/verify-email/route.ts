import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { parseVerifyToken, checkVerifyToken } from "@/lib/email-verify";

/** The "Verify my email" button in the worker welcome email lands here. */
export async function GET(req: NextRequest) {
  const done = (status: "ok" | "invalid" | "error") =>
    NextResponse.redirect(new URL(`/verify-email?status=${status}`, req.url), 303);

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
    return done("ok");
  } catch (err) {
    console.error("Failed to verify worker email:", err);
    return done("error");
  }
}
