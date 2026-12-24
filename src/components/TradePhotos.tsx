"use client";

import { useState } from "react";
import { upload } from "@vercel/blob/client";

// Work photos for one trade at signup: regular photos (1 or 2), or one before-and-after pair.
// 360° before-and-after comes with the $10 plan (up to 3 photos) and the $50 plan (up to 20:
// 10 before and 10 after), which aren't open yet, so it shows as coming soon.

export type PhotoStyle = "regular" | "before_after";
export type TradePhotoState = { style: PhotoStyle; regular: string[]; before?: string; after?: string };
export const emptyPhotos = (): TradePhotoState => ({ style: "regular", regular: [] });

const T = {
  en: {
    title: "Show your work",
    hint: "Profiles without work photos stay hidden from homeowner search until you add some.",
    regular: "Regular photos",
    regularHint: "1 or 2 photos of finished jobs",
    ba: "Before & after",
    baHint: "Homeowners slide between how it was and how it ended",
    pano: "360° before & after",
    panoHint: "Comes with the $10 plan (up to 3 photos) and the $50 plan (up to 20). Opening soon.",
    add: "Add photos",
    before: "Before photo",
    after: "After photo",
    uploading: "Uploading…",
    failed: "That photo didn't upload. Try a JPG or PNG under 10 MB.",
    remove: "Remove",
  },
  es: {
    title: "Muestra tu trabajo",
    hint: "Los perfiles sin fotos de trabajo no aparecen en las búsquedas hasta que agregues algunas.",
    regular: "Fotos normales",
    regularHint: "1 o 2 fotos de trabajos terminados",
    ba: "Antes y después",
    baHint: "Los clientes deslizan para ver cómo estaba y cómo quedó",
    pano: "Antes y después en 360°",
    panoHint: "Incluido en el plan de $10 (hasta 3 fotos) y el de $50 (hasta 20). Muy pronto.",
    add: "Agregar fotos",
    before: "Foto de antes",
    after: "Foto de después",
    uploading: "Subiendo…",
    failed: "No se pudo subir la foto. Prueba con JPG o PNG de menos de 10 MB.",
    remove: "Quitar",
  },
};

async function send(file: File, slug: string) {
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 5) || "jpg";
  const blob = await upload(`work-photos/${slug}/photo.${ext}`, file, {
    access: "public",
    handleUploadUrl: "/api/photos/upload",
    contentType: file.type || undefined,
  });
  return blob.url;
}

export function TradePhotos({
  slug,
  locale,
  value,
  onChange,
}: {
  slug: string;
  locale: string;
  value: TradePhotoState;
  onChange: (v: TradePhotoState) => void;
}) {
  const t = locale === "es" ? T.es : T.en;
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function run(fn: () => Promise<void>) {
    setBusy(true);
    setErr(null);
    try {
      await fn();
    } catch {
      setErr(t.failed);
    } finally {
      setBusy(false);
    }
  }

  const name = `style-${slug}`;
  const box = "rounded-sm border px-2.5 py-2 text-sm text-start";
  return (
    <fieldset className="mt-3 border-t border-line pt-3">
      <legend className="text-sm font-medium text-ink">{t.title}</legend>
      <p className="text-xs text-ink-soft">{t.hint}</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-3">
        {(["regular", "before_after"] as const).map((s) => (
          <label key={s} className={`${box} cursor-pointer ${value.style === s ? "border-rust" : "border-line"}`}>
            <input
              type="radio"
              name={name}
              className="me-1.5"
              checked={value.style === s}
              onChange={() => onChange({ ...value, style: s })}
            />
            <b>{s === "regular" ? t.regular : t.ba}</b>
            <span className="block text-xs text-ink-soft">{s === "regular" ? t.regularHint : t.baHint}</span>
          </label>
        ))}
        <label className={`${box} border-dashed border-line opacity-70`}>
          <input type="radio" name={name} className="me-1.5" disabled />
          <b>{t.pano}</b>
          <span className="block text-xs text-ink-soft">{t.panoHint}</span>
        </label>
      </div>

      {value.style === "regular" ? (
        <div className="mt-2">
          <label className="text-sm text-ink">
            {t.add} ({value.regular.length}/2)
            <input
              type="file"
              accept="image/*"
              multiple
              disabled={busy || value.regular.length >= 2}
              className="mt-1 block text-sm"
              onChange={(e) => {
                const files = [...(e.target.files || [])].slice(0, 2 - value.regular.length);
                e.target.value = "";
                run(async () => {
                  const urls: string[] = [];
                  for (const f of files) urls.push(await send(f, slug));
                  onChange({ ...value, regular: [...value.regular, ...urls].slice(0, 2) });
                });
              }}
            />
          </label>
          <div className="mt-2 flex gap-2">
            {value.regular.map((u) => (
              <figure key={u} className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={u} alt="" className="h-20 w-20 rounded-sm object-cover" />
                <button
                  type="button"
                  className="mt-1 text-xs underline"
                  onClick={() => onChange({ ...value, regular: value.regular.filter((x) => x !== u) })}
                >
                  {t.remove}
                </button>
              </figure>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          {(["before", "after"] as const).map((k) => (
            <label key={k} className="text-sm text-ink">
              {k === "before" ? t.before : t.after}
              <input
                type="file"
                accept="image/*"
                disabled={busy}
                className="mt-1 block text-sm"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  e.target.value = "";
                  if (f) run(async () => onChange({ ...value, [k]: await send(f, slug) }));
                }}
              />
              {value[k] && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={value[k]} alt="" className="mt-2 h-24 w-full rounded-sm object-cover" />
              )}
            </label>
          ))}
        </div>
      )}
      {busy && <p className="mt-1 text-xs text-ink-soft">{t.uploading}</p>}
      {err && <p className="mt-1 text-xs text-rust">{err}</p>}
    </fieldset>
  );
}

export type PhotoRow = { tradeSlug: string; kind: "REGULAR" | "BEFORE" | "AFTER"; url: string };

/** Flattens the form state into the rows the signup API saves. */
export function photoRows(slug: string, v: TradePhotoState | undefined): PhotoRow[] {
  if (!v) return [];
  if (v.style === "regular") return v.regular.map((url): PhotoRow => ({ tradeSlug: slug, kind: "REGULAR", url }));
  const rows: PhotoRow[] = [];
  if (v.before && v.after) {
    rows.push({ tradeSlug: slug, kind: "BEFORE", url: v.before });
    rows.push({ tradeSlug: slug, kind: "AFTER", url: v.after });
  }
  return rows;
}
