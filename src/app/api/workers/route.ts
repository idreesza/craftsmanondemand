import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { workerSignupSchema } from "@/lib/validation";
import { tradeSlugs } from "@/lib/trades";
import { isJoinLocale } from "@/lib/i18n/join";
import { notifyNewLead, sendWorkerWelcome, escapeHtml } from "@/lib/email";
import { createVerifyToken } from "@/lib/email-verify";
import { signLink } from "@/lib/reviews/rules";
import { secret } from "@/lib/reviews/server";
import { site } from "@/lib/site";

// Launch offer: everyone who signs up gets 6 months free.
const FREE_MONTHS = 6;

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = workerSignupSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid", issues: parsed.error.flatten() }, { status: 422 });
  }
  const data = parsed.data;

  const unknownTrade = data.trades.find((tr) => !tradeSlugs.has(tr.slug));
  if (unknownTrade) {
    return NextResponse.json({ error: "invalid", issues: { trades: ["Unknown skill"] } }, { status: 422 });
  }

  // Photos: only for trades the worker picked; per trade up to 2 regular, or one before + after pair.
  const picked = new Set(data.trades.map((tr) => tr.slug));
  const photos = (data.photos || []).filter((ph) => picked.has(ph.tradeSlug));
  for (const slug of picked) {
    const mine = photos.filter((ph) => ph.tradeSlug === slug);
    const reg = mine.filter((ph) => ph.kind === "REGULAR").length;
    const before = mine.filter((ph) => ph.kind === "BEFORE").length;
    const after = mine.filter((ph) => ph.kind === "AFTER").length;
    if (reg > 2 || before > 1 || after > 1 || before !== after || (reg > 0 && before > 0)) {
      return NextResponse.json({ error: "invalid", issues: { photos: ["Too many photos for one trade"] } }, { status: 422 });
    }
  }

  const phone = data.phone.replace(/^\+?1?(\d{10})$/, "+1$1");
  const now = new Date();
  const freeUntil = new Date(now);
  freeUntil.setMonth(freeUntil.getMonth() + FREE_MONTHS);

  try {
    const worker = await prisma.worker.create({
      data: {
        fullName: data.fullName,
        phone,
        email: data.email,
        locale: isJoinLocale(data.locale) ? data.locale : "en",
        zipcode: data.zipcode,
        radiusMiles: data.radiusMiles,
        customTalent: data.customTalent || null,
        freeUntil,
        agreedIndependentAt: now,
        agreedTermsAt: now,
        source: data.source || null,
        photos: photos.length
          ? { create: photos.map((ph, i) => ({ tradeSlug: ph.tradeSlug, kind: ph.kind, url: ph.url, position: i })) }
          : undefined,
        trades: {
          create: data.trades.map((tr) => ({
            tradeSlug: tr.slug,
            yearsExperience: tr.yearsExperience,
            pricingType: tr.pricingType,
            hourlyRateCents: tr.pricingType === "HOURLY" && tr.hourlyRate ? Math.round(tr.hourlyRate * 100) : null,
            minHours: tr.pricingType === "HOURLY" ? tr.minHours ?? null : null,
            flatPriceCents: tr.pricingType === "PER_JOB" && tr.flatPrice ? Math.round(tr.flatPrice * 100) : null,
          })),
        },
      },
    });

    await notifyNewLead(
      `New worker signup: ${data.fullName} (${data.zipcode})`,
      `<p><strong>${escapeHtml(data.fullName)}</strong> — ${escapeHtml(data.email)} / ${escapeHtml(phone)}</p>
       <p><strong>ZIP:</strong> ${data.zipcode} · ${data.radiusMiles} mi · ${escapeHtml(data.locale)}</p>
       <p><strong>Main trade:</strong> ${data.trades[0] ? escapeHtml(data.trades[0].slug) : "—"}</p>
       <p><strong>Work photos:</strong> ${photos.length}</p>
       <p><strong>Extra trades:</strong> ${data.trades.slice(1).map((tr) => escapeHtml(tr.slug)).join(", ") || "—"}</p>
       ${data.customTalent ? `<p><strong>Custom talent:</strong> ${escapeHtml(data.customTalent)}</p>` : ""}`
    );

    const token = createVerifyToken(worker.id, worker.email);
    // The worker's private key to their chats: kept by this browser and sent in the welcome email.
    const key = secret();
    const inbox = key ? signLink(key, "worker", worker.id, 365, worker.email) : null;
    await sendWorkerWelcome(
      worker.email,
      data.fullName,
      token ? `${site.domain}/api/verify-email?t=${encodeURIComponent(token)}` : null,
      `${site.domain}/pro/${worker.id}`,
      inbox ? `${site.domain}/chats#${inbox}` : undefined
    );

    return NextResponse.json({ id: worker.id, inbox }, { status: 201 });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return NextResponse.json({ error: "exists" }, { status: 409 });
    }
    console.error("Failed to save worker signup:", err);
    return NextResponse.json({ error: "server" }, { status: 500 });
  }
}
