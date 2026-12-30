import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { publicName } from "@/lib/reviews/rules";
import { bad, readJson } from "@/lib/reviews/server";
import { lockedOutIds, member } from "@/lib/groups/server";

/** The messages in one group chat, for a worker who belongs to it. */
export async function POST(req: NextRequest) {
  try {
    const body = await readJson(req);
    const me = await member(body?.t);
    if (!me) return bad("Group chats are for signed-up Crafty workers. Open this page from your private link.", 404);
    if (me.lockedOut) return bad("You've been locked out of group chats.", 403);
    const room = me.rooms.find((r) => r.id === body?.room);
    if (!room) return bad("That chat is for a different trade or area.", 403);
    const newest = await prisma.groupMessage.findMany({
      where: { room: room.id, hiddenAt: null, workerId: { notIn: await lockedOutIds() } },
      orderBy: { createdAt: "desc" },
      take: 200,
      select: { id: true, text: true, createdAt: true, workerId: true, worker: { select: { fullName: true } } },
    });
    return NextResponse.json({
      name: room.name,
      messages: newest.reverse().map((m) => ({ id: m.id, text: m.text, at: m.createdAt, mine: m.workerId === me.id, from: publicName(m.worker.fullName) })),
    });
  } catch (err) {
    console.error("Failed to load group messages:", err);
    return bad("Something went wrong. Please try again.", 500);
  }
}
