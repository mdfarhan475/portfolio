import { db, ensureDbReady } from "@/db";
import {
  messages,
  posts,
  projects,
  siteAnalytics,
  siteProfile,
  skills,
  timelineEntries,
  type PostRow,
  type ProjectRow,
  type SiteProfileRow,
  type SkillRow,
  type TimelineEntryRow,
} from "@/db/schema";
import { parseStringArray } from "@/lib/utils";
import { asc, desc, eq } from "drizzle-orm";

export interface SiteProfile {
  id: number;
  fullName: string;
  headline: string;
  typingRoles: string[];
  bio: string;
  location: string;
  email: string;
  githubUsername: string;
  linkedinUrl: string;
  twitterUrl: string;
  websiteUrl: string;
  resumeSummary: string;
  availableForWork: boolean;
  updatedAt: string;
}

export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  summary: string;
  description: string;
  architectureNotes: string;
  challengesFaced: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  coverImage: string;
  featured: boolean;
  published: boolean;
  views: number;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface PostItem {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  tags: string[];
  coverImage: string;
  readingTimeMinutes: number;
  published: boolean;
  views: number;
  createdAt: string;
  updatedAt: string;
}

export interface SkillItem {
  id: number;
  name: string;
  category: string;
  proficiency: number;
  yearsExperience: string;
  sortOrder: number;
}

export interface TimelineItem {
  id: number;
  type: "experience" | "education";
  title: string;
  organization: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  summary: string;
  highlights: string[];
  tags: string[];
  sortOrder: number;
}

export function mapProfile(row: SiteProfileRow): SiteProfile {
  return {
    ...row,
    typingRoles: parseStringArray(row.typingRoles),
  };
}

export function mapProject(row: ProjectRow): ProjectItem {
  return {
    ...row,
    tags: parseStringArray(row.tags),
  };
}

export function mapPost(row: PostRow): PostItem {
  return {
    ...row,
    tags: parseStringArray(row.tags),
  };
}

export function mapSkill(row: SkillRow): SkillItem {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    proficiency: row.proficiency,
    yearsExperience: row.yearsExperience,
    sortOrder: row.sortOrder,
  };
}

export function mapTimeline(row: TimelineEntryRow): TimelineItem {
  return {
    id: row.id,
    type: row.type === "education" ? "education" : "experience",
    title: row.title,
    organization: row.organization,
    location: row.location,
    startDate: row.startDate,
    endDate: row.endDate,
    current: row.current,
    summary: row.summary,
    highlights: parseStringArray(row.highlights),
    tags: parseStringArray(row.tags),
    sortOrder: row.sortOrder,
  };
}

export async function getSiteProfile(): Promise<SiteProfile | null> {
  await ensureDbReady();
  const [row] = await db.select().from(siteProfile).limit(1);
  return row ? mapProfile(row) : null;
}

export async function getPublicPortfolioData() {
  await ensureDbReady();

  const [profileRows, projectRows, postRows, skillRows, timelineRows] =
    await Promise.all([
      db.select().from(siteProfile).limit(1),
      db
        .select()
        .from(projects)
        .where(eq(projects.published, true))
        .orderBy(asc(projects.sortOrder), desc(projects.createdAt)),
      db
        .select()
        .from(posts)
        .where(eq(posts.published, true))
        .orderBy(desc(posts.createdAt)),
      db
        .select()
        .from(skills)
        .orderBy(asc(skills.sortOrder), desc(skills.proficiency)),
      db
        .select()
        .from(timelineEntries)
        .orderBy(asc(timelineEntries.sortOrder), desc(timelineEntries.id)),
    ]);

  return {
    profile: profileRows[0] ? mapProfile(profileRows[0]) : null,
    projects: projectRows.map(mapProject),
    posts: postRows.map(mapPost),
    skills: skillRows.map(mapSkill),
    timeline: timelineRows.map(mapTimeline),
  };
}

export async function getProjectBySlug(slug: string): Promise<ProjectItem | null> {
  await ensureDbReady();
  const [row] = await db
    .select()
    .from(projects)
    .where(eq(projects.slug, slug))
    .limit(1);
  if (!row || !row.published) return null;
  return mapProject(row);
}

export async function getPostBySlug(slug: string): Promise<PostItem | null> {
  await ensureDbReady();
  const [row] = await db
    .select()
    .from(posts)
    .where(eq(posts.slug, slug))
    .limit(1);
  if (!row || !row.published) return null;
  return mapPost(row);
}

export async function getAdminAnalytics() {
  await ensureDbReady();

  const [
    analyticsRows,
    allProjects,
    allPosts,
    allSkills,
    allTimeline,
    allMessages,
  ] = await Promise.all([
    db
      .select()
      .from(siteAnalytics)
      .where(eq(siteAnalytics.key, "total_page_views"))
      .limit(1),
    db.select().from(projects).orderBy(desc(projects.views)),
    db.select().from(posts).orderBy(desc(posts.views)),
    db.select().from(skills),
    db.select().from(timelineEntries),
    db.select().from(messages).orderBy(desc(messages.createdAt)),
  ]);

  const totalPageViews = analyticsRows[0]?.count ?? 0;
  const projectViewsTotal = allProjects.reduce((sum, p) => sum + p.views, 0);
  const postViewsTotal = allPosts.reduce((sum, p) => sum + p.views, 0);
  const unreadMessagesCount = allMessages.filter((m) => !m.isRead).length;

  const mostViewedProject = allProjects[0] ? mapProject(allProjects[0]) : null;
  const mostViewedPost = allPosts[0] ? mapPost(allPosts[0]) : null;

  return {
    totalPageViews: totalPageViews + projectViewsTotal + postViewsTotal,
    homePageViews: totalPageViews,
    projectViewsTotal,
    postViewsTotal,
    projectsCount: allProjects.length,
    publishedProjectsCount: allProjects.filter((p) => p.published).length,
    postsCount: allPosts.length,
    publishedPostsCount: allPosts.filter((p) => p.published).length,
    skillsCount: allSkills.length,
    timelineCount: allTimeline.length,
    messagesCount: allMessages.length,
    unreadMessagesCount,
    mostViewedProject,
    mostViewedPost,
    topProjects: allProjects.slice(0, 5).map(mapProject),
    topPosts: allPosts.slice(0, 5).map(mapPost),
  };
}
