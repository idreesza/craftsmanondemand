import { prisma } from "@/lib/prisma";
import { trades, tradeName } from "@/lib/trades";
import { message, profilePage, type Profile } from "@/lib/reviews/page";

export const dynamic = "force-dynamic";

const nameOf = (slug: string) => {
  const t = trades.find((tr) => tr.slug === slug);
  return t ? tradeName(t, "en") : slug;
};

// Shows the layout without a real person behind it. It has no reviews, because none are made up.
const EXAMPLE: Profile = {
  id: "example",
  name: "Example Worker",
  trades: ["Plumber", "Handyman"],
  about: "This is where a worker’s own words about their work appear.",
  emailVerified: false,
  photos: [],
  reviews: [],
  example: true,
};

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (id === "example") return profilePage(EXAMPLE);
  try {
    // Only what a visitor may see: no phone, email, address or ZIP.
    const worker = await prisma.worker.findUnique({
      where: { id },
      select: {
        id: true,
        fullName: true,
        customTalent: true,
        emailVerifiedAt: true,
        trades: { select: { tradeSlug: true }, orderBy: { createdAt: "asc" } },
        photos: { select: { url: true, kind: true, tradeSlug: true }, orderBy: { position: "asc" } },
        reviews: {
          where: { hiddenAt: null },
          orderBy: { createdAt: "desc" },
          take: 100,
          select: {
            id: true, customerName: true, rating: true, comment: true, createdAt: true,
            onTime: true, protectiveGear: true, rightTools: true, organized: true,
            conversation: {
              select: { customerDoneAt: true, workerDoneAt: true, messages: { select: { fromWorker: true }, take: 500 } },
            },
          },
        },
      },
    });
    if (!worker) return message("Page not found", "There is no worker at this address.", 404);
    return profilePage({
      id: worker.id,
      name: worker.fullName,
      trades: worker.trades.map((t) => nameOf(t.tradeSlug)),
      about: worker.customTalent,
      emailVerified: Boolean(worker.emailVerifiedAt),
      photos: worker.photos.map((p) => ({
        url: p.url,
        label: `${nameOf(p.tradeSlug)}${p.kind === "BEFORE" ? ", before" : p.kind === "AFTER" ? ", after" : ""}`,
      })),
      reviews: worker.reviews,
    });
  } catch (err) {
    console.error("Failed to load worker page:", err);
    return message("This page didn’t load", "Please try again in a few minutes.", 500);
  }
}
