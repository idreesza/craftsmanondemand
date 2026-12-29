// Renders the SEO pages as complete HTML documents in the Crafty design (public/crafty.css).
import { site } from "@/lib/site";
import { CRAFTY_CATEGORIES, CRAFTY_TRADES } from "@/lib/crafty-trades";
import { tradePages, tradeById, type TradePage } from "./trades";
import { cities, metros, metroIntro, type City, type Metro } from "./cities";
import jobPictures from "../job-pictures.json";

export const CATS: [string, string][] = [
  ["home", "Home & building"], ["outdoor", "Outdoor & yard"], ["cleaning", "Cleaning"], ["moving", "Moving & hauling"],
  ["auto", "Auto"], ["electronics", "Electronics & tech"], ["creative", "Art & creative"], ["events", "Events & personal care"], ["pets", "Pets"],
];

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const AI_NOTE = "AI-generated illustration, not a real job or a Crafty member";

export const headline = (t: TradePage) => t.h1.replace(/ (near you|for hire)$/, "");
// Picture names and alt text carry the trade and the place. There is one file per trade (named for DFW);
// other places are served from the same file by a rewrite in next.config.ts.
export const DFW = { slug: "dallas-fort-worth-tx", name: "Dallas–Fort Worth" };
type Place = typeof DFW;
export const img = (t: TradePage, size: "" | "-480" = "", place: Place = DFW) =>
  t.photo ? t.photo.replace(/\.webp$/, `${size}.webp`) : `/img/trades/${t.slug}-in-${place.slug}${size}.webp`;
export const imgAlt = (t: TradePage, place: Place = DFW) =>
  `${headline(t)} in ${place.name}, TX: ${t.alt.charAt(0).toLowerCase()}${t.alt.slice(1)}`;

// Each picture's title and caption (job-pictures.json), used on the page and in its structured data.
const picture = new Map(jobPictures.flatMap((j) => (j.page ? [[j.page, j] as const] : [])));
const imageLd = (j: (typeof jobPictures)[number]) => ({
  "@type": "ImageObject", contentUrl: `${site.domain}/img/jobs/${j.id}.webp`, name: j.title, caption: j.caption,
});

const abs = (path: string) => (path.startsWith("https://") ? path : `${site.domain}${path}`);
const ld = (data: unknown) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
const crumbs = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});
const crumbNav = (items: [string, string][]) =>
  `<nav class="crumbs" aria-label="Breadcrumb">${items
    .map(([n, p], i) => (i === items.length - 1 ? `<span aria-current="page">${esc(n)}</span>` : `<a href="${p}">${esc(n)}</a>`))
    .join(" <span aria-hidden=\"true\">›</span> ")}</nav>`;

const LOGO = `<svg aria-hidden="true" viewBox="0 0 40 40" width="38" height="38"><path d="M5 19 20 6l15 13" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 17v17h20V17" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round"/><circle cx="20" cy="21" r="3.6" fill="currentColor"/><path d="M13.5 34c0-5 3-7.5 6.5-7.5s6.5 2.5 6.5 7.5" fill="currentColor"/></svg>`;

function page(o: { path: string; title: string; description: string; image?: string; jsonLd: unknown[]; body: string }) {
  const url = abs(o.path);
  const image = abs(o.image ?? "/img/trades/handyman-in-dallas-fort-worth-tx.webp");
  return new Response(
    `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.description)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
<meta property="og:url" content="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Crafty by CraftsmanOnDemand">
<meta property="og:title" content="${esc(o.title)}">
<meta property="og:description" content="${esc(o.description)}">
<meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&family=Fraunces:opsz,wght@9..144,600;9..144,700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/crafty.css">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="icon" href="/icon-96.png" type="image/png" sizes="96x96">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
${o.jsonLd.map(ld).join("\n")}
</head>
<body data-page="seo">
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <div class="wrap top-in">
    <a class="logo" href="/" aria-label="Crafty by CraftsmanOnDemand, home">${LOGO}<span class="brand"><span>Craft<b>y</b></span><small>by CraftsmanOnDemand</small></span></a>
    <nav class="nav" aria-label="Main"><a href="/find">Find a pro</a><a href="/services">Services</a><a href="/request">Request a job</a><a href="/#workers">For workers</a></nav>
    <a class="btn btn-orange btn-sm" href="/join">Create Free Profile <span aria-hidden="true">→</span></a>
  </div>
</header>
<main id="main">
${o.body}
</main>
<footer class="foot">
  <div class="wrap foot-in">
    <p class="logo small"><span class="brand"><span>Craft<b>y</b></span><small>by CraftsmanOnDemand</small></span></p>
    <nav aria-label="Footer">
      <a href="/find">Find a pro</a><a href="/services">All services</a><a href="/jobs">All jobs</a><a href="/locations">Cities</a><a href="/request">Request a job</a><a href="/join">Join as a worker</a><a href="/how-it-works">How it works</a><a href="/blog">Blog</a><a href="/terms">Terms</a><a href="/privacy">Privacy</a>
    </nav>
    <p class="copy">Crafty is the short name for CraftsmanOnDemand (craftsmanondemand.com), a Kaffo Technologies company.</p>
  </div>
</footer>
<script src="/crafty-chat.js" defer></script>
</body>
</html>`,
    { headers: { "content-type": "text/html; charset=utf-8" } },
  );
}

