import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { openChat } from "@/lib/reviews/chat";
import { hasContactOrLink, weigh, WEIGHT } from "@/lib/reviews/rules";
import { allow, bad, DAY, previewOnly, rating, readJson, text, visitor } from "@/lib/reviews/server";

const yesNo = (v: unknown) => (v === "yes" ? true : v === "no" ? false : null);

/**
 * A review of a worker. From a chat it is weighed by how far that chat got. Anyone
 * can also review from the worker's page without chatting, at the lowest weight.
 */
export async function POST(req: NextRequest) {
  const preview = previewOnly();
  if (preview) return preview;
  const body = await readJson(req);
  const stars = rating(body?.rating);
  const comment = text(body?.comment, 1000);
  if (!body || !stars || comment.length < 10 || comment.length > 1000) {
    return bad("Please pick a star rating and write a comment of at least 10 characters.");
  }
  if (hasContactOrLink(comment)) return bad("Please leave out links, email addresses and phone numbers.");
  const review = {
    rating: stars,
    comment,
    onTime: yesNo(body.onTime),
    protectiveGear: yesNo(body.protectiveGear),
    rightTools: yesNo(body.rightTools),
    organized: yesNo(body.organized),
  };
  const published = (weight: number, workerId: string) =>
    NextResponse.json({ message: `Your review is published. It counts ${weight}% toward the score.`, next: `/pro/${workerId}` });
  try {
    if (body.t) {
      const open = await openChat(body.t);
      if (!open || open.side !== "customer") return bad("This chat link didn't work.", 404);
      const { chat } = open;
      if (chat.review) return bad("You already reviewed this chat.", 409);
      await prisma.workerReview.create({
        data: { ...review, workerId: chat.workerId, conversationId: chat.id, customerName: chat.customerName },
      });
      return published(weigh(chat), chat.workerId);
    }
    const workerId = text(body.workerId, 60);
    const name = text(body.name, 80);
    if (!workerId || name.length < 2 || name.length > 80) return bad("Please add your first name.");
    if (body.website) return bad("Something went wrong. Please try again."); // only bots fill the hidden field
    if (hasContactOrLink(name)) return bad("Please leave out links, email addresses and phone numbers.");
    const worker = await prisma.worker.findUnique({ where: { id: workerId }, select: { id: true } });
    if (!worker) return bad("We couldn't find that worker.", 404);
    const who = visitor(req);
    if (!(await allow(`walkin:${workerId}:${who}`, 1, DAY)) || !(await allow(`walkin-ip:${who}`, 3, DAY))) {
      return bad("You've reached today's limit for reviews. Please try again tomorrow.", 429);
    }
    // Stored on a chat with no messages, which is what gives it the lowest weight.
    const now = new Date();
    await prisma.conversation.create({
      data: {
        workerId,
        customerName: name,
        customerSeenAt: now,
        endedAt: now,
        review: { create: { ...review, workerId, customerName: name } },
      },
    });
    return published(WEIGHT.little, workerId);
  } catch (err) {
    console.error("Failed to save review:", err);
    return bad("Something went wrong saving your review. Please try again.", 500);
  }
}
