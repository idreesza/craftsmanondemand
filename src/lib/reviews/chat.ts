import { prisma } from "@/lib/prisma";
import { checkLink, linkId } from "./rules";
import { secret } from "./server";

export type Side = "customer" | "worker";

/** The chat a private link opens, and which side holds it. Null when the link is wrong or old. */
export async function openChat(token: unknown) {
  const key = secret();
  const id = typeof token === "string" && token.length < 300 ? linkId(token) : null;
  if (!key || !id) return null;
  const chat = await prisma.conversation.findUnique({
    where: { id },
    include: {
      worker: { select: { id: true, fullName: true, email: true } },
      messages: { orderBy: { createdAt: "asc" }, take: 500 },
      review: { select: { rating: true } },
      customerRating: { select: { rating: true, comment: true } },
    },
  });
  if (!chat) return null;
  const t = token as string;
  if (checkLink(key, "chat-customer", t)) return { chat, side: "customer" as Side };
  if (checkLink(key, "chat-worker", t, chat.worker.email)) return { chat, side: "worker" as Side };
  return null;
}
