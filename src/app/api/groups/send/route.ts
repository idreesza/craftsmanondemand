import { after, NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hasContactOrLink } from "@/lib/reviews/rules";
import { allow, bad, DAY, previewOnly, readJson, text } from "@/lib/reviews/server";
import { member } from "@/lib/groups/server";
import { watch } from "@/lib/groups/watch";

/** One message to a group chat. */
export async function POST(req: NextRequest) {
  const preview = previewOnly();
  if (preview) return preview;
  const body = await readJson(req);
  const message = text(body?.text, 600);
  if (!message || message.length > 600) return bad("Write a message of up to 600 characters.");
  if (hasContactOrLink(message)) return bad("Please leave out links, email addresses and phone numbers.");
  try {
    const me = await member(body?.t);
    if (!me) return bad("Group chats are for signed-up Crafty workers. Open this page from your private link.", 404);
    if (me.lockedOut) return bad("You've been locked out of group chats.", 403);
    const room = me.rooms.find((r) => r.id === body?.room);
    if (!room) return bad("That chat is for a different trade or area.", 403);
    if (!(await allow(`group:${me.id}`, 20, 60 * 60 * 1000)) || !(await allow(`group-day:${me.id}`, 60, DAY))) {
      return bad("That's a lot of messages. Please wait a little.", 429);
    }
    const sent = await prisma.groupMessage.create({ data: { room: room.id, workerId: me.id, text: message } });
    // Runs after the answer has gone out, so posting never waits for it.
    after(() => watch(sent.id));
    return NextResponse.json({ sent: true });
  } catch (err) {
    console.error("Failed to send group message:", err);
    return bad("Something went wrong. Please try again.", 500);
  }
}
