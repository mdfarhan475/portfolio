import { db, ensureDbReady } from "@/db";
import { messages } from "@/db/schema";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    await ensureDbReady();
    const data = await request.json();

    // Optional honeypot field
    if (data.companyWebsite) {
      return NextResponse.json({ ok: true }, { status: 201 });
    }

    const name = String(data.name ?? "").trim();
    const email = String(data.email ?? "").trim();
    const subject = String(data.subject ?? "").trim();
    const body = String(data.body ?? "").trim();

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { error: "Please enter your name (2–100 characters)." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (subject.length < 3 || subject.length > 160) {
      return NextResponse.json(
        { error: "Please enter a subject (3–160 characters)." },
        { status: 400 }
      );
    }

    if (body.length < 10 || body.length > 5000) {
      return NextResponse.json(
        { error: "Please enter a message (10–5000 characters)." },
        { status: 400 }
      );
    }

    const [created] = await db
      .insert(messages)
      .values({
        name,
        email,
        subject,
        body,
        isRead: false,
        createdAt: new Date().toISOString(),
      })
      .returning();

    return NextResponse.json(
      { ok: true, id: created.id },
      { status: 201 }
    );
  } catch (err) {
    console.error("Contact submission error:", err);
    return NextResponse.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 }
    );
  }
}
