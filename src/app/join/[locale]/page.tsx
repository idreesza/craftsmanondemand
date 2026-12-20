import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { WorkerSignupForm } from "@/components/WorkerSignupForm";
import { isJoinLocale, joinDicts, joinLocales, localeMeta } from "@/lib/i18n/join";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return joinLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isJoinLocale(locale)) return {};
  const dict = joinDicts[locale];
  const url = `${site.domain}/join/${locale}`;
  return {
    title: dict.title,
    description: dict.subtitle,
    alternates: {
      canonical: url,
      languages: Object.fromEntries(
        joinLocales.map((l) => [localeMeta[l].htmlLang, `${site.domain}/join/${l}`])
      ),
    },
    openGraph: { title: dict.title, description: dict.subtitle, url, siteName: site.name, type: "website" },
  };
}

export default async function JoinPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isJoinLocale(locale)) notFound();
  const dict = joinDicts[locale];
  const meta = localeMeta[locale];

  return (
    <section lang={meta.htmlLang} dir={meta.dir} className="py-12 sm:py-16">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="font-utility text-xs font-semibold uppercase tracking-[0.18em] text-steel-deep">
            {dict.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-4xl">{dict.title}</h1>
          <p className="mt-4 text-ink-soft">{dict.subtitle}</p>
          <p className="mt-6 inline-block -rotate-1 rounded-sm border-2 border-rust px-3 py-1.5 font-utility text-sm font-semibold uppercase tracking-wide text-rust">
            {dict.offer}
          </p>
        </div>
        <div className="rounded-sm border border-line bg-canvas-raised p-6 sm:p-8">
          <WorkerSignupForm locale={locale} dict={dict} />
        </div>
      </Container>
    </section>
  );
}
