"use client";

import React, { useState } from "react";
import type { ContributionDay, GitHubDashboardData } from "@/lib/github";
import {
  Activity,
  ExternalLink,
  GitFork,
  Star,
  Users,
} from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";

const LEVEL_STYLES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-slate-200/80 dark:bg-slate-800/90",
  1: "bg-emerald-200 dark:bg-emerald-900/70",
  2: "bg-emerald-400 dark:bg-emerald-700",
  3: "bg-emerald-500 dark:bg-emerald-500",
  4: "bg-emerald-600 dark:bg-emerald-400",
};

const LANG_COLORS: Record<string, string> = {
  TypeScript: "bg-blue-500",
  JavaScript: "bg-amber-400",
  Go: "bg-cyan-500",
  Python: "bg-emerald-500",
  Rust: "bg-orange-500",
  HTML: "bg-rose-500",
};

export function GitHubSection({
  initialData,
}: {
  initialData: GitHubDashboardData;
}) {
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  // Group days into columns of 7 (weeks)
  const weeks: ContributionDay[][] = [];
  for (let i = 0; i < initialData.contributions.length; i += 7) {
    weeks.push(initialData.contributions.slice(i, i + 7));
  }

  return (
    <section
      id="github"
      className="border-t border-slate-200/80 bg-slate-50/70 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#090d16]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-sky-400">
              Open Source &amp; GitHub API
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              GitHub Activity &amp; Repositories
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
              Live repository metrics and contribution activity pulled via the GitHub API for{" "}
              <a
                href={initialData.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono font-semibold text-indigo-600 hover:underline dark:text-sky-400"
              >
                @{initialData.username}
              </a>
              .
            </p>
          </div>

          <a
            href={initialData.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
          >
            <GitHubIcon className="h-4 w-4" />
            View GitHub Profile
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Summary Stats */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0d131f]">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <GitHubIcon className="h-4 w-4 text-indigo-500 dark:text-sky-400" />
              Public Repos
            </div>
            <div className="mt-1.5 text-2xl font-bold text-slate-900 dark:text-white">
              {initialData.publicRepos}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0d131f]">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <Star className="h-4 w-4 text-amber-500" />
              Top Repo Stars
            </div>
            <div className="mt-1.5 text-2xl font-bold text-slate-900 dark:text-white">
              {initialData.totalStars.toLocaleString()}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0d131f]">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <Users className="h-4 w-4 text-emerald-500" />
              Followers
            </div>
            <div className="mt-1.5 text-2xl font-bold text-slate-900 dark:text-white">
              {initialData.followers.toLocaleString()}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0d131f]">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <Activity className="h-4 w-4 text-purple-500" />
              26-Week Activity
            </div>
            <div className="mt-1.5 text-2xl font-bold text-slate-900 dark:text-white">
              {initialData.totalContributions.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Contribution Graph */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0d131f] sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Contribution Activity (Last 26 Weeks)
            </h3>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              {hoveredDay
                ? `${hoveredDay.date}: ${hoveredDay.count} contribution${hoveredDay.count === 1 ? "" : "s"}`
                : `Source: GitHub ${initialData.source.toUpperCase()} API`}
            </span>
          </div>

          <div className="mt-4 overflow-x-auto pb-2">
            <div className="inline-flex gap-1.5">
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-1.5">
                  {week.map((day) => (
                    <button
                      key={day.date}
                      type="button"
                      onMouseEnter={() => setHoveredDay(day)}
                      onFocus={() => setHoveredDay(day)}
                      onMouseLeave={() => setHoveredDay(null)}
                      title={`${day.date}: ${day.count} contributions`}
                      aria-label={`${day.date}: ${day.count} contributions`}
                      className={`h-3.5 w-3.5 rounded-[3px] transition hover:ring-2 hover:ring-indigo-500 dark:hover:ring-sky-400 ${LEVEL_STYLES[day.level]}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-end gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
            <span>Less</span>
            {([0, 1, 2, 3, 4] as const).map((lvl) => (
              <span
                key={lvl}
                className={`inline-block h-3 w-3 rounded-[2px] ${LEVEL_STYLES[lvl]}`}
              />
            ))}
            <span>More</span>
          </div>
        </div>

        {/* Public Repositories Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {initialData.repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-[#0d131f] dark:hover:border-sky-500/40"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="truncate font-mono text-sm font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-sky-400">
                    {repo.name}
                  </h3>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-indigo-500" />
                </div>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {repo.description || "Open-source engineering repository."}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 font-mono text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <div className="flex items-center gap-3">
                  {repo.language && (
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${
                          LANG_COLORS[repo.language] ?? "bg-indigo-500"
                        }`}
                      />
                      {repo.language}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 text-amber-500" />
                    {repo.stargazersCount.toLocaleString()}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="h-3.5 w-3.5" />
                    {repo.forksCount.toLocaleString()}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
