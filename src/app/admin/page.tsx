import React from "react";
import { redirect } from "next/navigation";
import { db, ensureDbReady } from "@/db";
import {
  messages,
  posts,
  projects,
  siteProfile,
  skills,
  timelineEntries,
} from "@/db/schema";
import { getSession } from "@/lib/auth";
import {
  getAdminAnalytics,
  mapPost,
  mapProfile,
  mapProject,
  mapSkill,
  mapTimeline,
} from "@/lib/data";
import { asc, desc } from "drizzle-orm";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    redirect("/admin/login");
  }

  await ensureDbReady();

  const [
    analytics,
    projectRows,
    postRows,
    skillRows,
    timelineRows,
    messageRows,
    profileRows,
  ] = await Promise.all([
    getAdminAnalytics(),
    db
      .select()
      .from(projects)
      .orderBy(asc(projects.sortOrder), desc(projects.createdAt)),
    db.select().from(posts).orderBy(desc(posts.createdAt)),
    db
      .select()
      .from(skills)
      .orderBy(asc(skills.sortOrder), desc(skills.proficiency)),
    db
      .select()
      .from(timelineEntries)
      .orderBy(asc(timelineEntries.sortOrder), desc(timelineEntries.id)),
    db.select().from(messages).orderBy(desc(messages.createdAt)),
    db.select().from(siteProfile).limit(1),
  ]);

  return (
    <AdminDashboardClient
      user={session}
      initialAnalytics={analytics}
      initialProjects={projectRows.map(mapProject)}
      initialPosts={postRows.map(mapPost)}
      initialSkills={skillRows.map(mapSkill)}
      initialTimeline={timelineRows.map(mapTimeline)}
      initialMessages={messageRows}
      initialProfile={profileRows[0] ? mapProfile(profileRows[0]) : null}
    />
  );
}
