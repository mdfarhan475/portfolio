import React from "react";
import type { SkillItem } from "@/lib/data";
import { getProficiencyLabel } from "@/lib/utils";
import { Cpu } from "lucide-react";

export function SkillsSection({ skills }: { skills: SkillItem[] }) {
  const grouped = skills.reduce<Record<string, SkillItem[]>>((acc, skill) => {
    const key = skill.category || "General";
    if (!acc[key]) acc[key] = [];
    acc[key].push(skill);
    return acc;
  }, {});

  const categories = Object.keys(grouped);

  return (
    <section
      id="skills"
      className="border-y border-slate-200/80 bg-slate-50/70 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#090d16]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-sky-400">
            Technical Proficiency
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Core Skills
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
            Mobile development, tools, digital marketing and language skills, managed dynamically from the Admin Dashboard.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {categories.map((category) => (
            <div
              key={category}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0d131f]"
            >
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3 dark:border-slate-800">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-sky-500/15 dark:text-sky-400">
                  <Cpu className="h-4 w-4" />
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {category}
                </h3>
              </div>

              <div className="mt-5 space-y-4">
                {grouped[category].map((skill) => (
                  <div key={skill.id}>
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <span className="font-semibold text-slate-800 dark:text-slate-100">
                        {skill.name}
                      </span>
                      <div className="flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                        <span>{skill.yearsExperience}</span>
                        <span>•</span>
                        <span className="font-semibold text-indigo-600 dark:text-sky-400">
                          {skill.proficiency}%
                        </span>
                      </div>
                    </div>
                    <div
                      className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
                      role="progressbar"
                      aria-valuenow={skill.proficiency}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${skill.name} proficiency`}
                    >
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 transition-all duration-500 dark:from-sky-500 dark:to-emerald-400"
                        style={{ width: `${skill.proficiency}%` }}
                      />
                    </div>
                    <p className="mt-1 text-[11px] text-slate-400 dark:text-slate-500">
                      {getProficiencyLabel(skill.proficiency)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
