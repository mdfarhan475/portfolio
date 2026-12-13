"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { ProjectItem } from "@/lib/data";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import {
  ArrowUpRight,
  ExternalLink,
  Eye,
  FolderGit2,
  Layers,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";

export function ProjectsSection({
  initialProjects,
}: {
  initialProjects: ProjectItem[];
}) {
  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const allTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const project of projects) {
      for (const tag of project.tags) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([tag]) => tag);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesTags =
        selectedTags.length === 0 ||
        selectedTags.every((tag) => project.tags.includes(tag));

      if (!matchesTags) return false;
      if (!q) return true;

      const haystack = [
        project.title,
        project.summary,
        project.description,
        project.architectureNotes,
        ...project.tags,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [projects, searchQuery, selectedTags]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const openModal = (project: ProjectItem) => {
    setActiveProject(project);
    fetch(`/api/projects/${encodeURIComponent(project.slug)}/view`, {
      method: "POST",
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.views === "number") {
          setProjects((prev) =>
            prev.map((p) =>
              p.id === project.id ? { ...p, views: data.views } : p
            )
          );
          setActiveProject((curr) =>
            curr && curr.id === project.id
              ? { ...curr, views: data.views }
              : curr
          );
        }
      })
      .catch(() => {});
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    if (activeProject) {
      document.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-sky-400">
            Selected Engineering Work
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Filterable Project Showcase
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
            Search by keyword or combine multiple technology tags. Open any project for system architecture notes, engineering challenges, and links.
          </p>
        </div>

        <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
          Showing {filteredProjects.length} of {projects.length} projects
        </div>
      </div>

      {/* Search & Multi-Tag Filter Bar */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#0d131f] sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects by title, architecture, or stack..."
              aria-label="Search projects"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-sky-400 dark:focus:bg-slate-950"
            />
          </div>

          {(searchQuery || selectedTags.length > 0) && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedTags([]);
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <X className="h-3.5 w-3.5" />
              Clear Filters
            </button>
          )}
        </div>

        {/* Multi-Tag Filter Chips */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-slate-400">
            Tags (multi-select):
          </span>
          {allTags.map((tag) => {
            const active = selectedTags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => toggleTag(tag)}
                aria-pressed={active}
                className={`rounded-lg px-2.5 py-1 font-mono text-xs font-medium transition ${
                  active
                    ? "bg-indigo-600 text-white shadow-xs dark:bg-sky-500 dark:text-slate-950"
                    : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-sky-500/50 dark:hover:text-sky-300"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      {/* Project Grid */}
      {filteredProjects.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 p-12 text-center dark:border-slate-700">
          <FolderGit2 className="mx-auto h-10 w-10 text-slate-400" />
          <h3 className="mt-3 text-base font-semibold text-slate-900 dark:text-white">
            No matching projects
          </h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Try removing one of the selected tags or adjusting your search query.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-lg dark:border-slate-800 dark:bg-[#0d131f] dark:hover:border-sky-500/40"
            >
              {/* Cover Image */}
              <button
                type="button"
                onClick={() => openModal(project)}
                className="relative aspect-video w-full overflow-hidden bg-slate-900 text-left focus:outline-none"
                aria-label={`Inspect ${project.title}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.coverImage || "/images/project-1.svg"}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                />
                {project.featured && (
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-slate-950/80 px-2.5 py-1 text-[11px] font-semibold text-amber-300 backdrop-blur-xs">
                    <Sparkles className="h-3 w-3" />
                    Featured
                  </span>
                )}
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-slate-950/80 px-2.5 py-1 font-mono text-[11px] text-slate-200 backdrop-blur-xs">
                  <Eye className="h-3 w-3" />
                  {project.views}
                </span>
              </button>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                  <button
                    type="button"
                    onClick={() => openModal(project)}
                    className="text-left transition hover:text-indigo-600 dark:hover:text-sky-400"
                  >
                    {project.title}
                  </button>
                </h3>

                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 5).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openModal(project)}
                      className="inline-flex items-center gap-1 font-semibold text-indigo-600 hover:underline dark:text-sky-400"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      Architecture
                    </button>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                    >
                      Details
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                      >
                        <GitHubIcon className="h-4 w-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} Live Demo`}
                        className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Detailed Project Modal */}
      {activeProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-xs"
            onClick={() => setActiveProject(null)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0d131f]"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur-md dark:border-slate-800 dark:bg-[#0d131f]/95">
              <div className="min-w-0 pr-4">
                <h3
                  id="project-modal-title"
                  className="truncate text-lg font-bold text-slate-900 sm:text-xl dark:text-white"
                >
                  {activeProject.title}
                </h3>
                <div className="mt-1 flex items-center gap-3 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Eye className="h-3.5 w-3.5" />
                    {activeProject.views} views
                  </span>
                  <Link
                    href={`/projects/${activeProject.slug}`}
                    className="inline-flex items-center gap-1 text-indigo-600 hover:underline dark:text-sky-400"
                  >
                    Open dedicated route
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project detail modal"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeProject.coverImage || "/images/project-1.svg"}
                  alt={activeProject.title}
                  className="aspect-video w-full object-cover"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {activeProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
                  {activeProject.description || activeProject.summary}
                </p>
              </div>

              {activeProject.architectureNotes && (
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/50">
                  <MarkdownRenderer content={activeProject.architectureNotes} />
                </div>
              )}

              {activeProject.challengesFaced && (
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/50">
                  <MarkdownRenderer content={activeProject.challengesFaced} />
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                )}
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    GitHub Repository
                  </a>
                )}
                <Link
                  href={`/projects/${activeProject.slug}`}
                  className="ml-auto inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:underline dark:text-sky-400"
                >
                  Full Case Study Page
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
