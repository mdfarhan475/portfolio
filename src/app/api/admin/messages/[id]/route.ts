import { db, ensureDbReady } from "@/db";
import { messages } from "@/db/schema";
import { requireAdminApi } from "@/lib/auth";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  await ensureDbReady();
  const { id } = await context.params;
  const messageId = Number(id);
  if (!Number.isInteger(messageId)) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  const data = await request.json();
  const [updated] = await db
    .update(messages)
    .set({ isRead: Boolean(data.isRead) })
    .where(eq(messages.id, messageId))
    .returning();

  if (!updated) {
    return NextResponse.json({ error: "Message not found" }, { status: 404 });
  }

  return NextResponse.json({ message: updated });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  await ensureDbReady();
  const { id } = await context.params;
  const messageId = Number(id);
  if (!Number.isInteger(messageId)) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  const [deleted] = await db
    .delete(messages)
    .where(eq(messages.id, messageId))
    .returning();
  if (!deleted) {
    return NextResponse.json({ error: "Message not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
