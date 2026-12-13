"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { SiteProfile } from "@/lib/data";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  FileText,
  MapPin,
  Sparkles,
  Terminal,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";

interface HeroSectionProps {
  profile: SiteProfile;
  projectsCount: number;
  postsCount: number;
  skillsCount: number;
}

export function HeroSection({
  profile,
  projectsCount,
  postsCount,
  skillsCount,
}: HeroSectionProps) {
  const roles = useMemo(
    () =>
      profile.typingRoles.length > 0
        ? profile.typingRoles
        : ["Android Developer (Kotlin)", "CSE Student"],
    [profile.typingRoles]
  );

  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [consoleTab, setConsoleTab] = useState<"stack" | "metrics" | "connect">(
    "stack"
  );

  useEffect(() => {
    const currentRole = roles[roleIndex % roles.length];
    let timeoutId: ReturnType<typeof setTimeout>;

    if (!isDeleting && typedText === currentRole) {
      timeoutId = setTimeout(() => setIsDeleting(true), 1900);
    } else if (isDeleting && typedText === "") {
      timeoutId = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 180);
    } else {
      const stepMs = isDeleting ? 35 : 65;
      timeoutId = setTimeout(() => {
        const nextLen = typedText.length + (isDeleting ? -1 : 1);
        setTypedText(currentRole.slice(0, Math.max(0, nextLen)));
      }, stepMs);
    }

    return () => clearTimeout(timeoutId);
  }, [typedText, isDeleting, roleIndex, roles]);

  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-grid-pattern dark:border-slate-800/80">
      {/* Ambient radial highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-indigo-500/12 blur-3xl dark:bg-sky-500/12"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        {/* Left Column */}
        <div className="min-w-0 lg:col-span-7">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-xs dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-200">
            {profile.availableForWork ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Open to internships & junior roles
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <CheckCircle2 className="h-3.5 w-3.5 text-indigo-500" />
                Building in production
              </span>
            )}
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
              <MapPin className="h-3.5 w-3.5" />
              {profile.location}
            </span>
          </div>

          <div className="mt-5 flex items-center gap-4 sm:gap-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/farhan.jpg"
              alt={`Portrait of ${profile.fullName}`}
              width={96}
              height={96}
              className="h-20 w-20 shrink-0 rounded-full border-4 border-white bg-white object-cover object-top shadow-lg ring-2 ring-indigo-500/60 sm:h-24 sm:w-24 dark:border-slate-800 dark:ring-sky-400/60"
            />
            <h1 className="min-w-0 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1] dark:text-white">
              Hi, I&apos;m {profile.fullName}.
            </h1>
          </div>

          {/* Dynamic Typing Role */}
          <div className="mt-3 flex min-h-[2.25rem] items-center gap-2 font-mono text-base font-semibold text-indigo-600 sm:text-xl dark:text-sky-400">
            <span className="select-none text-slate-400 dark:text-slate-500">
              &gt;
            </span>
            <span aria-live="polite">{typedText}</span>
            <span
              aria-hidden="true"
              className="inline-block h-5 w-0.5 animate-pulse bg-indigo-600 dark:bg-sky-400"
            />
          </div>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {profile.headline}
          </p>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-500 sm:text-base dark:text-slate-400">
            {profile.bio}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              Explore Projects
              <ArrowRight className="h-4 w-4" />
            </a>

            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-xs transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-300"
            >
              <FileText className="h-4 w-4" />
              Resume & Print PDF
            </Link>

            <a
              href="/resume?print=1"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-100/80 px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-200/80 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Download className="h-4 w-4" />
              Save PDF
            </a>
          </div>

          {/* Quick Socials & Metrics */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-200/80 pt-6 text-sm dark:border-slate-800/80">
            <div className="flex items-center gap-4">
              <a
                href={`https://github.com/${profile.githubUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-slate-600 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
              >
                <GitHubIcon className="h-4 w-4" />
                @{profile.githubUsername}
              </a>
              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-slate-600 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  LinkedIn
                </a>
              )}
            </div>
            <div className="flex items-center gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
              <span>{projectsCount} Shipped Projects</span>
              <span>•</span>
              <span>{postsCount} Technical Articles</span>
              <span>•</span>
              <span>{skillsCount} Core Skills</span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Engineering Console */}
        <div className="min-w-0 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-[#0d131f] dark:shadow-black/40">
            {/* Terminal Header */}
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-400" />
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
                <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <Terminal className="h-3.5 w-3.5" />
                  system-profile.ts
                </span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-[11px] font-medium text-indigo-700 dark:bg-sky-500/15 dark:text-sky-300">
                <Sparkles className="h-3 w-3" />
                Interactive
              </span>
            </div>

            {/* Interactive Tab Switcher */}
            <div className="flex border-b border-slate-200 bg-slate-50/70 px-3 pt-2 dark:border-slate-800 dark:bg-slate-900/40">
              {(
                [
                  { id: "stack", label: "Architecture" },
                  { id: "metrics", label: "Live Stats" },
                  { id: "connect", label: "Quick Connect" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setConsoleTab(tab.id)}
                  className={`rounded-t-lg px-3 py-1.5 font-mono text-xs font-medium transition ${
                    consoleTab === tab.id
                      ? "border border-b-0 border-slate-200 bg-white text-indigo-600 dark:border-slate-800 dark:bg-[#0d131f] dark:text-sky-400"
                      : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Console Content */}
            <div className="p-5 font-mono text-xs leading-relaxed sm:text-[13px]">
              {consoleTab === "stack" && (
                <div className="space-y-3 text-slate-700 dark:text-slate-300">
                  <p className="text-slate-400 dark:text-slate-500">
                    {"// What I work with"}
                  </p>
                  <div className="rounded-xl bg-slate-950 p-4 text-slate-200">
                    <div>
                      <span className="text-purple-400">const</span>{" "}
                      <span className="text-sky-300">farhan</span> = {"{"}
                    </div>
                    <div className="pl-4">
                      <span className="text-emerald-300">mobile</span>:{" "}
                      <span className="text-amber-300">
                        &quot;Kotlin, Android Studio, Fragments&quot;
                      </span>
                      ,
                    </div>
                    <div className="pl-4">
                      <span className="text-emerald-300">services</span>:{" "}
                      <span className="text-amber-300">
                        &quot;Firebase Auth, REST APIs&quot;
                      </span>
                      ,
                    </div>
                    <div className="pl-4">
                      <span className="text-emerald-300">storage</span>:{" "}
                      <span className="text-amber-300">
                        &quot;Room Database, SQLite&quot;
                      </span>
                      ,
                    </div>
                    <div className="pl-4">
                      <span className="text-emerald-300">marketing</span>:{" "}
                      <span className="text-amber-300">
                        &quot;SEO, Analytics, Facebook Ads&quot;
                      </span>
                    </div>
                    <div>{"};"}</div>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Every project, post, skill, and milestone on this site is served dynamically from SQLite/LibSQL.
                  </p>
                </div>
              )}

              {consoleTab === "metrics" && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Projects Live
                    </div>
                    <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                      {projectsCount}
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Tech Articles
                    </div>
                    <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                      {postsCount}
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Tracked Skills
                    </div>
                    <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                      {skillsCount}
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Degree
                    </div>
                    <div className="mt-1 text-lg font-bold text-emerald-600 dark:text-emerald-400">
                      B.Sc. CSE
                    </div>
                  </div>
                </div>
              )}

              {consoleTab === "connect" && (
                <div className="space-y-3">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Direct Email
                    </div>
                    <a
                      href={`mailto:${profile.email}`}
                      className="mt-1 block break-all font-semibold text-indigo-600 hover:underline dark:text-sky-400"
                    >
                      {profile.email}
                    </a>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href="#contact"
                      className="inline-flex flex-1 items-center justify-center rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-indigo-500 dark:bg-sky-500 dark:text-slate-950"
                    >
                      Send Message
                    </a>
                    <Link
                      href="/resume"
                      className="inline-flex flex-1 items-center justify-center rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      Open Resume
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
