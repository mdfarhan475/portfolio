import { db, ensureDbReady } from "@/db";
import { skills } from "@/db/schema";
import { requireAdminApi } from "@/lib/auth";
import { mapSkill } from "@/lib/data";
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
    const skillId = Number(id);
    if (!Number.isInteger(skillId)) {
      return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
    }

    const data = await request.json();
    const name = String(data.name ?? "").trim();
    const category = String(data.category ?? "").trim() || "Backend";
    const proficiency = Math.min(
      100,
      Math.max(1, Number(data.proficiency ?? 80) || 80)
    );

    if (!name) {
      return NextResponse.json(
        { error: "Skill name is required." },
        { status: 400 }
      );
    }

    const [updated] = await db
      .update(skills)
      .set({
        name,
        category,
        proficiency,
        yearsExperience: String(data.yearsExperience ?? "").trim() || "2+ yrs",
        sortOrder: Number(data.sortOrder ?? 0) || 0,
      })
      .where(eq(skills.id, skillId))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Skill not found" }, { status: 404 });
    }
    return NextResponse.json({ skill: mapSkill(updated) });
  } catch (err) {
    console.error("Update skill error:", err);
    return NextResponse.json(
      { error: "Failed to update skill." },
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
  const skillId = Number(id);
  if (!Number.isInteger(skillId)) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  const [deleted] = await db
    .delete(skills)
    .where(eq(skills.id, skillId))
    .returning();
  if (!deleted) {
    return NextResponse.json({ error: "Skill not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
