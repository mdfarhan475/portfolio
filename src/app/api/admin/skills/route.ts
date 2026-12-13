import { db, ensureDbReady } from "@/db";
import { skills } from "@/db/schema";
import { requireAdminApi } from "@/lib/auth";
import { mapSkill } from "@/lib/data";
import { asc, desc } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  await ensureDbReady();
  const rows = await db
    .select()
    .from(skills)
    .orderBy(asc(skills.sortOrder), desc(skills.proficiency));
  return NextResponse.json({ skills: rows.map(mapSkill) });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  try {
    await ensureDbReady();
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

    const [created] = await db
      .insert(skills)
      .values({
        name,
        category,
        proficiency,
        yearsExperience: String(data.yearsExperience ?? "").trim() || "2+ yrs",
        sortOrder: Number(data.sortOrder ?? 0) || 0,
        createdAt: new Date().toISOString(),
      })
      .returning();

    return NextResponse.json({ skill: mapSkill(created) }, { status: 201 });
  } catch (err) {
    console.error("Create skill error:", err);
    return NextResponse.json(
      { error: "Failed to create skill." },
      { status: 500 }
    );
  }
}
