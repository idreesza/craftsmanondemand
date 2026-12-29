// Worker profile and review pages, as plain HTML in the Crafty design (public/crafty.css).
import { publicName, average } from "./rules";

export const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const LOGO = `<svg aria-hidden="true" viewBox="0 0 40 40" width="38" height="38"><path d="M5 19 20 6l15 13" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 17v17h20V17" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round"/><circle cx="20" cy="21" r="3.6" fill="currentColor"/><path d="M13.5 34c0-5 3-7.5 6.5-7.5s6.5 2.5 6.5 7.5" fill="currentColor"/></svg>`;

/** These pages carry names and private links, so none of them is indexed or cached. */
export function shell(title: string, body: string, status = 200): Response {
  return new Response(
    `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | Crafty</title>
<meta name="robots" content="noindex, nofollow">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&family=Fraunces:opsz,wght@9..144,600;9..144,700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/crafty.css">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <div class="wrap top-in">
    <a class="logo" href="/" aria-label="Crafty by CraftsmanOnDemand, home">${LOGO}<span class="brand"><span>Craft<b>y</b></span><small>by CraftsmanOnDemand</small></span></a>
    <nav class="nav" aria-label="Main"><a href="/find">Find a pro</a><a href="/services">Services</a><a href="/request">Request a job</a><a href="/#workers">For workers</a></nav>
    <a class="btn btn-orange btn-sm" href="/join">Create Free Profile <span aria-hidden="true">→</span></a>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="foot">
  <div class="wrap foot-in">
    <p class="logo small"><span class="brand"><span>Craft<b>y</b></span><small>by CraftsmanOnDemand</small></span></p>
    <nav aria-label="Footer"><a href="/find">Find a pro</a><a href="/request">Request a job</a><a href="/join">Join as a worker</a><a href="/terms">Terms</a><a href="/privacy">Privacy</a></nav>
    <p class="copy">Crafty is the short name for CraftsmanOnDemand (craftsmanondemand.com), a Kaffo Technologies company.</p>
  </div>
</footer>
<script src="/crafty-reviews.js" defer></script>
</body>
</html>`,
    {
      status,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
        "referrer-policy": "no-referrer",
        "x-robots-tag": "noindex, nofollow",
      },
    },
  );
}

export const message = (title: string, text: string, status = 200) =>
  shell(
    title,
    `<section class="wrap narrow page-head"><h1 class="serif">${esc(title)}</h1><p class="sub">${esc(text)}</p><p class="rv-back"><a href="/">Back to Crafty</a></p></section>`,
    status,
  );

export const stars = (rating: number) =>
  `<span class="rv-stars" role="img" aria-label="${rating} out of 5 stars">${"★".repeat(Math.round(rating))}<span class="rv-off">${"★".repeat(5 - Math.round(rating))}</span></span>`;

/** Five radios drawn as stars. They are listed 5 to 1 so CSS can fill every star up to the chosen one. */
export const starPicker = (legend: string, checked = 0) =>
  `<fieldset class="rv-pick"><legend>${esc(legend)}</legend><div>${[5, 4, 3, 2, 1]
    .map(
      (n) =>
        `<input type="radio" name="rating" id="star${n}" value="${n}" required${n === checked ? " checked" : ""}><label for="star${n}"><span class="sr">${n} out of 5</span><span aria-hidden="true">★</span></label>`,
    )
    .join("")}</div></fieldset>`;

export const QUESTIONS = [
  ["onTime", "Showed up on time", "On time", "Not on time"],
  ["protectiveGear", "Wore protective clothing", "Wore protective clothing", "No protective clothing"],
  ["rightTools", "Had the right tools", "Had the right tools", "Missing tools"],
  ["organized", "Was organized", "Organized", "Not organized"],
] as const;

const quickForm = () =>
  QUESTIONS.map(
    ([field, question]) =>
      `<fieldset class="radios"><legend>${question}? <span class="help">(optional)</span></legend><label><input type="radio" name="${field}" value="yes"> Yes</label><label><input type="radio" name="${field}" value="no"> No</label></fieldset>`,
  ).join("");

export type ShownReview = {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  confirmedAt: Date | null;
  onTime: boolean | null;
  protectiveGear: boolean | null;
  rightTools: boolean | null;
  organized: boolean | null;
};

