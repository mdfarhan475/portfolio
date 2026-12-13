"use client";

import React, { useState } from "react";
import type { SkillItem } from "@/lib/data";
import { Edit3, Plus, Save, Trash2, X } from "lucide-react";

const CATEGORIES = [
  "Mobile Development",
  "Backend & Tools",
  "Digital Marketing",
  "General",
  "Languages",
];

interface SkillFormState {
  id?: number;
  name: string;
  category: string;
  proficiency: number;
  yearsExperience: string;
  sortOrder: number;
}

export function SkillsTab({
  skills,
  onChange,
}: {
  skills: SkillItem[];
  onChange: (next: SkillItem[]) => void;
}) {
  const [editing, setEditing] = useState<SkillFormState | null>(null);
  const [saving, setSaving] = useState(false);

  const startCreate = () => {
    setEditing({
      name: "",
      category: "Mobile Development",
      proficiency: 85,
      yearsExperience: "2+ yrs",
      sortOrder: skills.length + 1,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);

    try {
      const url = editing.id
        ? `/api/admin/skills/${editing.id}`
        : "/api/admin/skills";
      const method = editing.id ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editing),
      });
      if (res.ok) {
        const { skill } = await res.json();
        if (editing.id) {
          onChange(skills.map((s) => (s.id === skill.id ? skill : s)));
        } else {
          onChange([...skills, skill]);
        }
        setEditing(null);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this skill?")) return;
    const res = await fetch(`/api/admin/skills/${id}`, { method: "DELETE" });
    if (res.ok) {
      onChange(skills.filter((s) => s.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Skills &amp; Proficiency ({skills.length})
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Manage technical competencies and proficiency meters.
          </p>
        </div>
        {!editing && (
          <button
            type="button"
            onClick={startCreate}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500 dark:bg-sky-500 dark:text-slate-950"
          >
            <Plus className="h-4 w-4" />
            Add Skill
          </button>
        )}
      </div>

      {editing && (
        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0d131f]"
        >
          <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {editing.id ? "Edit Skill" : "New Skill"}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Skill Name *
              </label>
              <input
                type="text"
                required
                value={editing.name}
                onChange={(e) =>
                  setEditing({ ...editing, name: e.target.value })
                }
                placeholder="Jetpack Compose"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Category
              </label>
              <select
                value={editing.category}
                onChange={(e) =>
                  setEditing({ ...editing, category: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Years Experience
              </label>
              <input
                type="text"
                value={editing.yearsExperience}
                onChange={(e) =>
                  setEditing({ ...editing, yearsExperience: e.target.value })
                }
                placeholder="3+ yrs"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
              <span>Proficiency Level</span>
              <span className="font-mono text-indigo-600 dark:text-sky-400">
                {editing.proficiency}%
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={100}
              value={editing.proficiency}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  proficiency: Number(e.target.value),
                })
              }
              className="mt-2 w-full accent-indigo-600 dark:accent-sky-400"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 dark:bg-sky-500 dark:text-slate-950"
            >
              <Save className="h-4 w-4" />
              {saving ? "Saving..." : "Save Skill"}
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill) => (
          <div
            key={skill.id}
            className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0d131f]"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="font-mono text-[11px] text-indigo-600 dark:text-sky-400">
                  {skill.category}
                </span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {skill.name}
                </h3>
              </div>
              <span className="font-mono text-sm font-bold text-slate-700 dark:text-slate-200">
                {skill.proficiency}%
              </span>
            </div>

            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-indigo-600 dark:bg-sky-500"
                style={{ width: `${skill.proficiency}%` }}
              />
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>{skill.yearsExperience}</span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setEditing(skill)}
                  className="rounded-md p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800"
                  aria-label={`Edit ${skill.name}`}
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(skill.id)}
                  className="rounded-md p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                  aria-label={`Delete ${skill.name}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
