import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { openChat } from "@/lib/reviews/chat";
import { hasContactOrLink } from "@/lib/reviews/rules";
import { allow, bad, previewOnly, readJson, text } from "@/lib/reviews/server";

/** One message from either side of a chat. */
export async function POST(req: NextRequest) {
  const preview = previewOnly();
  if (preview) return preview;
  const body = await readJson(req);
  const message = text(body?.text, 1000);
  if (!message || message.length > 1000) return bad("Write a message of up to 1,000 characters.");
  if (hasContactOrLink(message)) return bad("Please leave out links, email addresses and phone numbers.");
  try {
    const open = await openChat(body?.t);
    if (!open) return bad("This chat link didn't work.", 404);
    const { chat, side } = open;
    if (chat.endedAt) return bad("This chat has ended.", 403);
    if (!(await allow(`msg:${chat.id}:${side}`, 60, 60 * 60 * 1000))) return bad("That's a lot of messages. Please wait a little.", 429);
    await prisma.chatMessage.create({ data: { conversationId: chat.id, fromWorker: side === "worker", text: message } });
    await prisma.conversation.update({
      where: { id: chat.id },
      data: side === "worker" ? { workerSeenAt: new Date() } : { customerSeenAt: new Date() },
    });
    return NextResponse.json({ sent: true });
  } catch (err) {
    console.error("Failed to send message:", err);
    return bad("Something went wrong. Please try again.", 500);
  }
}
