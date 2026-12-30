import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { bad, readJson } from "@/lib/reviews/server";
import { lockedOutIds, member } from "@/lib/groups/server";
import { roomsFor } from "@/lib/groups/rooms";

/** A worker's own group chats, with how many workers each has and its latest message. */
export async function POST(req: NextRequest) {
  try {
    const me = await member((await readJson(req))?.t);
    if (!me) return bad("Group chats are for signed-up Crafty workers. Open this page from your private link.", 404);
    if (me.lockedOut) return bad("You've been locked out of group chats.", 403);
    const out = await lockedOutIds();
    const workers = await prisma.worker.findMany({
      where: { id: { notIn: out } },
      select: { zipcode: true, trades: { select: { tradeSlug: true } } },
    });
    const counts = new Map<string, number>();
    for (const w of workers) {
      for (const r of roomsFor(w.zipcode, w.trades.map((t) => t.tradeSlug))) counts.set(r.id, (counts.get(r.id) ?? 0) + 1);
    }
    const rooms = await Promise.all(
      me.rooms.map(async (r) => {
        const last = await prisma.groupMessage.findFirst({
          where: { room: r.id, hiddenAt: null, workerId: { notIn: out } },
          orderBy: { createdAt: "desc" },
          select: { id: true, text: true },
        });
        return { id: r.id, name: r.name, workers: counts.get(r.id) ?? 1, last: last?.text.slice(0, 80) ?? "", lastId: last?.id ?? "" };
      }),
    );
    return NextResponse.json({ rooms });
  } catch (err) {
    console.error("Failed to load group chats:", err);
    return bad("Something went wrong. Please try again.", 500);
  }
}
