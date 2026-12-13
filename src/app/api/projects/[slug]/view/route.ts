import { db, ensureDbReady } from "@/db";
import { projects } from "@/db/schema";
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
      .update(projects)
      .set({ views: sql`${projects.views} + 1` })
      .where(eq(projects.slug, slug))
      .returning({ views: projects.views });

    if (!updated) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json({ views: updated.views });
  } catch {
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
