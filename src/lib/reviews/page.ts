// Worker profile and review pages, as plain HTML in the Crafty design (public/crafty.css).
import { publicName, average, weigh, WEIGHT } from "./rules";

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
<script src="/crafty-notify.js" defer></script>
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
export const starPicker = (legend: string, id = "star") =>
  `<fieldset class="rv-pick"><legend>${esc(legend)}</legend><div>${[5, 4, 3, 2, 1]
    .map(
      (n) =>
        `<input type="radio" name="rating" id="${id}${n}" value="${n}" required><label for="${id}${n}"><span class="sr">${n} out of 5</span><span aria-hidden="true">★</span></label>`,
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
  createdAt: Date;
  onTime: boolean | null;
  protectiveGear: boolean | null;
  rightTools: boolean | null;
  organized: boolean | null;
  conversation: Parameters<typeof weigh>[0];
};

const HOW: Record<number, string> = { [WEIGHT.job]: "Job confirmed by both", [WEIGHT.chat]: "After a chat", [WEIGHT.little]: "Little or no chat" };

export const reviewItem = (r: ShownReview, reportable = true) => {
  const chips = QUESTIONS.map(([field, , yes, no]) =>
    r[field] === null ? "" : `<span class="chip${r[field] ? "" : " chip-off"}">${r[field] ? yes : no}</span>`,
  ).join("");
  const weight = weigh(r.conversation);
  const how = `<p class="help">${HOW[weight]} · counts ${weight}%</p>`;
  const when = r.createdAt.toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "America/Chicago" });
  return `<li class="rv-item"><p class="rv-head">${stars(r.rating)} <b>${esc(publicName(r.customerName))}</b> <span class="help">${esc(when)}</span></p><p class="rv-text">${esc(r.comment)}</p>${how}${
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
  const avg = average(p.reviews.map((r) => ({ rating: r.rating, weight: weigh(r.conversation) })));
  const confirmed = p.reviews.filter((r) => weigh(r.conversation) === WEIGHT.job).length;
  // Reviews with little or no chat can't set the score on their own.
  const scored = p.reviews.some((r) => weigh(r.conversation) > WEIGHT.little);
  const summary = count && !scored
    ? `<p class="new">No score yet: ${count} ${count === 1 ? "review" : "reviews"} with little or no chat</p>`
    : count
    ? `<p class="rv-summary">${stars(avg)} <b>${avg} out of 5</b> from ${count} ${count === 1 ? "review" : "reviews"}</p><p class="help">${confirmed} from a confirmed job. Those count in full, reviews after a chat half, and others a tenth.</p>`
    : `<p class="new">New: no reviews yet</p>`;
  const photos = p.photos.length
    ? `<div class="p-photos rv-photos">${p.photos
        .map((ph) => `<figure><img src="${esc(ph.url)}" alt="${esc(ph.label)}" loading="lazy" decoding="async"><figcaption>${esc(ph.label)}</figcaption></figure>`)
        .join("")}</div>`
    : `<div class="rv-nophoto"><p>No work photos yet.</p></div>`;
  const ex = p.example ? ' data-example="1"' : "";

  return shell(
    `${name}, ${p.trades[0] ?? "skilled worker"}`,
    `${p.example ? `<section class="wrap page-head"><p class="note">Example profile. Nothing you type here is sent. <a href="/chat/example">Try the example chat</a> to see how much a review counts.</p></section>` : ""}
<section class="wrap profile">
  ${photos}
  <div class="p-main">
    <div class="who big"><span class="avatar" aria-hidden="true">${esc(initials)}</span><h1>${esc(name)}</h1></div>
    <p class="meta">${esc(p.trades.join(" • "))}${p.trades.length ? " • " : ""}Dallas–Fort Worth</p>
    ${p.emailVerified ? '<div class="chips"><span class="chip">Email verified</span></div>' : ""}
    ${summary}
    ${p.about ? `<h2>About</h2><p>${esc(p.about)}</p>` : ""}
    <p class="p-actions"><a class="btn btn-orange" href="#review">Message ${esc(name)}</a></p>
  </div>
</section>
<section class="wrap narrow rv-block" aria-labelledby="rv-h">
  <h2 id="rv-h" class="serif">Reviews</h2>
  ${count ? `<ul class="rv-list">${p.reviews.map((r) => reviewItem(r, !p.example)).join("")}</ul>` : `<p>No reviews yet.</p>`}
  <p class="rv-out" data-report-out aria-live="polite"></p>
</section>
<section class="wrap narrow rv-own" id="review" aria-labelledby="wr-h">
  <h2 id="wr-h" class="serif">Message ${esc(name)}</h2>
  <p class="help">Chat here on Crafty, then review each other. No account or email needed.</p>
  <form class="form card-form" data-api="/api/chats" data-store="chat"${ex}>
    <input type="hidden" name="workerId" value="${esc(p.id)}">
    <label>Your first name<input name="name" autocomplete="given-name" minlength="2" maxlength="80" required></label>
    <label>Your message<textarea name="message" rows="3" maxlength="1000" required placeholder="What do you need done, and when?"></textarea></label>
    <p class="help">Your chat is saved in this browser. Please leave out links and phone numbers.</p>
    <p class="rv-trap" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></p>
    <button class="btn btn-orange" type="submit">Send message</button>
    <p class="rv-out" data-out aria-live="polite"></p>
  </form>
</section>
<section class="wrap narrow rv-own" aria-labelledby="wi-h">
  <h2 id="wi-h" class="serif">Review ${esc(name)} without chatting</h2>
  <p class="help">It counts ${WEIGHT.little}% toward the score. A review after a chat, or a confirmed job, counts for more.</p>
  <form class="form card-form" data-api="/api/reviews"${ex}>
    <input type="hidden" name="workerId" value="${esc(p.id)}">
    <label>Your first name<input name="name" autocomplete="given-name" minlength="2" maxlength="80" required></label>
    ${starPicker("Your rating")}
    <label>Your comment<textarea name="comment" rows="4" minlength="10" maxlength="1000" required placeholder="What did they do, and how did it go?"></textarea></label>
    ${quickForm()}
    <p class="rv-trap" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></p>
    <button class="btn btn-orange" type="submit">Publish review</button>
    <p class="rv-out" data-out aria-live="polite"></p>
  </form>
</section>`,
  );
}

