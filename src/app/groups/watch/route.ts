import { ownerPage } from "@/lib/groups/page";
import { ownerKey } from "@/lib/groups/server";

export const dynamic = "force-dynamic";

export function GET() {
  return ownerPage(ownerKey() !== null);
}
