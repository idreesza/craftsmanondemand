import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { signLink } from "@/lib/reviews/rules";
import { allow, DAY, readJson, secret, sendRateLink, visitor } from "@/lib/reviews/server";
import { site } from "@/lib/site";

const sent = () => NextResponse.json({ message: "We sent the link to the email this worker signed up with." });

/** "Are you this worker?" The link only ever goes to the worker's own email. */
export async function POST(req: NextRequest) {
  const id = String((await readJson(req))?.workerId ?? "").slice(0, 60);
  const key = secret();
  if (!id || !key) return NextResponse.json({ error: "Something went wrong." }, { status: 422 });
  try {
    if (!(await allow(`link-ip:${visitor(req)}`, 5, DAY))) return sent();
    const worker = await prisma.worker.findUnique({ where: { id }, select: { email: true } });
    if (!worker) return NextResponse.json({ error: "We couldn't find that worker." }, { status: 404 });
    if (!(await allow(`link-worker:${id}`, 3, DAY))) return sent();
    const token = signLink(key, "worker", id, 30, worker.email);
    await sendRateLink(worker.email, `${site.domain}/rate-customer?t=${encodeURIComponent(token)}`);
    return sent();
  } catch (err) {
    console.error("Failed to send worker link:", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
