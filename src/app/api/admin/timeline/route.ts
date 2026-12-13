import { db, ensureDbReady } from "@/db";
import { timelineEntries } from "@/db/schema";
import { requireAdminApi } from "@/lib/auth";
import { mapTimeline } from "@/lib/data";
import { parseStringArray } from "@/lib/utils";
import { asc, desc } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  await ensureDbReady();
  const rows = await db
    .select()
    .from(timelineEntries)
    .orderBy(asc(timelineEntries.sortOrder), desc(timelineEntries.id));
  return NextResponse.json({ timeline: rows.map(mapTimeline) });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  try {
    await ensureDbReady();
    const data = await request.json();
    const title = String(data.title ?? "").trim();
    const organization = String(data.organization ?? "").trim();
    if (!title || !organization) {
      return NextResponse.json(
        { error: "Title and organization are required." },
        { status: 400 }
      );
    }

    const highlights = Array.isArray(data.highlights)
      ? data.highlights.map((h: unknown) => String(h).trim()).filter(Boolean)
      : String(data.highlights ?? "")
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean);

    const [created] = await db
      .insert(timelineEntries)
      .values({
        type: data.type === "education" ? "education" : "experience",
        title,
        organization,
        location: String(data.location ?? "").trim(),
        startDate: String(data.startDate ?? "").trim() || "2024",
        endDate: String(data.endDate ?? "").trim() || "Present",
        current: Boolean(data.current),
        summary: String(data.summary ?? "").trim(),
        highlights: JSON.stringify(highlights),
        tags: JSON.stringify(parseStringArray(data.tags)),
        sortOrder: Number(data.sortOrder ?? 0) || 0,
        createdAt: new Date().toISOString(),
      })
      .returning();

    return NextResponse.json(
      { entry: mapTimeline(created) },
      { status: 201 }
    );
  } catch (err) {
    console.error("Create timeline error:", err);
    return NextResponse.json(
      { error: "Failed to create timeline entry." },
      { status: 500 }
    );
  }
}
