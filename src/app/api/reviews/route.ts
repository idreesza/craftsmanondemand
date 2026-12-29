import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { openChat } from "@/lib/reviews/chat";
import { hasContactOrLink, progress } from "@/lib/reviews/rules";
import { bad, previewOnly, rating, readJson, text } from "@/lib/reviews/server";

const yesNo = (v: unknown) => (v === "yes" ? true : v === "no" ? false : null);

/** A customer's review of a worker, written from their chat once it has opened reviews. */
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
  try {
    const open = await openChat(body.t);
    if (!open || open.side !== "customer") return bad("This chat link didn't work.", 404);
    const { chat } = open;
    if (!progress(chat.messages).open) return bad("Reviews open after you've each sent 3 messages.", 403);
    if (chat.review) return bad("You already reviewed this chat.", 409);
    await prisma.workerReview.create({
      data: {
        workerId: chat.workerId,
        conversationId: chat.id,
        customerName: chat.customerName,
        rating: stars,
        comment,
        onTime: yesNo(body.onTime),
        protectiveGear: yesNo(body.protectiveGear),
        rightTools: yesNo(body.rightTools),
        organized: yesNo(body.organized),
      },
    });
    return NextResponse.json({ message: "Your review is published. Thank you.", next: `/pro/${chat.workerId}` });
  } catch (err) {
    console.error("Failed to save review:", err);
    return bad("Something went wrong saving your review. Please try again.", 500);
  }
}