const card = (t: TradePage, label = t.name, place: Place = DFW) =>
  `<a class="tcard" href="/services/${t.slug}"><img src="${img(t, "-480", place)}" alt="${esc(imgAlt(t, place))}"${place === DFW && picture.has(t.slug) ? ` title="${esc(picture.get(t.slug)!.title)}"` : ""} width="480" height="360" loading="lazy" decoding="async"><b>${esc(label)}</b><span>${esc(t.blurb)}</span></a>`;
const grid = (items: string[]) => `<div class="tgrid">${items.join("")}</div>`;
const chips = (links: [string, string][]) =>
  `<ul class="linkchips">${links.map(([n, p]) => `<li><a href="${p}">${esc(n)}</a></li>`).join("")}</ul>`;
const faqHtml = (faq: [string, string][]) =>
  `<section class="wrap faq" aria-labelledby="faq-h"><h2 id="faq-h">Questions</h2>${faq
    .map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`)
    .join("")}</section>`;
const PROVIDER = { "@type": "Organization", name: "Crafty", alternateName: "CraftsmanOnDemand", url: abs("/") };
const EXAMPLES = `Profiles on Crafty are examples until real workers join.`;

// ---------- /services/<slug> ----------
export function tradePage(t: TradePage) {
  const h = headline(t);
  const path = `/services/${t.slug}`;
  const shot = picture.get(t.slug);
  const title = `${h} in Dallas–Fort Worth, TX | Crafty`;
  const description = `${t.blurb} Request ${t.one} in Dallas–Fort Worth, or list your own skill with a free profile and no lead fees.`;
  const trail: [string, string][] = [["Home", "/"], ["Services", "/services"], [h, path]];
  const body = `<div class="wrap">${crumbNav(trail)}</div>
<section class="wrap shero">
  <div>
    <h1 class="serif">${esc(h)} in Dallas–Fort Worth</h1>
    <p class="lead">${esc(t.intro)}</p>
    <div class="hero-btns">
      <a class="btn btn-orange btn-lg" href="/request?trade=${t.id}">Request ${esc(t.one)}</a>
      <a class="btn btn-ghost btn-lg" href="/find?trade=${t.id}">See profiles</a>
    </div>
    <p class="fine">Opening for homeowners in Dallas–Fort Worth first. ${EXAMPLES}</p>
  </div>
  <figure class="sfig"><img src="${img(t)}" alt="${esc(imgAlt(t))}"${shot ? ` title="${esc(shot.title)}"` : ""} width="960" height="720" fetchpriority="high"><figcaption>${shot ? `<b>${esc(shot.title)}</b><br>${esc(shot.caption)}<br>` : ""}${AI_NOTE}</figcaption></figure>
</section>
<section class="wrap sblock">
  <div class="panel"><h2 class="serif">What ${esc(t.many)} do</h2><ul class="dots">${t.jobs.map((j) => `<li>${esc(j)}</li>`).join("")}</ul></div>
  <div class="panel"><h2 class="serif">Before you hire ${esc(t.one)}</h2><p>${esc(t.tip)}</p>${
    t.license ? `<h3>Texas licensing</h3><p>${esc(t.license)}</p>` : ""
  }<h3>How it works on Crafty</h3><p>Describe the job with a photo, compare profiles by work photos and area, then talk to the pro directly.</p></div>
</section>
<section class="wrap sband">
  <h2 class="serif">Are you ${esc(t.one)}? Get ${esc(t.name.toLowerCase())} jobs near you</h2>
  <p>Create a free profile, add photos of your work and set the days you are free. No lead fees, and early workers get 6 months free.</p>
  <a class="btn btn-green" href="/join">Create Free Profile <span aria-hidden="true">→</span></a>
