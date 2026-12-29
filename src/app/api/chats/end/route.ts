import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { openChat } from "@/lib/reviews/chat";
import { bad, previewOnly, readJson } from "@/lib/reviews/server";

/** Either side can end a chat, so nobody has to keep receiving messages. */
export async function POST(req: NextRequest) {
  const preview = previewOnly();
  if (preview) return preview;
  try {
    const open = await openChat((await readJson(req))?.t);
    if (!open) return bad("This chat link didn't work.", 404);
    await prisma.conversation.updateMany({ where: { id: open.chat.id, endedAt: null }, data: { endedAt: new Date() } });
    return NextResponse.json({ message: "Chat ended." });
  } catch (err) {
    console.error("Failed to end chat:", err);
    return bad("Something went wrong. Please try again.", 500);
  }
}
