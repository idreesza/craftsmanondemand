import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hasContactOrLink, signLink } from "@/lib/reviews/rules";
import { allow, bad, DAY, previewOnly, readJson, secret, text, visitor } from "@/lib/reviews/server";

/** A customer starts a chat with a worker. The answer is their private key to it; no account or email. */
export async function POST(req: NextRequest) {
  const preview = previewOnly();
  if (preview) return preview;
  const body = await readJson(req);
  const workerId = text(body?.workerId, 60);
  const name = text(body?.name, 80);
  const message = text(body?.message, 1000);
  if (!body || !workerId || name.length < 2 || name.length > 80 || !message || message.length > 1000) {
    return bad("Please add your name and a message.");
  }
  if (body.website) return bad("Something went wrong. Please try again."); // only bots fill the hidden field
  if (hasContactOrLink(name) || hasContactOrLink(message)) return bad("Please leave out links, email addresses and phone numbers.");
  const key = secret();
  if (!key) return bad("Chat is not set up yet.", 503);
  try {
    const worker = await prisma.worker.findUnique({ where: { id: workerId }, select: { id: true } });
    if (!worker) return bad("We couldn't find that worker.", 404);
    if (!(await allow(`chat-ip:${visitor(req)}`, 5, DAY))) return bad("That's a lot of new chats in one day. Please try again tomorrow.", 429);
    const chat = await prisma.conversation.create({ data: { workerId, customerName: name, customerSeenAt: new Date() } });
    await prisma.chatMessage.create({ data: { conversationId: chat.id, fromWorker: false, text: message } });
    const token = signLink(key, "chat-customer", chat.id, 180);
    return NextResponse.json({ token, next: `/chat#${token}` });
  } catch (err) {
    console.error("Failed to start chat:", err);
    return bad("Something went wrong. Please try again.", 500);
  }
}
