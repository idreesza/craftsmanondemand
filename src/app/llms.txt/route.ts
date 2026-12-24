import { site } from "@/lib/site";
import { tradePages } from "@/lib/seo/trades";
import { cities, metros } from "@/lib/seo/cities";

export const dynamic = "force-static";

export function GET() {
  const body = `# Crafty (CraftsmanOnDemand)
> Connects homeowners with local skilled workers, who talk to each other directly.
> Homeowner matching opens in Dallas-Fort Worth first. Profiles shown today are examples.

## For workers
Free profile, no lead fees, early workers get 6 months free. Sign up: ${site.domain}/join
## For homeowners
Request a job: ${site.domain}/request

## Services
${tradePages.map((t) => `- [${t.name}](${site.domain}/services/${t.slug}): ${t.blurb}`).join("\n")}

## Cities
${[...metros, ...cities].map((c) => `- [${c.name}](${site.domain}/locations/${c.slug})`).join("\n")}

## Contact
${site.supportEmail}
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
