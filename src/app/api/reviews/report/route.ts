import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { signLink } from "@/lib/reviews/rules";
import { allow, DAY, previewOnly, readJson, secret, sendReport, visitor } from "@/lib/reviews/server";
import { site } from "@/lib/site";

const thanks = () => NextResponse.json({ message: "Thanks. We'll take a look." });

/** Anyone can report a review. It stays up until the site owner removes it, so nobody can bury a fair one. */
export async function POST(req: NextRequest) {
  const preview = previewOnly();
  if (preview) return preview;
  const id = String((await readJson(req))?.id ?? "").slice(0, 60);
  const key = secret();
  if (!id || !key) return NextResponse.json({ error: "Something went wrong." }, { status: 422 });
  try {
    if (!(await allow(`report-ip:${visitor(req)}`, 10, DAY))) return thanks();
    const review = await prisma.workerReview.findUnique({ where: { id } });
    if (!review || review.hiddenAt) return thanks();
    // One email per review, however many times it is reported.
    const first = await prisma.workerReview.updateMany({ where: { id, reportedAt: null }, data: { reportedAt: new Date() } });
    if (first.count > 0) {
      const token = signLink(key, "remove", id, 90);
      await sendReport(review, `${site.domain}/pro/${review.workerId}`, `${site.domain}/review/remove?t=${encodeURIComponent(token)}`);
    }
    return thanks();
  } catch (err) {
    console.error("Failed to report review:", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