</section>
${faqHtml(t.faq)}
<section class="wrap slist">
  <h2 class="serif">${esc(cap(t.many))} by city</h2>
  ${chips([...metros.map((m) => [m.name, `/locations/${m.slug}`] as [string, string]), ...cities.map((c) => [c.name, `/locations/${c.slug}`] as [string, string])])}
  <h2 class="serif">Related services</h2>
  ${grid(t.related.map(tradeById).filter((x): x is TradePage => !!x).map((x) => card(x)))}
</section>`;
  return page({
    path, title, description, image: img(t), body,
    jsonLd: [
      {
        "@context": "https://schema.org", "@type": "Service", name: `${h} in Dallas–Fort Worth`, serviceType: t.name,
        description: t.blurb, url: abs(path), image: shot ? imageLd(shot) : abs(img(t)), provider: PROVIDER,
        areaServed: { "@type": "AdministrativeArea", name: "Dallas–Fort Worth, TX" },
      },
      crumbs(trail),
    ],
  });
}

// ---------- /services ----------
// Grouped into the same 17 categories as the homepage (the location pages still use CATS).
const tradeCat = new Map(CRAFTY_TRADES.map((t) => [t[0], t[2]]));
// Categories with no service page yet get the homepage's line about them and a way to browse.
const NO_PAGE_YET: Record<string, string> = {
  network: "Wi-Fi, network cabling, home theater, office AV, phone systems and point-of-sale setup.",
  business: "Work for offices, shops, restaurants and warehouses: fixtures, racking, commercial doors and equipment repair.",
  lessons: "Lessons and tutoring, notaries, translators, organizers, errands and other services.",
};
const hubSection = ([id, n]: [string, string]) => {
  const pages = tradePages.filter((t) => tradeCat.get(t.id) === id);
  const body = pages.length
    ? grid(pages.map((t) => card(t)))
    : `<p>${esc(NO_PAGE_YET[id] ?? "")}</p>${chips([["Find a pro", `/find?cat=${id}`], ["Request a job", "/request"]])}`;
  return `<section class="wrap slist" id="${id}"><h2 class="serif">${esc(n)}</h2>${body}</section>`;
};

export function servicesHub() {
  const title = "Home and local services in Dallas–Fort Worth | Crafty";
  const description = `${tradePages.length} kinds of skilled work, from handyman and plumbing to movers, mobile mechanics and pet grooming. See what each one covers.`;
  const trail: [string, string][] = [["Home", "/"], ["Services", "/services"]];
  const body = `<div class="wrap">${crumbNav(trail)}</div>
<section class="wrap page-head"><h1 class="serif">Home and local services in Dallas–Fort Worth</h1>
<p class="sub">${esc(description)} Pictures are AI-generated illustrations.</p>
<p><a href="/jobs">See all ${jobPictures.length} jobs with pictures</a></p>
${chips(CRAFTY_CATEGORIES.map(([id, n]) => [n, `#${id}`]))}</section>
${CRAFTY_CATEGORIES.map(hubSection).join("")}
<section class="wrap sband"><h2 class="serif">Don’t see your skill?</h2><p>Workers with any real skill can create a free profile.</p><a class="btn btn-green" href="/join">Create Free Profile <span aria-hidden="true">→</span></a></section>`;
  return page({
    path: "/services", title, description, body,
    jsonLd: [
      {
        "@context": "https://schema.org", "@type": "ItemList", name: title,
        itemListElement: tradePages.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: abs(`/services/${t.slug}`) })),
      },
      crumbs(trail),
    ],
  });
}

// ---------- /jobs ----------
export function jobsHub() {
  const names = [...new Set(jobPictures.map((j) => j.category))];
  const anchor = (n: string) => n.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const alt = (j: (typeof jobPictures)[number]) => `${j.name} in ${DFW.name}, TX: ${j.alt.charAt(0).toLowerCase()}${j.alt.slice(1)}`;
  const title = "All jobs, with pictures, in Dallas–Fort Worth | Crafty";
  const description = `${jobPictures.length} kinds of skilled work in Dallas–Fort Worth, each with a picture, from handyman and plumbing to tutoring and translation.`;
  const trail: [string, string][] = [["Home", "/"], ["All jobs", "/jobs"]];
  const jobCard = (j: (typeof jobPictures)[number]) =>
    `<a class="tcard" href="${j.page ? `/services/${j.page}` : "/request"}"><img src="/img/jobs/${j.id}-480.webp" alt="${esc(alt(j))}" title="${esc(j.title)}" width="480" height="360" loading="lazy" decoding="async"><b>${esc(j.title)}</b><span>${esc(j.caption)}</span><span><u>${j.page ? "See what it covers" : "Request a job"}</u></span></a>`;
  const body = `<div class="wrap">${crumbNav(trail)}</div>
