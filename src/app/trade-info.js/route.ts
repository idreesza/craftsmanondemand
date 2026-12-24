// Picture and one-line description per trade, for the homepage and Find a pro (public/crafty.js).
import { tradePages } from "@/lib/seo/trades";

export const dynamic = "force-static";

export function GET() {
  const info = Object.fromEntries(tradePages.map((t) => [t.id, [t.slug, t.blurb, t.alt]]));
  return new Response(`window.CRAFTY_INFO=${JSON.stringify(info)};`, {
    headers: { "content-type": "application/javascript; charset=utf-8" },
  });
}
