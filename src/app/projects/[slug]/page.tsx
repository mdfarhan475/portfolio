import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, getSiteProfile } from "@/lib/data";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { PageViewTracker } from "@/components/PageViewTracker";
import { formatDate } from "@/lib/utils";
import {
  ArrowLeft,
  Calendar,
  ExternalLink,
  Eye,
  Layers,
  Wrench,
} from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";

export const dynamic = "force-dynamic";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, profile] = await Promise.all([
    getProjectBySlug(slug),
    getSiteProfile(),
  ]);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <PageViewTracker
        endpoint={`/api/projects/${encodeURIComponent(project.slug)}/view`}
      />
      <Navbar ownerName={profile?.fullName} />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-sky-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>

        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {formatDate(project.createdAt)}
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1">
              <Eye className="h-3.5 w-3.5" />
              {project.views} views
            </span>
          </div>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {project.title}
          </h1>

          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {project.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <GitHubIcon className="h-4 w-4" />
                Source Code
              </a>
            )}
          </div>
        </header>

        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-lg dark:border-slate-800">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.coverImage || "/images/project-1.svg"}
            alt={project.title}
            className="aspect-video w-full object-cover"
          />
        </div>

        <div className="mt-10 space-y-8">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0d131f] sm:p-8">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Project Overview
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {project.description || project.summary}
            </p>
          </section>

          {project.architectureNotes && (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0d131f] sm:p-8">
              <div className="mb-3 flex items-center gap-2 text-indigo-600 dark:text-sky-400">
                <Layers className="h-5 w-5" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                  Architecture Notes
                </span>
              </div>
              <MarkdownRenderer content={project.architectureNotes} />
            </section>
          )}

          {project.challengesFaced && (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0d131f] sm:p-8">
              <div className="mb-3 flex items-center gap-2 text-amber-600 dark:text-amber-400">
                <Wrench className="h-5 w-5" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                  Engineering Challenges &amp; Solutions
                </span>
              </div>
              <MarkdownRenderer content={project.challengesFaced} />
            </section>
          )}
        </div>
      </main>

      <Footer profile={profile} />
    </div>
  );
}
