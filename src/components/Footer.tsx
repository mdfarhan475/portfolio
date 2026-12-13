import React from "react";
import Link from "next/link";
import type { SiteProfile } from "@/lib/data";
import { Mail, ShieldCheck } from "lucide-react";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/BrandIcons";

export function Footer({ profile }: { profile: SiteProfile | null }) {
  const name = profile?.fullName || "Md Farhan Shariar Nirzon";
  const githubUrl = profile?.githubUsername
    ? `https://github.com/${profile.githubUsername}`
    : "https://github.com";

  return (
    <footer className="no-print border-t border-slate-200 bg-white py-10 dark:border-slate-800/80 dark:bg-[#070a11]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            {name}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Database-backed portfolio built with Next.js, TypeScript, Drizzle ORM & Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-600 dark:text-slate-400">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex items-center gap-1.5 transition hover:text-indigo-600 dark:hover:text-sky-400"
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
          </a>
          {profile?.linkedinUrl && (
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-1.5 transition hover:text-indigo-600 dark:hover:text-sky-400"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
            </a>
          )}
          {profile?.twitterUrl && (
            <a
              href={profile.twitterUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="inline-flex items-center gap-1.5 transition hover:text-indigo-600 dark:hover:text-sky-400"
            >
              <XIcon className="h-4 w-4" />
              X
            </a>
          )}
          {profile?.email && (
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 transition hover:text-indigo-600 dark:hover:text-sky-400"
            >
              <Mail className="h-4 w-4" />
              Email
            </a>
          )}
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 transition hover:text-indigo-600 dark:hover:text-sky-400"
          >
            <ShieldCheck className="h-4 w-4" />
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
