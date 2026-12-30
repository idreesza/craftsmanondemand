// What /groups/watch shows and does. Every call carries the owner password.
import { createHash, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { publicName } from "@/lib/reviews/rules";
import { allow, bad, previewOnly, readJson, visitor } from "@/lib/reviews/server";
import { ownerKey } from "@/lib/groups/server";
import { REPORT_REASONS, room } from "@/lib/groups/rooms";
import { draftIdeas } from "@/lib/groups/ideas";

const digest = (value: string) => createHash("sha256").update(value).digest();

export async function POST(req: NextRequest) {
  const preview = previewOnly();
  if (preview) return preview;
  const body = await readJson(req);
  const key = ownerKey();
  if (!key) return bad("This page isn't set up yet.", 503);
  try {
    if (!timingSafeEqual(digest(String(body?.key ?? "")), digest(key))) {
      // Ten wrong tries an hour from one address, so the password can't be guessed by volume.
      if (!(await allow(`owner-try:${visitor(req)}`, 10, 60 * 60 * 1000))) return bad("Too many tries. Please wait an hour.", 429);
      return bad("That password didn't work.", 401);
    }
    const id = String(body?.id ?? "").slice(0, 60);
    const workerId = String(body?.workerId ?? "").slice(0, 60);
    const action = String(body?.action ?? "");
    if (action === "remove") await prisma.groupMessage.updateMany({ where: { id }, data: { hiddenAt: new Date(), attentionAt: null } });
    if (action === "fine") await prisma.groupMessage.updateMany({ where: { id }, data: { attentionAt: null } });
    if (action === "lock" && workerId) await prisma.groupBan.upsert({ where: { workerId }, create: { workerId }, update: {} });
    if (action === "unlock" && workerId) await prisma.groupBan.deleteMany({ where: { workerId } });
    // Approving only files the idea. Nothing is published or changed on the site from here.
    const ideaId = String(body?.ideaId ?? "").slice(0, 60);
    if (action === "approve") await prisma.groupIdea.updateMany({ where: { id: ideaId }, data: { status: "approved" } });
    if (action === "dismiss") await prisma.groupIdea.updateMany({ where: { id: ideaId }, data: { status: "dismissed" } });
    const drafted = action === "draft" ? await draftIdeas() : null;

    const waiting = await prisma.groupMessage.findMany({ where: { attentionAt: { not: null } }, orderBy: { createdAt: "desc" }, take: 50 });
    const reports = await prisma.groupReport.findMany({ where: { messageId: { in: waiting.map((m) => m.id) } } });
    const locked = (await prisma.groupBan.findMany({})).map((b) => b.workerId);
    const wanted = [...new Set([...locked, ...waiting.flatMap((m) => [m.workerId, ...m.flagPeople])])];
    const workers = await prisma.worker.findMany({ where: { id: { in: wanted } }, select: { id: true, fullName: true } });
    const person = (wid: string) => ({
      id: wid,
      name: publicName(workers.find((w) => w.id === wid)?.fullName ?? "Worker"),
      locked: locked.includes(wid),
    });

    const ideas = await prisma.groupIdea.findMany({ where: { status: { not: "dismissed" } }, orderBy: { createdAt: "desc" }, take: 60 });
    const notes = await prisma.groupNote.findMany({ orderBy: { createdAt: "desc" }, take: 30 });
    const notesWaiting = await prisma.groupNote.count({ where: { draftedAt: null } });

    return NextResponse.json({
      watcher: Boolean(process.env.ANTHROPIC_API_KEY),
      drafted,
      notesWaiting,
      notes: notes.map((n) => ({ sentiment: n.sentiment, trade: n.trade, text: n.text })),
      ideas: ideas.map((i) => ({ id: i.id, kind: i.kind, title: i.title, body: i.body, noteCount: i.noteCount, status: i.status })),
      locked: locked.map(person),
      items: waiting.map((m) => {
        const mine = reports.filter((r) => r.messageId === m.id);
        return {
          id: m.id,
          room: room(m.room)?.name ?? m.room,
          at: m.createdAt,
          text: m.text,
          hidden: Boolean(m.hiddenAt),
          writer: person(m.workerId),
          others: m.flagPeople.filter((p) => p !== m.workerId).map(person),
          reports: REPORT_REASONS.map(([k, label]) => [label, mine.filter((r) => r.reason === k).length] as const)
            .filter(([, n]) => n)
            .map(([label, n]) => `${label}: ${n}`),
          aboutPerson: mine.filter((r) => r.aboutPerson).length,
          flag: m.flagKind ? { kind: m.flagKind, summary: m.flagSummary, why: m.flagWhy } : null,
        };
      }),
    });
  } catch (err) {
    console.error("Failed to load chat watch:", err);
    return bad("Something went wrong. Please try again.", 500);
  }
}
