import { db, ensureDbReady } from "@/db";
import { projects } from "@/db/schema";
import { requireAdminApi } from "@/lib/auth";
import { mapProject } from "@/lib/data";
import { parseStringArray, slugify } from "@/lib/utils";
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
    const projectId = Number(id);
    if (!Number.isInteger(projectId)) {
      return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
    }

    const data = await request.json();
    const title = String(data.title ?? "").trim();
    if (!title) {
      return NextResponse.json(
        { error: "Project title is required." },
        { status: 400 }
      );
    }

    const slug = slugify(String(data.slug ?? "").trim() || title);

    const [updated] = await db
      .update(projects)
      .set({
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
        sortOrder: Number(data.sortOrder ?? 0) || 0,
        updatedAt: new Date().toISOString(),
      })
      .where(eq(projects.id, projectId))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    return NextResponse.json({ project: mapProject(updated) });
  } catch (err) {
    console.error("Update project error:", err);
    return NextResponse.json(
      { error: "Failed to update project." },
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
  const projectId = Number(id);
  if (!Number.isInteger(projectId)) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  const [deleted] = await db
    .delete(projects)
    .where(eq(projects.id, projectId))
    .returning();

  if (!deleted) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
