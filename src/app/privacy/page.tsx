import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy (Draft)",
  description: `Draft privacy policy for ${site.name}, pending attorney review.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <section className="py-14 sm:py-16">
      <Container className="max-w-2xl">
        <div className="mb-8 rounded-sm border border-rust/40 bg-rust/10 p-4 text-sm leading-relaxed text-rust-deep">
          <strong>Draft — not yet reviewed by an attorney.</strong> Replace this with a real
          privacy policy reviewed by counsel before collecting personal data at any meaningful
          scale, and before launching in any state with specific privacy-law requirements (e.g.
          Texas&apos;s data privacy and security act).
        </div>

        <h1 className="font-display text-3xl font-extrabold text-ink">Privacy Policy</h1>
        <p className="mt-4 text-ink-soft">
          When you submit a job request or craftsman application, {site.name} collects the
          information you provide directly — name, email, phone, zip code, and job or trade
          details — to contact you about your request and, for craftsmen, to evaluate your
          application.
        </p>
        <p className="mt-4 text-ink-soft">
          Workers have a page showing their first name and last initial, trades, work photos and
          reviews. You can message a worker there without an account: we keep your name and the
          messages, and your browser keeps a private key to the chat. You and the worker can review
          each other from a chat, and anyone can review a worker on their page without one. A rating
          counts more after a longer chat, and in full once both sides mark the job done. A
          review shows on the worker&apos;s page with the reviewer&apos;s first name and last
          initial. A worker&apos;s rating of a customer never shows on the site, and is visible to
          that worker and our team.
        </p>
        <p className="mt-4 text-ink-soft">
          Signed-up workers can use group chats for their trade and area. Your first name, last
          initial and messages there are visible to the other workers in that chat and to our team.
          We choose your chats from the ZIP code and trades you signed up with. You can delete your
          own messages from the chat; we keep a copy to handle complaints. If a worker reports a
          message, it can be hidden, and we can remove it or lock a worker out of group chats.
          Group chat messages may also be read by an automated AI watcher that flags cursing and
          rude or bad talk. For that, the message and the ones just before it are sent to our AI
          provider, Anthropic, without your name. The watcher writes a short note on what
          happened for our team. It never locks anyone out by itself. It also saves short notes on what
          workers find good or bad about the work and the site, written without names, contact details
          or quoted messages. Another AI step turns those notes into draft ideas for our questions and
          answers, surveys, site and blog. A person approves them before anything changes.
        </p>
        <p className="mt-4 text-ink-soft">
          We don&apos;t sell personal information to third parties. Information may be shared
          with service providers that help us operate the site (such as email delivery and
          hosting providers) solely to provide the service.
        </p>
        <p className="mt-4 text-ink-soft">
          To ask us to delete your information, email{" "}          <a href={`mailto:${site.supportEmail}`} className="text-rust hover:text-rust-deep">
            {site.supportEmail}
          </a>
          .
        </p>
      </Container>
    </section>
  );
}
