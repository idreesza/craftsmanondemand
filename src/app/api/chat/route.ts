import { NextRequest, NextResponse } from "next/server";
import { answerText, answerTopic, isEmergency, isNotOffered, TOPICS } from "@/lib/chat/guide";
import { askAI, type Turn } from "@/lib/chat/ai";
import { isChatLocale } from "@/lib/chat/text";

// The site's chat helper. Nothing is stored. Topic buttons and safety answers are always
// built in; typed questions use AI only when a key is set, within a per-visitor limit.
const hits = new Map<string, number[]>();
const WINDOW = 60 * 60 * 1000;
function count(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  list.push(now);
  if (hits.size > 5000) hits.clear();
  hits.set(ip, list);
  return list.length;
}
const AI_PER_HOUR = 30;

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) ?? {};
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const locale = typeof body.locale === "string" && isChatLocale(body.locale) ? body.locale : "en";
  const topic = TOPICS.find((t) => t === body.topic);
  if (topic) return NextResponse.json(answerTopic(topic, locale));

  const message = typeof body.message === "string" ? body.message.trim().slice(0, 500) : "";
  if (!message) return NextResponse.json({ error: "Type a message." }, { status: 422 });

  const { matched, ...guide } = answerText(message, locale);
  if (isEmergency(message) || isNotOffered(message)) return NextResponse.json(guide);

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (process.env.ANTHROPIC_API_KEY && count(ip) <= AI_PER_HOUR) {
    const history: Turn[] = (Array.isArray(body.history) ? body.history : [])
      .slice(-6)
      .filter((t): t is Turn => (t?.role === "user" || t?.role === "assistant") && typeof t?.text === "string" && !!t.text)
      .map((t) => ({ role: t.role, text: t.text.slice(0, 900) }));
    const ai = await askAI(message, history, locale, matched ? guide : { ...guide, links: [] });
    if (ai) return NextResponse.json(ai);
  }
  return NextResponse.json(guide);
}
