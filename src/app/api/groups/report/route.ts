import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { signLink } from "@/lib/reviews/rules";
import { allow, bad, DAY, previewOnly, readJson, secret } from "@/lib/reviews/server";
import { member, ownerKey, REPORTS_TO_HIDE, sendGroupReport } from "@/lib/groups/server";
import { REPORT_REASONS, room as roomById } from "@/lib/groups/rooms";
import { site } from "@/lib/site";

/** A worker reports a post, and optionally the person, in one of their chats. */
export async function POST(req: NextRequest) {
  const preview = previewOnly();
  if (preview) return preview;
  const body = await readJson(req);
  const id = String(body?.id ?? "").slice(0, 60);
  const thanks = () => NextResponse.json({ message: "Thanks. We'll take a look." });
  const reason = REPORT_REASONS.find(([key]) => key === body?.reason);
  const aboutPerson = body?.person === true;
  if (!reason) return bad("Please pick what's wrong.");
  try {
    const me = await member(body?.t);
    if (!me || me.lockedOut) return bad("This link didn't work.", 404);
    const m = await prisma.groupMessage.findUnique({ where: { id }, include: { worker: { select: { fullName: true } } } });
    if (!m || m.hiddenAt || m.workerId === me.id || !me.rooms.some((r) => r.id === m.room)) return thanks();
    if (!(await allow(`group-report:${me.id}`, 10, DAY))) return thanks();
    await prisma.groupReport.upsert({
      where: { messageId_workerId: { messageId: id, workerId: me.id } },
      create: { messageId: id, workerId: me.id, reason: reason[0], aboutPerson },
      update: { reason: reason[0], aboutPerson },
    });
    if ((await prisma.groupReport.count({ where: { messageId: id } })) >= REPORTS_TO_HIDE) {
      await prisma.groupMessage.update({ where: { id }, data: { hiddenAt: new Date() } });
    }
    await prisma.groupMessage.update({ where: { id }, data: { attentionAt: new Date() } });
    // One email per message, however many times it is reported, and none once the owner page is set up.
    const first = await prisma.groupMessage.updateMany({ where: { id, reportedAt: null }, data: { reportedAt: new Date() } });
    const key = secret();
    if (first.count > 0 && key && !ownerKey()) {
      const token = signLink(key, "group-remove", id, 90);
      await sendGroupReport(
        { name: m.worker.fullName, room: roomById(m.room)?.name ?? m.room, text: m.text, why: `${reason[1]}${aboutPerson ? " (they reported the person too)" : ""}` },
        `${site.domain}/groups/remove?t=${encodeURIComponent(token)}`,
      );
    }
    return thanks();
  } catch (err) {
    console.error("Failed to report group message:", err);
    return bad("Something went wrong. Please try again.", 500);
  }
}