<section class="wrap page-head"><h1 class="serif">Every job on Crafty, in pictures</h1>
<p class="sub">${esc(description)} Pictures are AI-generated illustrations, not real jobs or Crafty members.</p>
${chips(names.map((n) => [n, `#${anchor(n)}`]))}</section>
${names
  .map((n) => `<section class="wrap slist" id="${anchor(n)}"><h2 class="serif">${esc(n)}</h2>${grid(jobPictures.filter((j) => j.category === n).map(jobCard))}</section>`)
  .join("")}`;
  const gallery = {
    "@context": "https://schema.org", "@type": "CollectionPage", name: title, url: abs("/jobs"),
    associatedMedia: jobPictures.map(imageLd),
  };
  return page({ path: "/jobs", title, description, body, jsonLd: [gallery, crumbs(trail)] });
}

// ---------- /locations ----------
export function locationsHub() {
  const title = "Cities we serve in DFW, Austin and Houston | Crafty";
  const description = "Find local pros and worker profiles by city across Dallas–Fort Worth, Greater Austin and Greater Houston.";
  const trail: [string, string][] = [["Home", "/"], ["Cities", "/locations"]];
  const body = `<div class="wrap">${crumbNav(trail)}</div>
<section class="wrap page-head"><h1 class="serif">Cities in Dallas–Fort Worth, Austin and Houston</h1>
<p class="sub">Homeowner matching opens in Dallas–Fort Worth first. Workers in every city listed can create a free profile now.</p></section>
${metros
  .map(
    (m) => `<section class="wrap slist"><h2 class="serif"><a href="/locations/${m.slug}">${esc(m.name)}</a></h2>${chips(
      cities.filter((c) => c.metro === m.slug).map((c) => [c.name, `/locations/${c.slug}`]),
    )}</section>`,
  )
  .join("")}`;
  return page({ path: "/locations", title, description, body, jsonLd: [crumbs(trail)] });
}

const allByCategory = () =>
  CATS.map(([id, n]) => `<h3>${esc(n)}</h3>${chips(tradePages.filter((t) => t.cat === id).map((t) => [t.name, `/services/${t.slug}`]))}`).join("");

// ---------- /locations/<metro> ----------
const METRO_POPULAR: Record<string, string> = {
  "dallas-fort-worth": "handyman plumbing electrical hvac roofing painting moving cleaning",
  "austin-area": "handyman moving cleaning hvac landscaping painting fence pressure-washing",
  "houston-area": "hvac handyman roofing pressure-washing plumbing electrical moving tree",
};

export function metroPage(m: Metro) {
  const path = `/locations/${m.slug}`;
  const h1 = `Handyman and home services in ${m.name}`;
  const title = `Home services and local pros in ${m.name}, TX | Crafty`;
  const description = `Handyman, plumber, electrician, movers and more across ${m.name}. ${m.open ? "Request a job" : "Join the list"} or create a free worker profile.`;
  const trail: [string, string][] = [["Home", "/"], ["Cities", "/locations"], [m.name, path]];
  const [first, second] = metroIntro[m.slug];
  const popular = METRO_POPULAR[m.slug].split(" ").map(tradeById).filter((x): x is TradePage => !!x);
  const place: Place = m.open ? DFW : { slug: `${m.slug.replace(/-area$/, "")}-tx`, name: m.name };
  const body = `<div class="wrap">${crumbNav(trail)}</div>
<section class="wrap page-head"><h1 class="serif">${esc(h1)}</h1><p class="lead">${esc(first)}</p><p class="lead">${esc(second)}</p>
<div class="hero-btns"><a class="btn btn-orange btn-lg" href="/request">Request a job</a><a class="btn btn-ghost btn-lg" href="/join">Join as a worker</a></div></section>
<section class="wrap slist"><h2 class="serif">Popular services in the ${esc(m.short)}</h2>${grid(popular.map((t) => card(t, t.name, place)))}
<p class="fine">Pictures are AI-generated illustrations.</p></section>
<section class="wrap slist"><h2 class="serif">Cities</h2>${chips(cities.filter((c) => c.metro === m.slug).map((c) => [c.name, `/locations/${c.slug}`]))}
<h2 class="serif">All services</h2>${allByCategory()}</section>`;
  return page({ path, title, description, image: img(popular[0], "", place), body, jsonLd: [crumbs(trail)] });
}

// ---------- /locations/<city> ----------
export function cityPage(c: City) {
  const m = metros.find((x) => x.slug === c.metro)!;
  const path = `/locations/${c.slug}`;
  const title = `Handyman and home services in ${c.name}, TX | Crafty`;
  const popular = c.popular.map(tradeById).filter((x): x is TradePage => !!x);
  const names = popular.slice(0, 3).map((t) => t.name.toLowerCase()).join(", ");
  const description = `Local help in ${c.name}, TX: ${names} and more. ${m.open ? "Request a job" : "Join the list"}, or create a free worker profile with no lead fees.`;
  const trail: [string, string][] = [["Home", "/"], ["Cities", "/locations"], [m.name, `/locations/${m.slug}`], [c.name, path]];
  const faq: [string, string][] = [
    [
      `Can I hire a pro in ${c.name} through Crafty?`,
      m.open
        ? `Crafty is opening for homeowners in Dallas–Fort Worth first, including ${c.name}. Send a job request and describe what you need. ${EXAMPLES}`
        : `Homeowner matching opens in Dallas–Fort Worth first. A request from ${c.name} puts you on the list and shows us which trades to open next.`,
    ],
    [`I work in ${c.name}. How do I get jobs?`, "Create a free profile with your trade, ZIP code and photos of your work. There are no lead fees, and early workers get 6 months free."],
  ];
  const body = `<div class="wrap">${crumbNav(trail)}</div>