export const reviewItem = (r: ShownReview, reportable = true) => {
  const chips = QUESTIONS.map(([field, , yes, no]) =>
    r[field] === null ? "" : `<span class="chip${r[field] ? "" : " chip-off"}">${r[field] ? yes : no}</span>`,
  ).join("");
  const when = r.confirmedAt
    ? r.confirmedAt.toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "America/Chicago" })
    : "";
  return `<li class="rv-item"><p class="rv-head">${stars(r.rating)} <b>${esc(publicName(r.customerName))}</b> <span class="help">${esc(when)}</span></p><p class="rv-text">${esc(r.comment)}</p>${
    chips ? `<div class="chips">${chips}</div>` : ""
  }${reportable ? `<button type="button" class="linkbtn rv-report" data-report="${esc(r.id)}">Report this review</button>` : ""}</li>`;
};

export type Profile = {
  id: string;
  name: string;
  trades: string[]; // trade names, main trade first
  about: string | null;
  emailVerified: boolean;
  photos: { url: string; label: string }[];
  reviews: ShownReview[];
  example?: boolean;
};

export function profilePage(p: Profile): Response {
  const name = publicName(p.name);
  const initials = name.split(" ").map((w) => Array.from(w)[0]).join("").slice(0, 2).toUpperCase();
  const count = p.reviews.length;
  const avg = average(p.reviews.map((r) => r.rating));
  const summary = count
    ? `<p class="rv-summary">${stars(avg)} <b>${avg} out of 5</b> from ${count} ${count === 1 ? "review" : "reviews"}</p>`
    : `<p class="new">New: no reviews yet</p>`;
  const photos = p.photos.length
    ? `<div class="p-photos rv-photos">${p.photos
        .map((ph) => `<figure><img src="${esc(ph.url)}" alt="${esc(ph.label)}" loading="lazy" decoding="async"><figcaption>${esc(ph.label)}</figcaption></figure>`)
        .join("")}</div>`
    : `<div class="rv-nophoto"><p>No work photos yet.</p></div>`;
  const ex = p.example ? ' data-example="1"' : "";

  return shell(
    `${name}, ${p.trades[0] ?? "skilled worker"}`,
    `${p.example ? `<section class="wrap page-head"><p class="note">Example profile. It shows how reviews will look on a worker’s page. Nothing you type here is sent.</p></section>` : ""}
<section class="wrap profile">
  ${photos}
  <div class="p-main">
    <div class="who big"><span class="avatar" aria-hidden="true">${esc(initials)}</span><h1>${esc(name)}</h1></div>
    <p class="meta">${esc(p.trades.join(" • "))}${p.trades.length ? " • " : ""}Dallas–Fort Worth</p>
    ${p.emailVerified ? '<div class="chips"><span class="chip">Email verified</span></div>' : ""}
    ${summary}
    ${p.about ? `<h2>About</h2><p>${esc(p.about)}</p>` : ""}
    <p class="p-actions"><a class="btn btn-orange" href="#review">Write a review</a></p>
  </div>
</section>
<section class="wrap narrow rv-block" aria-labelledby="rv-h">
  <h2 id="rv-h" class="serif">Reviews</h2>
  ${count ? `<ul class="rv-list">${p.reviews.map((r) => reviewItem(r, !p.example)).join("")}</ul>` : `<p>No reviews yet. If ${esc(name)} did a job for you, you can write the first one.</p>`}
  <p class="rv-out" data-report-out aria-live="polite"></p>
</section>
<section class="wrap narrow" id="review" aria-labelledby="wr-h">
  <h2 id="wr-h" class="serif">Review ${esc(name)}</h2>
  <form class="form card-form" data-api="/api/reviews"${ex}>
    <input type="hidden" name="workerId" value="${esc(p.id)}">
    ${starPicker("Your rating")}
    <label>Your comment<textarea name="comment" rows="4" minlength="10" maxlength="1000" required placeholder="What did they do, and how did it go?"></textarea></label>
    ${quickForm()}
    <div class="two">
      <label>Your name<input name="name" autocomplete="name" maxlength="80" required></label>
      <label>Your email<input name="email" type="email" autocomplete="email" maxlength="200" required></label>
    </div>
    <p class="help">Your first name and last initial show with the review. Your email never shows. We email you a link, and the review shows only after you publish it from there. Please leave out links and phone numbers.</p>
    <p class="rv-trap" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></p>
    <button class="btn btn-orange" type="submit">Send review</button>
    <p class="rv-out" data-out aria-live="polite"></p>
  </form>
</section>
<section class="wrap narrow rv-own">
  <h2>Are you ${esc(name)}?</h2>
  <p class="help">After a job you can rate the customer too. It’s private: it never shows on the site.</p>
  <form data-api="/api/reviews/worker-link"${ex}>
    <input type="hidden" name="workerId" value="${esc(p.id)}">
    <button class="btn btn-ghost" type="submit">Email me my private link</button>
    <p class="rv-out" data-out aria-live="polite"></p>
  </form>
</section>`,
  );
}