/** The chat page. The browser reads its private key from the address and fills this in. */
export function chatPage(demo = false): Response {
  return shell(
    demo ? "Example chat" : "Your chat",
    `${demo ? '<section class="wrap narrow page-head"><p class="note">Example chat. It stays in this browser tab: nothing is sent or saved. Send messages as each side and mark the job done to see how much a rating counts.</p></section>' : ""}
<section class="wrap narrow rv-own" data-chat${demo ? ' data-demo="1"' : ""}>
  <h1 class="serif" data-title>Your chat</h1>
  <p class="rv-progress" data-progress aria-live="polite"></p>
  ${demo ? '<p class="rv-as"><label><input type="radio" name="as" value="customer" checked> Write as the customer</label> <label><input type="radio" name="as" value="worker"> Write as the worker</label></p>' : ""}
  <ul class="rv-chat" data-messages aria-live="polite"></ul>
  <form class="rv-send" data-send>
    <label class="sr" for="rv-text">Your message</label>
    <textarea id="rv-text" name="text" rows="2" maxlength="1000" required placeholder="Write a message"></textarea>
    <button class="btn btn-orange" type="submit">Send</button>
  </form>
  <p class="rv-out" data-chat-out aria-live="polite"></p>
  <div class="rv-job" data-job hidden>
    <p class="help" data-job-note></p>
    <button type="button" class="btn btn-ghost btn-sm" data-done>The job is done</button>
  </div>
  <div data-rate="customer" hidden>
    <h2 class="serif" data-rate-title>Write a review</h2>
    <form class="form card-form" data-api="/api/reviews"${demo ? ' data-example="1"' : ""}>
      <input type="hidden" name="t">
      ${starPicker("Your rating")}
      <label>Your comment<textarea name="comment" rows="4" minlength="10" maxlength="1000" required placeholder="What did they do, and how did it go?"></textarea></label>
      ${quickForm()}
      <p class="help">Your first name and last initial show with the review.</p>
      <button class="btn btn-orange" type="submit">Publish review</button>
      <p class="rv-out" data-out aria-live="polite"></p>
    </form>
  </div>
  <div data-rate="worker" hidden>
    <h2 class="serif" data-rate-title>Rate this customer</h2>
    <p class="help">Private. It never shows on the site, and the customer doesn’t see it.</p>
    <form class="form card-form" data-api="/api/customer-ratings"${demo ? ' data-example="1"' : ""}>
      <input type="hidden" name="t">
      ${starPicker("Your rating of this customer", "crating")}
      <label>Note <span class="help">(optional)</span><textarea name="comment" rows="3" maxlength="1000" placeholder="Paid on time, clear about the job, cancelled at the door…"></textarea></label>
      <button class="btn btn-orange" type="submit">Save rating</button>
      <p class="rv-out" data-out aria-live="polite"></p>
    </form>
  </div>
  <p class="rv-reviewed" data-rated hidden></p>
  ${demo ? "" : '<p class="help">To come back from another device, bookmark this page or keep its address. Anyone who has it can read the chat.</p><button type="button" class="linkbtn rv-report" data-end>End this chat</button>'}
</section>`,
  );
}

/** A worker's list of chats, filled in by the browser from their private key. */
export function inboxPage(): Response {
  return shell(
    "Your chats",
    `<section class="wrap narrow rv-own" data-inbox>
  <h1 class="serif">Your chats</h1>
  <p class="help">Chats with customers show here. Your rating of a customer counts in full once you’ve both marked the job done.</p>
  <p><a class="btn btn-ghost btn-sm" href="/groups">Your group chats</a></p>
  <ul class="rv-list" data-list></ul>
  <p class="rv-out" data-inbox-out aria-live="polite">One moment…</p>
  <p><a data-page-link hidden>See your public page</a></p>
</section>`,
  );
}
