import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { openChat } from "@/lib/reviews/chat";
import { progress, publicName, weigh } from "@/lib/reviews/rules";
import { bad, readJson } from "@/lib/reviews/server";

/** What the chat page shows. Asking also marks the chat as read by this side. */
export async function POST(req: NextRequest) {
  try {
    const open = await openChat((await readJson(req))?.t);
    if (!open) return bad("This chat link didn't work.", 404);
    const { chat, side } = open;
    const mine = side === "worker";
    const seen = mine ? chat.workerSeenAt : chat.customerSeenAt;
    const newest = chat.messages[chat.messages.length - 1];
    // Written only when there is something new to mark, not on every check.
    if (newest && (!seen || seen < newest.createdAt) && process.env.VERCEL_ENV !== "preview") {
      await prisma.conversation.update({
        where: { id: chat.id },
        data: mine ? { workerSeenAt: new Date() } : { customerSeenAt: new Date() },
      });
    }
    return NextResponse.json({
      side,
      other: publicName(mine ? chat.customerName : chat.worker.fullName),
      workerId: chat.worker.id,
      messages: chat.messages.map((m) => ({ id: m.id, mine: m.fromWorker === mine, text: m.text, at: m.createdAt })),
      progress: progress(chat.messages),
      weight: weigh(chat),
      done: {
        mine: Boolean(mine ? chat.workerDoneAt : chat.customerDoneAt),
        theirs: Boolean(mine ? chat.customerDoneAt : chat.workerDoneAt),
      },
      ended: Boolean(chat.endedAt),
      // A worker sees their own private rating; a customer never learns of it.
      rated: mine ? chat.customerRating : chat.review,
    });
  } catch (err) {
    console.error("Failed to load chat:", err);
    return bad("Something went wrong. Please try again.", 500);
  }
}
