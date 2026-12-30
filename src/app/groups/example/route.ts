import { examplePage } from "@/lib/groups/page";

export const dynamic = "force-dynamic";

export function GET() {
  return examplePage();
}
