import { groupsPage } from "@/lib/groups/page";

export const dynamic = "force-dynamic";

export function GET() {
  return groupsPage(process.env.VERCEL_ENV === "preview");
}
