import { db, ensureDbReady } from "@/db";
import { posts } from "@/db/schema";
import { requireAdminApi } from "@/lib/auth";
import { mapPost } from "@/lib/data";
import { calculateReadingTime, parseStringArray, slugify } from "@/lib/utils";
import { desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  await ensureDbReady();
  const rows = await db.select().from(posts).orderBy(desc(posts.createdAt));
  return NextResponse.json({ posts: rows.map(mapPost) });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  try {
    await ensureDbReady();
    const data = await request.json();
    const title = String(data.title ?? "").trim();
    const content = String(data.content ?? "").trim();
    if (!title || !content) {
      return NextResponse.json(
        { error: "Title and Markdown content are required." },
        { status: 400 }
      );
    }

    let slug = slugify(String(data.slug ?? "").trim() || title);
    if (!slug) slug = `post-${Date.now()}`;

    const [conflict] = await db
      .select({ id: posts.id })
      .from(posts)
      .where(eq(posts.slug, slug))
      .limit(1);
    if (conflict) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    const now = new Date().toISOString();
    const [created] = await db
      .insert(posts)
      .values({
        slug,
        title,
        excerpt: String(data.excerpt ?? "").trim(),
        content,
        tags: JSON.stringify(parseStringArray(data.tags)),
        coverImage: String(data.coverImage ?? "").trim(),
        readingTimeMinutes: calculateReadingTime(content),
        published: data.published !== undefined ? Boolean(data.published) : true,
        views: 0,
        createdAt: now,
        updatedAt: now,
      })
      .returning();

    return NextResponse.json({ post: mapPost(created) }, { status: 201 });
  } catch (err) {
    console.error("Create post error:", err);
    return NextResponse.json(
      { error: "Failed to create post." },
      { status: 500 }
    );
  }
}
