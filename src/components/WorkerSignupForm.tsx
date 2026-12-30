"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { trades, tradeGroups, tradeName, type Trade } from "@/lib/trades";
import { joinLocales, localeMeta, type JoinDict, type JoinLocale } from "@/lib/i18n/join";
import { TradePhotos, emptyPhotos, photoRows, type TradePhotoState } from "@/components/TradePhotos";

type Pricing = {
  yearsExperience: string;
  pricingType: "HOURLY" | "PER_JOB";
  hourlyRate: string;
  minHours: string;
  flatPrice: string;
};

type Status = "idle" | "submitting" | "success" | "error";

const RADIUS_OPTIONS = [5, 10, 15];
const inputClass =
  "mt-1.5 w-full rounded-sm border border-line bg-canvas px-3 py-2.5 text-sm text-ink focus:border-steel";

const emptyPricing = (): Pricing => ({
  yearsExperience: "",
  pricingType: "HOURLY",
  hourlyRate: "",
  minHours: "",
  flatPrice: "",
});

export function WorkerSignupForm({ locale, dict }: { locale: JoinLocale; dict: JoinDict }) {
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [mine, setMine] = useState<{ id: string; inbox: string | null } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [selected, setSelected] = useState<Record<string, Pricing>>({});
  const [photos, setPhotos] = useState<Record<string, TradePhotoState>>({});
  const [customTalent, setCustomTalent] = useState("");
  const [query, setQuery] = useState("");
  const [zipcode, setZipcode] = useState("");
  const [radiusMiles, setRadiusMiles] = useState(15);
  const [agreeIndependent, setAgreeIndependent] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return trades;
    return trades.filter((tr) => tr.en.toLowerCase().includes(q) || tr.es.toLowerCase().includes(q));
  }, [query]);

  // Up to 5 trades, kept in the order the worker picked them: the first is their main trade.
  const MAX_TRADES = 5;
  const selectedTrades = Object.keys(selected)
    .map((slug) => trades.find((tr) => tr.slug === slug))
    .filter((tr): tr is Trade => Boolean(tr));

  function toggle(tr: Trade) {
    setSelected((prev) => {
      const next = { ...prev };
      if (next[tr.slug]) delete next[tr.slug];
      else if (Object.keys(prev).length >= MAX_TRADES) return prev;
      else next[tr.slug] = emptyPricing();
      return next;
    });
  }

  function updatePricing(slug: string, patch: Partial<Pricing>) {
    setSelected((prev) => ({ ...prev, [slug]: { ...prev[slug], ...patch } }));
  }

  function stepIsValid(s: number): boolean {
    if (s === 0) return fullName.trim().length >= 2 && /\d{10}/.test(phone.replace(/\D/g, "").slice(-10)) && /.+@.+\..+/.test(email);
    if (s === 1) {
      if (selectedTrades.length === 0 && customTalent.trim().length < 3) return false;
      return selectedTrades.every((tr) => {
        const p = selected[tr.slug];
        return p.pricingType === "HOURLY" ? Number(p.hourlyRate) > 0 : Number(p.flatPrice) > 0;
      });
    }
    if (s === 2) return /^\d{5}$/.test(zipcode);
    return agreeIndependent && agreeTerms;
  }

  function goNext() {
    if (!stepIsValid(step)) {
      setError(step === 1 ? dict.pickTrade : dict.errorRequired);
      return;
    }
    setError(null);
    setStep((s) => s + 1);
  }

  async function submit() {
    if (!stepIsValid(3)) {
      setError(dict.errorRequired);
      return;
    }
    setStatus("submitting");
    setError(null);
    const source = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("src") ?? undefined : undefined;
    try {
      const res = await fetch("/api/workers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          locale,
          zipcode,
          radiusMiles,
          customTalent,
          agreeIndependent,
          agreeTerms,
          source,
          photos: selectedTrades.flatMap((tr) => photoRows(tr.slug, photos[tr.slug])),
          trades: selectedTrades.map((tr) => {
            const p = selected[tr.slug];
            return {
              slug: tr.slug,
              yearsExperience: Number(p.yearsExperience) || 0,
              pricingType: p.pricingType,
              hourlyRate: p.pricingType === "HOURLY" ? Number(p.hourlyRate) : undefined,
              minHours: p.pricingType === "HOURLY" && p.minHours ? Number(p.minHours) : undefined,
              flatPrice: p.pricingType === "PER_JOB" ? Number(p.flatPrice) : undefined,
            };
          }),
        }),
      });
      if (!res.ok) {
        setStatus("error");
        setError(dict.errorGeneric);
        return;
      }
      const saved = (await res.json().catch(() => null)) as { id: string; inbox: string | null } | null;
      if (saved) {
        setMine(saved);
        // Lets this browser show the worker their new messages.
        try {
          if (saved.inbox) localStorage.setItem("crafty_worker", JSON.stringify(saved.inbox));
        } catch {}
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setError(dict.errorGeneric);
    }
  }

  if (status === "success") {
    return (
      <div>
        <p className="font-utility text-xs uppercase tracking-[0.16em] text-steel-deep">✓</p>
        <h2 className="mt-2 font-display text-2xl font-bold text-ink">{dict.successTitle}</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{dict.successBody}</p>
        {mine && (
          <p className="mt-4 flex flex-wrap gap-4 text-sm font-semibold" dir="ltr">
            <a className="underline" href={`/pro/${mine.id}`}>Your public page</a>
            {mine.inbox && (
              <a className="underline" href={`/chats#${mine.inbox}`}>Your messages</a>
            )}
            {mine.inbox && (
              <a className="underline" href="/groups">Group chats</a>
            )}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <nav aria-label={dict.language} className="flex flex-wrap gap-2">
        {joinLocales.map((l) => (
          <Link
            key={l}
            href={`/join/${l}`}
            lang={localeMeta[l].htmlLang}
            aria-current={l === locale ? "page" : undefined}
            className={`rounded-sm border px-2.5 py-1 text-xs ${
              l === locale ? "border-steel bg-steel text-canvas" : "border-line text-ink-soft hover:border-steel"
            }`}
          >
            {localeMeta[l].label}
          </Link>
        ))}
      </nav>

      <ol className="flex gap-2 font-utility text-[11px] uppercase tracking-wide">
        {dict.steps.map((label, i) => (
          <li
            key={label}
            className={`flex-1 border-t-2 pt-1.5 ${i <= step ? "border-rust text-ink" : "border-line text-ink-soft"}`}
          >
            {i + 1}. {label}
          </li>
        ))}
      </ol>

      {step === 0 && (
        <div className="space-y-4">
          <Field label={dict.fullName} value={fullName} onChange={setFullName} autoComplete="name" />
          <Field label={dict.phone} value={phone} onChange={setPhone} type="tel" autoComplete="tel" dir="ltr" />
          <Field label={dict.email} value={email} onChange={setEmail} type="email" autoComplete="email" dir="ltr" />
        </div>
      )}

      {step === 1 && (
        <div className="space-y-4">
          <p className="text-sm font-medium text-ink">{dict.chooseTrades}</p>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={dict.searchTrades}
            className={inputClass}
          />
          <div className="max-h-72 space-y-4 overflow-y-auto pe-1">
            {tradeGroups.map((g) => {
              const items = filtered.filter((tr) => tr.group === g);
              if (items.length === 0) return null;
              return (
                <fieldset key={g}>
                  <legend className="font-utility text-[11px] uppercase tracking-wide text-steel-deep">
                    {dict.groups[g]}
                  </legend>
                  {dict.groupHints?.[g] && (
                    <p className="mt-0.5 text-xs text-ink-soft">{dict.groupHints[g]}</p>
                  )}
                  <div className="mt-1.5 flex flex-wrap gap-2">
                    {items.map((tr) => {
                      const on = Boolean(selected[tr.slug]);
                      return (
                        <button
                          key={tr.slug}
                          type="button"
                          onClick={() => toggle(tr)}
                          aria-pressed={on}
                          className={`rounded-sm border px-2.5 py-1.5 text-sm ${
                            on ? "border-rust bg-rust text-canvas" : "border-line text-ink hover:border-steel"
                          }`}
                        >
                          {tradeName(tr, locale)}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              );
            })}
          </div>

          {selectedTrades.length > 0 && (
            <div className="space-y-3">
              <p className="font-utility text-[11px] uppercase tracking-wide text-ink-soft">
                {selectedTrades.length} {dict.selected}
              </p>
              {selectedTrades.map((tr) => {
                const p = selected[tr.slug];
                return (
                  <div key={tr.slug} className="rounded-sm border border-line bg-canvas p-3">
                    <p className="font-semibold text-ink">{tradeName(tr, locale)}</p>
                    {tr.license !== "none" && <p className="mt-1 text-xs text-brass">{dict.licenseNote}</p>}
                    <div className="mt-2 grid gap-3 sm:grid-cols-2">
                      <Field
                        label={dict.years}
                        value={p.yearsExperience}
                        onChange={(v) => updatePricing(tr.slug, { yearsExperience: v })}
                        type="number"
                        min={0}
                      />
                      <div>
                        <span className="block text-sm font-medium text-ink">{dict.pricing}</span>
                        <div className="mt-1.5 flex gap-2">
                          {(["HOURLY", "PER_JOB"] as const).map((pt) => (
                            <button
                              key={pt}
                              type="button"
                              onClick={() => updatePricing(tr.slug, { pricingType: pt })}
                              aria-pressed={p.pricingType === pt}
                              className={`flex-1 rounded-sm border px-2 py-2 text-sm ${
                                p.pricingType === pt ? "border-steel bg-steel text-canvas" : "border-line text-ink"
                              }`}
                            >
                              {pt === "HOURLY" ? dict.perHour : dict.perJob}
                            </button>
                          ))}
                        </div>
                      </div>
                      {p.pricingType === "HOURLY" ? (
                        <>
                          <Field
                            label={dict.hourlyRate}
                            value={p.hourlyRate}
                            onChange={(v) => updatePricing(tr.slug, { hourlyRate: v })}
                            type="number"
                            min={1}
                          />
                          <Field
                            label={dict.minHours}
                            value={p.minHours}
                            onChange={(v) => updatePricing(tr.slug, { minHours: v })}
                            type="number"
                            min={1}
                          />
                        </>
                      ) : (
                        <Field
                          label={dict.flatPrice}
                          value={p.flatPrice}
                          onChange={(v) => updatePricing(tr.slug, { flatPrice: v })}
                          type="number"
                          min={1}
                        />
                      )}
                    </div>
                    <TradePhotos
                      slug={tr.slug}
                      locale={locale}
                      value={photos[tr.slug] ?? emptyPhotos()}
                      onChange={(v) => setPhotos((prev) => ({ ...prev, [tr.slug]: v }))}
                    />
                  </div>
                );
              })}
            </div>
          )}

          <div>
            <label htmlFor="customTalent" className="block text-sm font-medium text-ink">
              {dict.customTalent}
            </label>
            <textarea
              id="customTalent"
              rows={2}
              value={customTalent}
              onChange={(e) => setCustomTalent(e.target.value)}
              placeholder={dict.customTalentHint}
              className={inputClass}
            />
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <Field
            label={dict.zip}
            value={zipcode}
            onChange={(v) => setZipcode(v.replace(/\D/g, "").slice(0, 5))}
            inputMode="numeric"
            autoComplete="postal-code"
            dir="ltr"
          />
          <div>
            <span className="block text-sm font-medium text-ink">{dict.radius}</span>
            <div className="mt-1.5 flex gap-2">
              {RADIUS_OPTIONS.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRadiusMiles(r)}
                  aria-pressed={radiusMiles === r}
                  className={`flex-1 rounded-sm border px-2 py-2 text-sm ${
                    radiusMiles === r ? "border-steel bg-steel text-canvas" : "border-line text-ink"
                  }`}
                >
                  {r} {dict.miles}
                </button>
              ))}
            </div>
            <p className="mt-1.5 text-xs text-ink-soft">{dict.radiusHint}</p>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-3">
          <Check checked={agreeIndependent} onChange={setAgreeIndependent} label={dict.agreeIndependent} />
          <Check checked={agreeTerms} onChange={setAgreeTerms} label={dict.agreeTerms} />
        </div>
      )}

      {error && (
        <p role="alert" className="rounded-sm border border-rust/40 bg-rust/10 px-3 py-2 text-sm text-rust-deep">
          {error}
        </p>
      )}

      <div className="flex gap-3">
        {step > 0 && (
          <button
            type="button"
            onClick={() => {
              setError(null);
              setStep((s) => s - 1);
            }}
            className="rounded-sm border border-line px-5 py-3 text-sm font-semibold text-ink"
          >
            {dict.back}
          </button>
        )}
        {step < 3 ? (
          <button
            type="button"
            onClick={goNext}
            className="flex-1 rounded-sm bg-steel px-5 py-3 text-sm font-semibold text-canvas hover:bg-steel-deep"
          >
            {dict.next}
          </button>
        ) : (
          <button
            type="button"
            onClick={submit}
            disabled={status === "submitting"}
            className="flex-1 rounded-sm bg-rust px-5 py-3 text-sm font-semibold text-canvas hover:bg-rust-deep disabled:opacity-60"
          >
            {status === "submitting" ? dict.submitting : dict.submit}
          </button>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  ...rest
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange">) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-ink">{label}</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} className={inputClass} {...rest} />
    </label>
  );
}

function Check({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="flex items-start gap-3 text-sm text-ink">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 accent-steel"
      />
      <span>{label}</span>
    </label>
  );
}
