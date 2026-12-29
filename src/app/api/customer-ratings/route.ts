import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { openChat } from "@/lib/reviews/chat";
import { progress } from "@/lib/reviews/rules";
import { bad, previewOnly, rating, readJson, text } from "@/lib/reviews/server";

/** A worker's private rating of a customer, written from their chat once it has opened reviews. */
export async function POST(req: NextRequest) {
  const preview = previewOnly();
  if (preview) return preview;
  const body = await readJson(req);
  const stars = rating(body?.rating);
  const comment = text(body?.comment, 1000);
  if (!body || !stars || comment.length > 1000) return bad("Please pick a star rating.");
  try {
    const open = await openChat(body.t);
    if (!open || open.side !== "worker") return bad("This chat link didn't work.", 404);
    const { chat } = open;
    if (!progress(chat.messages).open) return bad("Rating opens after you've each sent 3 messages.", 403);
    const data = { customerName: chat.customerName, rating: stars, comment: comment || null };
    await prisma.customerRating.upsert({
      where: { conversationId: chat.id },
      create: { ...data, workerId: chat.workerId, conversationId: chat.id },
      update: data,
    });
    return NextResponse.json({ message: "Saved. Only you and the Crafty team can see it." });
  } catch (err) {
    console.error("Failed to save customer rating:", err);
    return bad("Something went wrong. Please try again.", 500);
  }
}
