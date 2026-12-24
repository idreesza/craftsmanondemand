import { servicesHub } from "@/lib/seo/render";

export const dynamic = "force-static";
export const GET = () => servicesHub();
