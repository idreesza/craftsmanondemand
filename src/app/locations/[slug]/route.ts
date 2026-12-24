import { cityPage, metroPage } from "@/lib/seo/render";
import { cities, metros, cityBySlug, metroBySlug } from "@/lib/seo/cities";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => [...metros, ...cities].map((x) => ({ slug: x.slug }));

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = metroBySlug(slug);
  if (m) return metroPage(m);
  const c = cityBySlug(slug);
  return c ? cityPage(c) : new Response("Not found", { status: 404 });
}
