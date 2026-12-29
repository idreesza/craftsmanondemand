import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { site } from "@/lib/site";
import { EMAIL_VERIFIED_POINTS } from "@/lib/points";

export const metadata: Metadata = {
  title: "Email verification",
  robots: { index: false, follow: false },
};

const messages = {
  ok: {
    title: "Your email is verified",
    body: `Thanks. Verifying your email earned you ${EMAIL_VERIFIED_POINTS} points.`,
  },
  invalid: {
    title: "This link didn't work",
    body: `It may have expired or been copied only in part. Write to ${site.supportEmail} and we'll help.`,
  },
  error: {
    title: "We couldn't verify your email just now",
    body: "Please click the button in your email again in a few minutes.",
  },
};

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const message = messages[status === "ok" || status === "error" ? status : "invalid"];

  return (
    <section className="py-14 sm:py-16">
      <Container className="max-w-2xl">
        <h1 className="font-display text-3xl font-extrabold text-ink">{message.title}</h1>
        <p className="mt-4 text-ink-soft">{message.body}</p>
      </Container>
    </section>
  );
}
