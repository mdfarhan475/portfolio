import { db, ensureDbReady } from "@/db";
import { posts } from "@/db/schema";
import { requireAdminApi } from "@/lib/auth";
import { mapPost } from "@/lib/data";
import { calculateReadingTime, parseStringArray, slugify } from "@/lib/utils";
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
    const postId = Number(id);
    if (!Number.isInteger(postId)) {
      return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
    }

    const data = await request.json();
    const title = String(data.title ?? "").trim();
    const content = String(data.content ?? "").trim();
    if (!title || !content) {
      return NextResponse.json(
        { error: "Title and Markdown content are required." },
        { status: 400 }
      );
    }

    const slug = slugify(String(data.slug ?? "").trim() || title);

    const [updated] = await db
      .update(posts)
      .set({
        slug,
        title,
        excerpt: String(data.excerpt ?? "").trim(),
        content,
        tags: JSON.stringify(parseStringArray(data.tags)),
        coverImage: String(data.coverImage ?? "").trim(),
        readingTimeMinutes: calculateReadingTime(content),
        published: data.published !== undefined ? Boolean(data.published) : true,
        updatedAt: new Date().toISOString(),
      })
      .where(eq(posts.id, postId))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    return NextResponse.json({ post: mapPost(updated) });
  } catch (err) {
    console.error("Update post error:", err);
    return NextResponse.json(
      { error: "Failed to update post." },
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
  const postId = Number(id);
  if (!Number.isInteger(postId)) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  const [deleted] = await db
    .delete(posts)
    .where(eq(posts.id, postId))
    .returning();

  if (!deleted) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