<section class="wrap page-head"><h1 class="serif">Handyman and home services in ${esc(c.name)}, TX</h1>
<p class="lead">${esc(c.intro)}</p><p class="lead">${esc(c.local)}</p>
<div class="hero-btns"><a class="btn btn-orange btn-lg" href="/request">Request a job in ${esc(c.name)}</a><a class="btn btn-ghost btn-lg" href="/join">Join as a worker</a></div>
<p class="fine">${esc(c.name)} is in ${esc(c.county)}, part of ${esc(m.name)}.</p></section>
<section class="wrap slist"><h2 class="serif">Often needed in ${esc(c.name)}</h2>${grid(popular.map((t) => card(t, `${headline(t)} in ${c.name}`, c)))}
<p class="fine">Pictures are AI-generated illustrations.</p></section>
<section class="wrap slist"><h2 class="serif">All services</h2>${allByCategory()}
<h2 class="serif">Other cities in the ${esc(m.short)}</h2>${chips(cities.filter((x) => x.metro === c.metro && x.slug !== c.slug).map((x) => [x.name, `/locations/${x.slug}`]))}</section>
${faqHtml(faq)}`;
  return page({
    path, title, description, image: img(popular[0], "", c), body,
    jsonLd: [
      {
        "@context": "https://schema.org", "@type": "Service", name: `Home services in ${c.name}, TX`, url: abs(path), provider: PROVIDER,
        areaServed: { "@type": "City", name: c.name, containedInPlace: { "@type": "State", name: "Texas" } },
      },
      crumbs(trail),
    ],
  });
}

// ---------- /how-it-works ----------
export function howItWorks() {
  const trail: [string, string][] = [["Home", "/"], ["How it works", "/how-it-works"]];
  const step = (n: string, d: string) => `<li><b>${n}</b><span>${d}</span></li>`;
  const body = `<div class="wrap">${crumbNav(trail)}</div>
<section class="wrap page-head"><h1 class="serif">How Crafty works in Dallas–Fort Worth</h1>
<p class="lead">Crafty connects homeowners with skilled workers, who talk to each other directly. ${EXAMPLES}</p></section>
<section class="wrap sblock">
  <div class="panel"><h2 class="serif">If you need a pro</h2><ol class="steps">${step("Describe the job", "A few words and a photo if you have one.")}${step("Compare pros", "Look at work photos, trade and area.")}${step("Talk directly", "Agree on the price and the time with the pro.")}</ol><a class="btn btn-orange" href="/request">Request a job</a></div>
  <div class="panel"><h2 class="serif">If you have a skill</h2><ol class="steps">${step("Create a free profile", "Your trades, where you work and photos.")}${step("Set your availability", "Say which days you are free.")}${step("Get contacted", "No lead fees. Early workers get 6 months free; Crafty takes 5% only on jobs completed through the app.")}</ol><a class="btn btn-green" href="/join">Create Free Profile</a></div>
</section>
${faqHtml([
  ["Does Crafty check licenses?", "Not yet. For plumbing, electrical, AC, locksmith, towing and other licensed work, ask to see the license and look it up on the state agency’s website."],
  ["What does it cost a homeowner to request a job?", "Sending a request is free. You agree on the price of the work with the pro."],
])}`;
  return page({
    path: "/how-it-works",
    title: "How Crafty works for homeowners and workers | Crafty",
    description: "Describe a job, compare work photos and talk to a local pro directly. Workers create a free profile with no lead fees.",
    body, jsonLd: [crumbs(trail)],
  });
}
