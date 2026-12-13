import { db, ensureDbReady } from "@/db";
import { projects } from "@/db/schema";
import { requireAdminApi } from "@/lib/auth";
import { mapProject } from "@/lib/data";
import { parseStringArray, slugify } from "@/lib/utils";
import { asc, desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  await ensureDbReady();
  const rows = await db
    .select()
    .from(projects)
    .orderBy(asc(projects.sortOrder), desc(projects.createdAt));

  return NextResponse.json({ projects: rows.map(mapProject) });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  try {
    await ensureDbReady();
    const data = await request.json();
    const title = String(data.title ?? "").trim();
    if (!title) {
      return NextResponse.json(
        { error: "Project title is required." },
        { status: 400 }
      );
    }

    let slug = slugify(String(data.slug ?? "").trim() || title);
    if (!slug) slug = `project-${Date.now()}`;

    const [conflict] = await db
      .select({ id: projects.id })
      .from(projects)
      .where(eq(projects.slug, slug))
      .limit(1);
    if (conflict) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    const now = new Date().toISOString();
    const [created] = await db
      .insert(projects)
      .values({
        slug,
        title,
        summary: String(data.summary ?? "").trim(),
        description: String(data.description ?? "").trim(),
        architectureNotes: String(data.architectureNotes ?? "").trim(),
        challengesFaced: String(data.challengesFaced ?? "").trim(),
        tags: JSON.stringify(parseStringArray(data.tags)),
        liveUrl: String(data.liveUrl ?? "").trim(),
        githubUrl: String(data.githubUrl ?? "").trim(),
        coverImage: String(data.coverImage ?? "").trim() || "/images/project-1.svg",
        featured: Boolean(data.featured),
        published: data.published !== undefined ? Boolean(data.published) : true,
        views: 0,
        sortOrder: Number(data.sortOrder ?? 0) || 0,
        createdAt: now,
        updatedAt: now,
      })
      .returning();

    return NextResponse.json({ project: mapProject(created) }, { status: 201 });
  } catch (err) {
    console.error("Create project error:", err);
    return NextResponse.json(
      { error: "Failed to create project." },
      { status: 500 }
    );
  }
}
