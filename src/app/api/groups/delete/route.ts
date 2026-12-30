import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { bad, previewOnly, readJson } from "@/lib/reviews/server";
import { member } from "@/lib/groups/server";

/** A worker takes down their own message. It stops showing; the row stays for complaints. */
export async function POST(req: NextRequest) {
  const preview = previewOnly();
  if (preview) return preview;
  const body = await readJson(req);
  try {
    const me = await member(body?.t);
    if (!me || me.lockedOut) return bad("This link didn't work.", 404);
    await prisma.groupMessage.updateMany({ where: { id: String(body?.id ?? "").slice(0, 60), workerId: me.id }, data: { hiddenAt: new Date() } });
    return NextResponse.json({ deleted: true });
  } catch (err) {
    console.error("Failed to delete group message:", err);
    return bad("Something went wrong. Please try again.", 500);
  }
}
