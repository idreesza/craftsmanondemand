import { chatPage } from "@/lib/reviews/page";

export const dynamic = "force-dynamic";

export function GET() {
  return chatPage(true);
}
