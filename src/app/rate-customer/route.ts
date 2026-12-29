import type { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkLink, linkId, publicName } from "@/lib/reviews/rules";
import { secret } from "@/lib/reviews/server";
import { esc, message, shell, starPicker, stars } from "@/lib/reviews/page";

export const dynamic = "force-dynamic";

/** A worker's private page, opened from the signed link emailed to them. */
export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("t") || "";
  const reviewId = req.nextUrl.searchParams.get("r") || "";
  const workerId = linkId(token);
  const key = secret();
  const invalid = () =>
    message("This link didn’t work", "It may be old. Open your worker page and ask for a new private link.", 404);
  if (!workerId || !key) return invalid();
  try {
    const worker = await prisma.worker.findUnique({
      where: { id: workerId },
      select: { email: true, customerRatings: { orderBy: { updatedAt: "desc" }, take: 100 } },
    });
    if (!worker || !checkLink(key, "worker", token, worker.email)) return invalid();
    const review = reviewId
      ? await prisma.workerReview.findFirst({
          where: { id: reviewId, workerId, confirmedAt: { not: null } },
          select: { id: true, customerName: true, customerKey: true },
        })
      : null;
    const before = review ? worker.customerRatings.find((c) => c.customerKey === review.customerKey) : undefined;
    const who = review ? publicName(review.customerName) : "";
    return shell(
      "Rate a customer",
      `<section class="wrap narrow page-head"><h1 class="serif">${review ? `How was ${esc(who)}?` : "Rate a customer"}</h1><p class="sub">Private. It never shows on the site, and the customer doesn’t see it.</p></section>
<section class="wrap narrow">
  <form class="form card-form" data-api="/api/customer-ratings">
    <input type="hidden" name="t" value="${esc(token)}">
    ${
      review
        ? `<input type="hidden" name="reviewId" value="${esc(review.id)}">`
        : `<div class="two"><label>Customer’s name<input name="name" maxlength="80" required></label><label>Customer’s email<input name="email" type="email" maxlength="200" required></label></div>`
    }
    ${starPicker("Your rating of this customer", before?.rating ?? 0)}
    <label>Note <span class="help">(optional)</span><textarea name="comment" rows="3" maxlength="1000" placeholder="Paid on time, clear about the job, cancelled at the door…">${esc(before?.comment ?? "")}</textarea></label>
    <button class="btn btn-orange" type="submit">Save rating</button>
    <p class="rv-out" data-out aria-live="polite"></p>
  </form>
</section>
${
  worker.customerRatings.length
    ? `<section class="wrap narrow rv-block"><h2 class="serif">Customers you’ve rated</h2><ul class="rv-list">${worker.customerRatings
        .map((c) => `<li class="rv-item"><p class="rv-head">${stars(c.rating)} <b>${esc(publicName(c.customerName))}</b></p>${c.comment ? `<p class="rv-text">${esc(c.comment)}</p>` : ""}</li>`)
        .join("")}</ul></section>`
    : ""
}`,
    );
  } catch (err) {
    console.error("Failed to load rating page:", err);
    return message("This page didn’t load", "Please try again in a few minutes.", 500);
  }
}
