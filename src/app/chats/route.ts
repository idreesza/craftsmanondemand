import { inboxPage } from "@/lib/reviews/page";

export const dynamic = "force-dynamic";

export function GET() {
  return inboxPage();
}
