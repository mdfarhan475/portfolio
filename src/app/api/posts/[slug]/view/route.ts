import { db, ensureDbReady } from "@/db";
import { posts } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function POST(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    await ensureDbReady();
    const { slug } = await context.params;
    const [updated] = await db
      .update(posts)
      .set({ views: sql`${posts.views} + 1` })
      .where(eq(posts.slug, slug))
      .returning({ views: posts.views });

    if (!updated) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json({ views: updated.views });
  } catch {
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
