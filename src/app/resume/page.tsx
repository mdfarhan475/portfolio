import React from "react";
import Link from "next/link";
import { getPublicPortfolioData } from "@/lib/data";
import { Navbar } from "@/components/Navbar";
import { ResumeActions } from "@/components/ResumeActions";
import { slugify } from "@/lib/utils";
import { ArrowLeft, Globe, Mail, MapPin } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ResumePage({
  searchParams,
}: {
  searchParams: Promise<{ print?: string }>;
}) {
  const { print } = await searchParams;
  const { profile, timeline, skills, projects } =
    await getPublicPortfolioData();

  const name = profile?.fullName || "Md Farhan Shariar Nirzon";
  const experience = timeline.filter((t) => t.type === "experience");
  const education = timeline.filter((t) => t.type === "education");

  const groupedSkills = skills.reduce<Record<string, string[]>>((acc, s) => {
    if (!acc[s.category]) acc[s.category] = [];
    acc[s.category].push(`${s.name} (${s.proficiency}%)`);
    return acc;
  }, {});

  const markdownResume = [
    `# ${name}`,
    `${profile?.headline ?? ""}`,
    `${profile?.location ?? ""} | ${profile?.email ?? ""} | github.com/${profile?.githubUsername ?? ""}`,
    "",
    "## Summary",
    profile?.resumeSummary || profile?.bio || "",
    "",
    "## Experience",
    ...experience.flatMap((e) => [
      `### ${e.title} — ${e.organization} (${e.startDate} – ${e.endDate})`,
      e.summary,
      ...e.highlights.map((h) => `- ${h}`),
      "",
    ]),
    "## Education",
    ...education.flatMap((e) => [
      `### ${e.title} — ${e.organization} (${e.startDate} – ${e.endDate})`,
      e.summary,
      ...e.highlights.map((h) => `- ${h}`),
      "",
    ]),
    "## Skills",
    ...Object.entries(groupedSkills).map(
      ([cat, list]) => `- **${cat}**: ${list.join(", ")}`
    ),
    "",
    "## Key Projects",
    ...projects
      .slice(0, 4)
      .map((p) => `- **${p.title}**: ${p.summary} (${p.tags.join(", ")})`),
  ].join("\n");

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar ownerName={name} />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-sky-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>
          <ResumeActions
            markdownResume={markdownResume}
            fileName={`${slugify(name)}-resume.md`}
            autoPrint={print === "1"}
          />
        </div>

        {/* Printable ATS-Friendly Sheet */}
        <article className="print-only-clean rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-[#0d131f] sm:p-12">
          <header className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-start sm:justify-between dark:border-slate-700">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/farhan.jpg"
              alt={`Portrait of ${name}`}
              className="h-24 w-24 shrink-0 rounded-full border-2 border-slate-200 bg-white object-cover object-top sm:order-2"
            />
            <div className="min-w-0 sm:order-1">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              {name}
            </h1>
            <p className="mt-1 text-base font-medium text-indigo-600 dark:text-sky-400">
              {profile?.headline}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-slate-600 dark:text-slate-300">
              {profile?.location && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {profile.location}
                </span>
              )}
              {profile?.email && (
                <span className="inline-flex items-center gap-1">
                  <Mail className="h-3.5 w-3.5" />
                  {profile.email}
                </span>
              )}
              {profile?.githubUsername && (
                <span className="inline-flex items-center gap-1">
                  <Globe className="h-3.5 w-3.5" />
                  github.com/{profile.githubUsername}
                </span>
              )}
            </div>
            </div>
          </header>

          {/* Summary */}
          <section className="mt-6">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Professional Summary
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {profile?.resumeSummary || profile?.bio}
            </p>
          </section>

          {/* Experience */}
          <section className="mt-7">
            <h2 className="border-b border-slate-200 pb-1.5 text-xs font-bold uppercase tracking-widest text-slate-500 dark:border-slate-700 dark:text-slate-400">
              Work Experience
            </h2>
            <div className="mt-4 space-y-5">
              {experience.map((item) => (
                <div key={item.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {item.title}{" "}
                      <span className="font-semibold text-indigo-600 dark:text-sky-400">
                        · {item.organization}
                      </span>
                    </h3>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {item.startDate} – {item.endDate}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {item.summary}
                  </p>
                  {item.highlights.length > 0 && (
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700 dark:text-slate-300">
                      {item.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Selected Projects */}
          <section className="mt-7">
            <h2 className="border-b border-slate-200 pb-1.5 text-xs font-bold uppercase tracking-widest text-slate-500 dark:border-slate-700 dark:text-slate-400">
              Selected Projects
            </h2>
            <div className="mt-4 space-y-3">
              {projects.slice(0, 4).map((p) => (
                <div key={p.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {p.title}
                    </h3>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {p.tags.join(" · ")}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                    {p.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section className="mt-7">
            <h2 className="border-b border-slate-200 pb-1.5 text-xs font-bold uppercase tracking-widest text-slate-500 dark:border-slate-700 dark:text-slate-400">
              Technical Skills
            </h2>
            <div className="mt-3 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
              {Object.entries(groupedSkills).map(([cat, list]) => (
                <p key={cat}>
                  <strong className="text-slate-900 dark:text-white">
                    {cat}:
                  </strong>{" "}
                  {list.join(", ")}
                </p>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="mt-7">
            <h2 className="border-b border-slate-200 pb-1.5 text-xs font-bold uppercase tracking-widest text-slate-500 dark:border-slate-700 dark:text-slate-400">
              Education
            </h2>
            <div className="mt-4 space-y-4">
              {education.map((item) => (
                <div key={item.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {item.title} — {item.organization}
                    </h3>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {item.startDate} – {item.endDate}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </article>
      </main>
    </div>
  );
}
