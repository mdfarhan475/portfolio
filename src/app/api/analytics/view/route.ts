import { db, ensureDbReady } from "@/db";
import { siteAnalytics } from "@/db/schema";
import { sql } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function POST() {
  try {
    await ensureDbReady();
    const now = new Date().toISOString();
    await db
      .insert(siteAnalytics)
      .values({ key: "total_page_views", count: 1, updatedAt: now })
      .onConflictDoUpdate({
        target: siteAnalytics.key,
        set: {
          count: sql`${siteAnalytics.count} + 1`,
          updatedAt: now,
        },
      });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
