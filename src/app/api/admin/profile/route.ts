import { db, ensureDbReady } from "@/db";
import { siteProfile } from "@/db/schema";
import { requireAdminApi } from "@/lib/auth";
import { mapProfile } from "@/lib/data";
import { parseStringArray } from "@/lib/utils";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  await ensureDbReady();
  const [row] = await db.select().from(siteProfile).limit(1);
  return NextResponse.json({ profile: row ? mapProfile(row) : null });
}

export async function PUT(request: Request) {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  try {
    await ensureDbReady();
    const data = await request.json();
    const [existing] = await db.select().from(siteProfile).limit(1);

    const payload = {
      fullName: String(data.fullName ?? "").trim() || "Md Farhan Shariar Nirzon",
      headline: String(data.headline ?? "").trim(),
      typingRoles: JSON.stringify(parseStringArray(data.typingRoles)),
      bio: String(data.bio ?? "").trim(),
      location: String(data.location ?? "").trim(),
      email: String(data.email ?? "").trim(),
      githubUsername: String(data.githubUsername ?? "").trim() || "mdfarhan475",
      linkedinUrl: String(data.linkedinUrl ?? "").trim(),
      twitterUrl: String(data.twitterUrl ?? "").trim(),
      websiteUrl: String(data.websiteUrl ?? "").trim(),
      resumeSummary: String(data.resumeSummary ?? "").trim(),
      availableForWork: Boolean(data.availableForWork),
      updatedAt: new Date().toISOString(),
    };

    if (existing) {
      const [updated] = await db
        .update(siteProfile)
        .set(payload)
        .where(eq(siteProfile.id, existing.id))
        .returning();
      return NextResponse.json({ profile: mapProfile(updated) });
    }

    const [created] = await db
      .insert(siteProfile)
      .values(payload)
      .returning();
    return NextResponse.json({ profile: mapProfile(created) });
  } catch (err) {
    console.error("Update profile error:", err);
    return NextResponse.json(
      { error: "Failed to update profile." },
      { status: 500 }
    );
  }
}
