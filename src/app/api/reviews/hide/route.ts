import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkLink, linkId } from "@/lib/reviews/rules";
import { previewOnly, readJson, secret } from "@/lib/reviews/server";

const bad = (message: string, status = 422) => NextResponse.json({ error: message }, { status });

/** The Remove button on /review/remove, reached only from the signed link in the report email. */
export async function POST(req: NextRequest) {
  const preview = previewOnly();
  if (preview) return preview;
  const token = String((await readJson(req))?.t ?? "");
  const id = linkId(token);
  const key = secret();
  if (!id || !key || !checkLink(key, "remove", token)) return bad("This link didn't work.");
  try {
    await prisma.workerReview.updateMany({ where: { id }, data: { hiddenAt: new Date() } });
    return NextResponse.json({ message: "The review is removed from the site." });
  } catch (err) {
    console.error("Failed to remove review:", err);
    return bad("Something went wrong. Please try again.", 500);
  }
}
