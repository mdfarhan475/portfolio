import { db, ensureDbReady } from "@/db";
import { messages } from "@/db/schema";
import { requireAdminApi } from "@/lib/auth";
import { desc } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  await ensureDbReady();
  const rows = await db
    .select()
    .from(messages)
    .orderBy(desc(messages.createdAt));

  return NextResponse.json({ messages: rows });
}
