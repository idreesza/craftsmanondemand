import { NextRequest, NextResponse } from "next/server";
import { areaForZip, room } from "@/lib/groups/rooms";

/** Which chat a ZIP code and trade group lead to. Reads no database; the example page uses it. */
export function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const area = areaForZip(q.get("zip") || "");
  const found = area ? room(`${q.get("group")}.${area}`) : null;
  return found
    ? NextResponse.json({ name: found.name })
    : NextResponse.json({ error: "Please enter a US ZIP code." }, { status: 422 });
}
