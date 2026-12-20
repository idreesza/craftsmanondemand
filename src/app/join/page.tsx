import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { pickLocaleFromHeader } from "@/lib/i18n/join";

// /join sends each visitor to the signup in their browser's language.
export default async function JoinRedirect() {
  const h = await headers();
  redirect(`/join/${pickLocaleFromHeader(h.get("accept-language"))}`);
}
