import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  passwordHash: text("password_hash").notNull(),
  role: text("role").notNull().default("admin"),
  createdAt: text("created_at").notNull(),
});

export const siteProfile = sqliteTable("site_profile", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  fullName: text("full_name").notNull(),
  headline: text("headline").notNull(),
  typingRoles: text("typing_roles").notNull(), // JSON string[]
  bio: text("bio").notNull(),
  location: text("location").notNull(),
  email: text("email").notNull(),
  githubUsername: text("github_username").notNull(),
  linkedinUrl: text("linkedin_url").notNull().default(""),
  twitterUrl: text("twitter_url").notNull().default(""),
  websiteUrl: text("website_url").notNull().default(""),
  resumeSummary: text("resume_summary").notNull(),
  availableForWork: integer("available_for_work", { mode: "boolean" })
    .notNull()
    .default(true),
  updatedAt: text("updated_at").notNull(),
});

export const projects = sqliteTable("projects", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  description: text("description").notNull(),
  architectureNotes: text("architecture_notes").notNull(),
  challengesFaced: text("challenges_faced").notNull(),
  tags: text("tags").notNull(), // JSON string[]
  liveUrl: text("live_url").notNull().default(""),
  githubUrl: text("github_url").notNull().default(""),
  coverImage: text("cover_image").notNull().default(""),
  featured: integer("featured", { mode: "boolean" }).notNull().default(false),
  published: integer("published", { mode: "boolean" }).notNull().default(true),
  views: integer("views").notNull().default(0),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

export const posts = sqliteTable("posts", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  tags: text("tags").notNull(), // JSON string[]
  coverImage: text("cover_image").notNull().default(""),
  readingTimeMinutes: integer("reading_time_minutes").notNull().default(1),
  published: integer("published", { mode: "boolean" }).notNull().default(true),
  views: integer("views").notNull().default(0),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

export const skills = sqliteTable("skills", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  category: text("category").notNull(),
  proficiency: integer("proficiency").notNull().default(80),
  yearsExperience: text("years_experience").notNull().default("2+ yrs"),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: text("created_at").notNull(),
});

export const timelineEntries = sqliteTable("timeline_entries", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  type: text("type").notNull(), // 'experience' | 'education'
  title: text("title").notNull(),
  organization: text("organization").notNull(),
  location: text("location").notNull().default(""),
  startDate: text("start_date").notNull(),
  endDate: text("end_date").notNull().default("Present"),
  current: integer("current", { mode: "boolean" }).notNull().default(false),
  summary: text("summary").notNull(),
  highlights: text("highlights").notNull(), // JSON string[]
  tags: text("tags").notNull(), // JSON string[]
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: text("created_at").notNull(),
});

export const messages = sqliteTable("messages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  email: text("email").notNull(),
  subject: text("subject").notNull(),
  body: text("body").notNull(),
  isRead: integer("is_read", { mode: "boolean" }).notNull().default(false),
  createdAt: text("created_at").notNull(),
});

export const siteAnalytics = sqliteTable("site_analytics", {
  key: text("key").primaryKey(),
  count: integer("count").notNull().default(0),
  updatedAt: text("updated_at").notNull(),
});

export type UserRow = typeof users.$inferSelect;
export type SiteProfileRow = typeof siteProfile.$inferSelect;
export type ProjectRow = typeof projects.$inferSelect;
export type PostRow = typeof posts.$inferSelect;
export type SkillRow = typeof skills.$inferSelect;
export type TimelineEntryRow = typeof timelineEntries.$inferSelect;
export type MessageRow = typeof messages.$inferSelect;
