"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MessageRow } from "@/db/schema";
import type { SessionPayload } from "@/lib/auth";
import type {
  PostItem,
  ProjectItem,
  SiteProfile,
  SkillItem,
  TimelineItem,
} from "@/lib/data";
import { useTheme } from "@/components/ThemeProvider";
import {
  OverviewTab,
  type AnalyticsSummary,
} from "@/components/admin/OverviewTab";
import { ProjectsTab } from "@/components/admin/ProjectsTab";
import { PostsTab } from "@/components/admin/PostsTab";
import { SkillsTab } from "@/components/admin/SkillsTab";
import { TimelineTab } from "@/components/admin/TimelineTab";
import { InboxTab } from "@/components/admin/InboxTab";
import { ProfileTab } from "@/components/admin/ProfileTab";
import {
  BarChart3,
  BookOpen,
  CalendarClock,
  Cpu,
  ExternalLink,
  FolderGit2,
  Inbox,
  LogOut,
  Moon,
  Settings,
  ShieldCheck,
  Sun,
} from "lucide-react";

type AdminTab =
  | "overview"
  | "projects"
  | "posts"
  | "skills"
  | "timeline"
  | "inbox"
  | "profile";

interface AdminDashboardClientProps {
  user: SessionPayload;
  initialAnalytics: AnalyticsSummary;
  initialProjects: ProjectItem[];
  initialPosts: PostItem[];
  initialSkills: SkillItem[];
  initialTimeline: TimelineItem[];
  initialMessages: MessageRow[];
  initialProfile: SiteProfile | null;
}

export function AdminDashboardClient({
  user,
  initialAnalytics,
  initialProjects,
  initialPosts,
  initialSkills,
  initialTimeline,
  initialMessages,
  initialProfile,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const { theme, mounted, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [posts, setPosts] = useState<PostItem[]>(initialPosts);
  const [skills, setSkills] = useState<SkillItem[]>(initialSkills);
  const [timeline, setTimeline] = useState<TimelineItem[]>(initialTimeline);
  const [messages, setMessages] = useState<MessageRow[]>(initialMessages);
  const [profile, setProfile] = useState<SiteProfile | null>(initialProfile);

  const liveAnalytics: AnalyticsSummary = useMemo(() => {
    const sortedProjects = [...projects].sort((a, b) => b.views - a.views);
    const sortedPosts = [...posts].sort((a, b) => b.views - a.views);
    const projectViewsTotal = projects.reduce((s, p) => s + p.views, 0);
    const postViewsTotal = posts.reduce((s, p) => s + p.views, 0);
    const unreadMessagesCount = messages.filter((m) => !m.isRead).length;

    return {
      ...initialAnalytics,
      totalPageViews:
        initialAnalytics.homePageViews + projectViewsTotal + postViewsTotal,
      projectViewsTotal,
      postViewsTotal,
      projectsCount: projects.length,
      publishedProjectsCount: projects.filter((p) => p.published).length,
      postsCount: posts.length,
      publishedPostsCount: posts.filter((p) => p.published).length,
      skillsCount: skills.length,
      timelineCount: timeline.length,
      messagesCount: messages.length,
      unreadMessagesCount,
      mostViewedProject: sortedProjects[0] ?? null,
      mostViewedPost: sortedPosts[0] ?? null,
      topProjects: sortedProjects.slice(0, 5),
      topPosts: sortedPosts.slice(0, 5),
    };
  }, [initialAnalytics, projects, posts, skills, timeline, messages]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const tabs: Array<{
    id: AdminTab;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }> = [
    {
      id: "overview",
      label: "Analytics",
      icon: <BarChart3 className="h-4 w-4" />,
    },
    {
      id: "projects",
      label: "Projects",
      icon: <FolderGit2 className="h-4 w-4" />,
      badge: projects.length,
    },
    {
      id: "posts",
      label: "Blog Posts",
      icon: <BookOpen className="h-4 w-4" />,
      badge: posts.length,
    },
    {
      id: "skills",
      label: "Skills",
      icon: <Cpu className="h-4 w-4" />,
    },
    {
      id: "timeline",
      label: "Timeline",
      icon: <CalendarClock className="h-4 w-4" />,
    },
    {
      id: "inbox",
      label: "Inbox",
      icon: <Inbox className="h-4 w-4" />,
      badge: liveAnalytics.unreadMessagesCount,
    },
    {
      id: "profile",
      label: "Profile",
      icon: <Settings className="h-4 w-4" />,
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg-page)]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-[#070a11]/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white dark:bg-sky-500 dark:text-slate-950">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <h1 className="text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                Portfolio Admin Studio
              </h1>
              <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                Signed in as {user.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">View Live Site</span>
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900"
            >
              {mounted && theme === "dark" ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-indigo-600" />
              )}
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>

        {/* Tab Bar */}
        <div className="mx-auto max-w-7xl overflow-x-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Admin sections"
            className="flex gap-1 border-t border-slate-100 py-2 dark:border-slate-800/80"
          >
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? "bg-indigo-600 text-white shadow-xs dark:bg-sky-500 dark:text-slate-950"
                      : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                  {typeof tab.badge === "number" && tab.badge > 0 && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                        active
                          ? "bg-white/20 text-white dark:bg-slate-950/20 dark:text-slate-950"
                          : tab.id === "inbox"
                          ? "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300"
                          : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {activeTab === "overview" && (
          <OverviewTab
            analytics={liveAnalytics}
            onNavigate={(tab) => setActiveTab(tab)}
          />
        )}
        {activeTab === "projects" && (
          <ProjectsTab projects={projects} onChange={setProjects} />
        )}
        {activeTab === "posts" && (
          <PostsTab posts={posts} onChange={setPosts} />
        )}
        {activeTab === "skills" && (
          <SkillsTab skills={skills} onChange={setSkills} />
        )}
        {activeTab === "timeline" && (
          <TimelineTab timeline={timeline} onChange={setTimeline} />
        )}
        {activeTab === "inbox" && (
          <InboxTab messages={messages} onChange={setMessages} />
        )}
        {activeTab === "profile" && (
          <ProfileTab profile={profile} onChange={setProfile} />
        )}
      </main>
    </div>
  );
}
