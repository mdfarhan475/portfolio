"use client";

import React, { useState } from "react";
import type { TimelineItem } from "@/lib/data";
import {
  Briefcase,
  Calendar,
  ChevronDown,
  GraduationCap,
  MapPin,
} from "lucide-react";

export function TimelineSection({
  entries,
}: {
  entries: TimelineItem[];
}) {
  const [filter, setFilter] = useState<"all" | "experience" | "education">(
    "all"
  );
  const [expandedIds, setExpandedIds] = useState<Record<number, boolean>>(() => {
    const initial: Record<number, boolean> = {};
    if (entries[0]) initial[entries[0].id] = true;
    return initial;
  });

  const filtered = entries.filter((entry) =>
    filter === "all" ? true : entry.type === filter
  );

  const toggleExpand = (id: number) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="timeline"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-sky-400">
            Career &amp; Academic Journey
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Experience &amp; Education Timeline
          </h2>
        </div>

        {/* Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter timeline entries"
          className="inline-flex self-start rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900"
        >
          {(
            [
              { id: "all", label: "All Milestones" },
              { id: "experience", label: "Experience" },
              { id: "education", label: "Education" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => setFilter(tab.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition sm:text-sm ${
                filter === tab.id
                  ? "bg-indigo-600 text-white shadow-xs dark:bg-sky-500 dark:text-slate-950"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chronological Timeline */}
      <div className="relative mt-10 space-y-6 before:absolute before:left-5 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-slate-200 dark:before:bg-slate-800 sm:before:left-6">
        {filtered.map((entry) => {
          const isExpanded = Boolean(expandedIds[entry.id]);
          const isEducation = entry.type === "education";

          return (
            <article key={entry.id} className="relative pl-14 sm:pl-16">
              {/* Timeline Node */}
              <div
                className={`absolute left-1 top-5 flex h-8 w-8 items-center justify-center rounded-full border-2 shadow-xs sm:left-2 sm:h-9 sm:w-9 ${
                  isEducation
                    ? "border-emerald-500 bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400"
                    : "border-indigo-600 bg-indigo-50 text-indigo-600 dark:border-sky-400 dark:bg-sky-950 dark:text-sky-400"
                }`}
              >
                {isEducation ? (
                  <GraduationCap className="h-4 w-4" />
                ) : (
                  <Briefcase className="h-4 w-4" />
                )}
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-slate-300 dark:border-slate-800 dark:bg-[#0d131f] dark:hover:border-slate-700 sm:p-6">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
                          isEducation
                            ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                            : "bg-indigo-50 text-indigo-700 dark:bg-sky-500/15 dark:text-sky-300"
                        }`}
                      >
                        {isEducation ? "Education" : "Experience"}
                      </span>
                      {entry.current && (
                        <span className="rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                          Current
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                      {entry.title}
                    </h3>
                    <p className="text-sm font-medium text-indigo-600 dark:text-sky-400">
                      {entry.organization}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-1 text-xs text-slate-500 sm:items-end dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <Calendar className="h-3.5 w-3.5" />
                      {entry.startDate} — {entry.endDate}
                    </span>
                    {entry.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {entry.location}
                      </span>
                    )}
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {entry.summary}
                </p>

                {/* Expandable Details */}
                {(entry.highlights.length > 0 || entry.tags.length > 0) && (
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => toggleExpand(entry.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 transition hover:text-indigo-500 dark:text-sky-400 dark:hover:text-sky-300"
                    >
                      <span>
                        {isExpanded
                          ? "Hide key impact & stack"
                          : `Show key impact & stack (${entry.highlights.length})`}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="mt-3 space-y-3 border-t border-slate-100 pt-3 dark:border-slate-800/80">
                        {entry.highlights.length > 0 && (
                          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                            {entry.highlights.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2.5">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 dark:bg-sky-400" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {entry.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {entry.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
