// Picture and one-line description per trade, for the homepage and Find a pro (public/crafty.js).
import { tradePages } from "@/lib/seo/trades";
import { img, imgAlt } from "@/lib/seo/render";

export const dynamic = "force-static";

export function GET() {
  const info = Object.fromEntries(tradePages.map((t) => [t.id, [t.slug, t.blurb, imgAlt(t), img(t, "-480")]]));
  return new Response(`window.CRAFTY_INFO=${JSON.stringify(info)};`, {
    headers: { "content-type": "application/javascript; charset=utf-8" },
  });
}
