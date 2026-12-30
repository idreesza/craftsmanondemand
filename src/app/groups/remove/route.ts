import type { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkLink, linkId, publicName } from "@/lib/reviews/rules";
import { secret } from "@/lib/reviews/server";
import { esc, message, shell } from "@/lib/reviews/page";
import { REPORT_REASONS, room } from "@/lib/groups/rooms";

export const dynamic = "force-dynamic";

/** The owner's link from a report email. Nothing changes until a button is pressed. */
export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("t") || "";
  const id = linkId(token);
  const key = secret();
  const invalid = () => message("This link didn’t work", "It may be old or copied only in part.", 404);
  if (!id || !key || !checkLink(key, "group-remove", token)) return invalid();
  try {
    const m = await prisma.groupMessage.findUnique({ where: { id }, include: { worker: { select: { fullName: true } } } });
    if (!m) return invalid();
    const locked = Boolean(await prisma.groupBan.findUnique({ where: { workerId: m.workerId } }));
    const button = (action: string, label: string, style: string) =>
      `<form class="form" data-api="/api/groups/moderate"><input type="hidden" name="t" value="${esc(token)}"><input type="hidden" name="action" value="${action}"><button class="btn ${style}" type="submit">${label}</button><p class="rv-out" data-out aria-live="polite"></p></form>`;
    const name = publicName(m.worker.fullName);
    const reports = await prisma.groupReport.findMany({ where: { messageId: id } });
    const why = REPORT_REASONS.map(([key, label]) => [label, reports.filter((r) => r.reason === key).length] as const)
      .filter(([, n]) => n)
      .map(([label, n]) => `${label}: ${n}`)
      .join(", ");
    const person = reports.filter((r) => r.aboutPerson).length;
    const theirs = await prisma.groupMessage.findMany({ where: { workerId: m.workerId }, select: { id: true } });
    const all = await prisma.groupReport.count({ where: { messageId: { in: theirs.map((x) => x.id) } } });
    return shell(
      "Reported message",
      `<section class="wrap narrow page-head"><h1 class="serif">Reported message</h1><p class="sub">By ${esc(name)} in ${esc(room(m.room)?.name ?? m.room)}${m.hiddenAt ? ". It’s already hidden." : "."}</p></section>
<section class="wrap narrow">
  <ul class="rv-list"><li class="rv-item"><p class="rv-text">${esc(m.text)}</p></li></ul>
  <p>Reasons on this post: ${esc(why || "none")}. Asked to act on the person: ${person}. Reports on all their posts: ${all}.</p>
  ${m.hiddenAt ? "" : button("remove", "Remove the message", "btn-ghost")}
  ${locked ? button("unlock", `Let ${esc(name)} back in`, "btn-ghost") : button("lock", `Lock ${esc(name)} out of group chats`, "btn-orange")}
</section>`,
    );
  } catch (err) {
    console.error("Failed to load reported message:", err);
    return message("This page didn’t load", "Please try again in a few minutes.", 500);
  }
}
