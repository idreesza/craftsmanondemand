import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { openChat } from "@/lib/reviews/chat";
import { progress } from "@/lib/reviews/rules";
import { bad, previewOnly, readJson } from "@/lib/reviews/server";

/** One side says the job got done. Ratings from the chat count in full once both have. */
export async function POST(req: NextRequest) {
  const preview = previewOnly();
  if (preview) return preview;
  try {
    const open = await openChat((await readJson(req))?.t);
    if (!open) return bad("This chat link didn't work.", 404);
    const { chat, side } = open;
    const { customer, worker } = progress(chat.messages);
    if (!customer || !worker) return bad("You can mark it done once you've both sent a message.", 403);
    const field = side === "worker" ? "workerDoneAt" : "customerDoneAt";
    await prisma.conversation.updateMany({ where: { id: chat.id, [field]: null }, data: { [field]: new Date() } });
    return NextResponse.json({ message: "Marked as done." });
  } catch (err) {
    console.error("Failed to mark job done:", err);
    return bad("Something went wrong. Please try again.", 500);
  }
}
