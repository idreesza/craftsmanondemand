import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkLink, linkId } from "@/lib/reviews/rules";
import { bad, previewOnly, readJson, secret } from "@/lib/reviews/server";

/** The buttons on /groups/remove, reached only from the signed link in the owner's report email. */
export async function POST(req: NextRequest) {
  const preview = previewOnly();
  if (preview) return preview;
  const body = await readJson(req);
  const token = String(body?.t ?? "");
  const action = String(body?.action ?? "");
  const id = linkId(token);
  const key = secret();
  if (!id || !key || !checkLink(key, "group-remove", token)) return bad("This link didn't work.");
  try {
    const m = await prisma.groupMessage.findUnique({ where: { id }, select: { workerId: true } });
    if (!m) return bad("This message is gone.", 404);
    if (action === "remove") {
      await prisma.groupMessage.update({ where: { id }, data: { hiddenAt: new Date() } });
      return NextResponse.json({ message: "The message is removed." });
    }
    if (action === "lock") {
      await prisma.groupBan.upsert({ where: { workerId: m.workerId }, create: { workerId: m.workerId }, update: {} });
      return NextResponse.json({ message: "They're locked out of group chats, and their messages no longer show." });
    }
    if (action === "unlock") {
      await prisma.groupBan.deleteMany({ where: { workerId: m.workerId } });
      return NextResponse.json({ message: "They're back in group chats." });
    }
    return bad("Something went wrong.");
  } catch (err) {
    console.error("Failed to moderate group chat:", err);
    return bad("Something went wrong. Please try again.", 500);
  }
}
