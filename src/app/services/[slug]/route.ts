import { tradePage } from "@/lib/seo/render";
import { tradePages, tradeBySlug } from "@/lib/seo/trades";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => tradePages.map((t) => ({ slug: t.slug }));

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const t = tradeBySlug((await params).slug);
  return t ? tradePage(t) : new Response("Not found", { status: 404 });
}
