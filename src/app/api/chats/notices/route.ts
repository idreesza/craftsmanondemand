import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { openChat } from "@/lib/reviews/chat";
import { checkLink, linkId, publicName, weigh, WEIGHT } from "@/lib/reviews/rules";
import { bad, readJson, secret } from "@/lib/reviews/server";

type Notice = { text: string; href: string };

type Chat = {
  customerName: string;
  customerSeenAt: Date | null;
  workerSeenAt: Date | null;
  customerDoneAt: Date | null;
  workerDoneAt: Date | null;
  messages: { fromWorker: boolean; createdAt: Date }[];
  review: unknown;
  customerRating: unknown;
};

/** The one notice a chat calls for: confirm the job, rate the other side, else a new message. */
function noticeFor(chat: Chat, worker: boolean, other: string, href: string): Notice | null {
  const [mine, theirs] = worker ? [chat.workerDoneAt, chat.customerDoneAt] : [chat.customerDoneAt, chat.workerDoneAt];
  if (theirs && !mine) return { text: `${other} says the job is done. Do you agree?`, href };
  if (weigh(chat) >= WEIGHT.chat && !(worker ? chat.customerRating : chat.review)) {
    return { text: `You can now rate ${other}`, href };
  }
  const seen = worker ? chat.workerSeenAt : chat.customerSeenAt;
  const unread = chat.messages.some((m) => m.fromWorker !== worker && (!seen || m.createdAt > seen));
  return unread ? { text: `New message from ${other}`, href } : null;
}

/**
 * On-site notifications, asked for by the pages of a browser that holds chat
 * keys. Nothing is emailed. It only reads.
 */
export async function POST(req: NextRequest) {
  const body = await readJson(req);
  if (!body) return bad("Something went wrong.");
  const chats = Array.isArray(body.chats) ? body.chats.slice(0, 10) : [];
  const notices: Notice[] = [];
  try {
    for (const token of chats) {
      const open = await openChat(token);
      if (!open || open.side !== "customer") continue;
      const notice = noticeFor(open.chat, false, publicName(open.chat.worker.fullName), `/chat#${token}`);
      if (notice) notices.push(notice);
    }
    const inbox = typeof body.worker === "string" && body.worker.length < 300 ? body.worker : "";
    const workerId = inbox ? linkId(inbox) : null;
    const key = secret();
    if (workerId && key) {
      const worker = await prisma.worker.findUnique({ where: { id: workerId }, select: { email: true } });
      if (worker && checkLink(key, "worker", inbox, worker.email)) {
        const mine = await prisma.conversation.findMany({
          where: { workerId, messages: { some: {} } },
          orderBy: { updatedAt: "desc" },
          take: 30,
          include: { messages: true, review: true, customerRating: true },
        });
        const waiting = mine.map((c) => noticeFor(c, true, publicName(c.customerName), `/chats#${inbox}`)).filter(Boolean) as Notice[];
        if (waiting.length === 1) notices.push(waiting[0]);
        if (waiting.length > 1) notices.push({ text: `${waiting.length} chats are waiting for you`, href: `/chats#${inbox}` });
      }
    }
    return NextResponse.json({ notices });
  } catch (err) {
    console.error("Failed to load notices:", err);
    return NextResponse.json({ notices: [] });
  }
}
