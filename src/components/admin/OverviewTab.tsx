"use client";

import React from "react";
import Link from "next/link";
import type { PostItem, ProjectItem } from "@/lib/data";
import {
  ArrowUpRight,
  BookOpen,
  Cpu,
  Eye,
  FolderGit2,
  Inbox,
  TrendingUp,
} from "lucide-react";

export interface AnalyticsSummary {
  totalPageViews: number;
  homePageViews: number;
  projectViewsTotal: number;
  postViewsTotal: number;
  projectsCount: number;
  publishedProjectsCount: number;
  postsCount: number;
  publishedPostsCount: number;
  skillsCount: number;
  timelineCount: number;
  messagesCount: number;
  unreadMessagesCount: number;
  mostViewedProject: ProjectItem | null;
  mostViewedPost: PostItem | null;
  topProjects: ProjectItem[];
  topPosts: PostItem[];
}

export function OverviewTab({
  analytics,
  onNavigate,
}: {
  analytics: AnalyticsSummary;
  onNavigate: (tab: "projects" | "posts" | "skills" | "inbox") => void;
}) {
  const maxProjectViews = Math.max(
    1,
    ...analytics.topProjects.map((p) => p.views)
  );
  const maxPostViews = Math.max(1, ...analytics.topPosts.map((p) => p.views));

  return (
    <div className="space-y-6">
      {/* Primary KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0d131f]">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Total Page Views</span>
            <Eye className="h-4 w-4 text-indigo-600 dark:text-sky-400" />
          </div>
          <div className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
            {analytics.totalPageViews.toLocaleString()}
          </div>
          <p className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
            Home {analytics.homePageViews} · Projects{" "}
            {analytics.projectViewsTotal} · Blog {analytics.postViewsTotal}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0d131f]">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Most-Viewed Project</span>
            <TrendingUp className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="mt-2 truncate text-base font-bold text-slate-900 dark:text-white">
            {analytics.mostViewedProject?.title || "No projects yet"}
          </div>
          {analytics.mostViewedProject && (
            <div className="mt-1 flex items-center justify-between text-xs">
              <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                {analytics.mostViewedProject.views.toLocaleString()} views
              </span>
              <Link
                href={`/projects/${analytics.mostViewedProject.slug}`}
                className="inline-flex items-center gap-0.5 text-indigo-600 hover:underline dark:text-sky-400"
              >
                View <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => onNavigate("inbox")}
          className="rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-indigo-300 dark:border-slate-800 dark:bg-[#0d131f] dark:hover:border-sky-500/40"
        >
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Unread Messages</span>
            <Inbox className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
            {analytics.unreadMessagesCount}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Out of {analytics.messagesCount} total inbox messages →
          </p>
        </button>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0d131f]">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Content Inventory</span>
            <Cpu className="h-4 w-4 text-purple-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-3">
            <span className="text-2xl font-bold text-slate-900 dark:text-white">
              {analytics.publishedProjectsCount}
            </span>
            <span className="text-xs text-slate-500">Projects</span>
            <span className="text-2xl font-bold text-slate-900 dark:text-white">
              {analytics.publishedPostsCount}
            </span>
            <span className="text-xs text-slate-500">Posts</span>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {analytics.skillsCount} skills · {analytics.timelineCount} timeline items
          </p>
        </div>
      </div>

      {/* Views Breakdown Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0d131f]">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <FolderGit2 className="h-4 w-4 text-indigo-600 dark:text-sky-400" />
              Project Views Breakdown
            </h3>
            <button
              type="button"
              onClick={() => onNavigate("projects")}
              className="text-xs font-semibold text-indigo-600 hover:underline dark:text-sky-400"
            >
              Manage Projects
            </button>
          </div>
          <div className="mt-5 space-y-3.5">
            {analytics.topProjects.map((project) => (
              <div key={project.id}>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                    {project.title}
                  </span>
                  <span className="shrink-0 font-mono text-slate-500 dark:text-slate-400">
                    {project.views}
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-indigo-600 dark:bg-sky-500"
                    style={{
                      width: `${Math.max(4, Math.round((project.views / maxProjectViews) * 100))}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0d131f]">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <BookOpen className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              Top Technical Articles
            </h3>
            <button
              type="button"
              onClick={() => onNavigate("posts")}
              className="text-xs font-semibold text-indigo-600 hover:underline dark:text-sky-400"
            >
              Manage Posts
            </button>
          </div>
          <div className="mt-5 space-y-3.5">
            {analytics.topPosts.map((post) => (
              <div key={post.id}>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                    {post.title}
                  </span>
                  <span className="shrink-0 font-mono text-slate-500 dark:text-slate-400">
                    {post.views}
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-emerald-500 dark:bg-emerald-400"
                    style={{
                      width: `${Math.max(4, Math.round((post.views / maxPostViews) * 100))}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
