import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkLink, linkId, publicName, signLink, weigh, WEIGHT } from "@/lib/reviews/rules";
import { bad, readJson, secret } from "@/lib/reviews/server";

/** A worker's list of chats, opened with their private link. */
export async function POST(req: NextRequest) {
  const token = String((await readJson(req))?.t ?? "").slice(0, 300);
  const workerId = linkId(token);
  const key = secret();
  if (!workerId || !key) return bad("This link didn't work.", 404);
  try {
    const worker = await prisma.worker.findUnique({ where: { id: workerId }, select: { email: true } });
    if (!worker || !checkLink(key, "worker", token, worker.email)) return bad("This link didn't work.", 404);
    const chats = await prisma.conversation.findMany({
      where: { workerId, messages: { some: {} } }, // not the no-chat reviews
      orderBy: { updatedAt: "desc" },
      take: 50,
      include: { messages: { orderBy: { createdAt: "asc" } }, customerRating: true },
    });
    return NextResponse.json({
      page: `/pro/${workerId}`,
      chats: chats.map((c) => {
        const last = c.messages[c.messages.length - 1];
        return {
          other: publicName(c.customerName),
          last: last ? last.text.slice(0, 80) : "",
          unread: c.messages.some((m) => !m.fromWorker && (!c.workerSeenAt || m.createdAt > c.workerSeenAt)),
          rateDue: weigh(c) >= WEIGHT.chat && !c.customerRating,
          confirmDue: Boolean(c.customerDoneAt && !c.workerDoneAt),
          href: `/chat#${signLink(key, "chat-worker", c.id, 30, worker.email)}`,
        };
      }),
    });
  } catch (err) {
    console.error("Failed to load inbox:", err);
    return bad("Something went wrong. Please try again.", 500);
  }
}
