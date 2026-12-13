import { db, ensureDbReady } from "@/db";
import { timelineEntries } from "@/db/schema";
import { requireAdminApi } from "@/lib/auth";
import { mapTimeline } from "@/lib/data";
import { parseStringArray } from "@/lib/utils";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  try {
    await ensureDbReady();
    const { id } = await context.params;
    const entryId = Number(id);
    if (!Number.isInteger(entryId)) {
      return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
    }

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

    const [updated] = await db
      .update(timelineEntries)
      .set({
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
      })
      .where(eq(timelineEntries.id, entryId))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Entry not found" }, { status: 404 });
    }
    return NextResponse.json({ entry: mapTimeline(updated) });
  } catch (err) {
    console.error("Update timeline error:", err);
    return NextResponse.json(
      { error: "Failed to update timeline entry." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  await ensureDbReady();
  const { id } = await context.params;
  const entryId = Number(id);
  if (!Number.isInteger(entryId)) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  const [deleted] = await db
    .delete(timelineEntries)
    .where(eq(timelineEntries.id, entryId))
    .returning();
  if (!deleted) {
    return NextResponse.json({ error: "Entry not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
