"use client";

import React, { useState } from "react";
import type { TimelineItem } from "@/lib/data";
import { Edit3, Plus, Save, Trash2, X } from "lucide-react";

interface TimelineFormState {
  id?: number;
  type: "experience" | "education";
  title: string;
  organization: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  summary: string;
  highlights: string;
  tags: string;
  sortOrder: number;
}

export function TimelineTab({
  timeline,
  onChange,
}: {
  timeline: TimelineItem[];
  onChange: (next: TimelineItem[]) => void;
}) {
  const [editing, setEditing] = useState<TimelineFormState | null>(null);
  const [saving, setSaving] = useState(false);

  const startCreate = () => {
    setEditing({
      type: "experience",
      title: "",
      organization: "",
      location: "",
      startDate: "Jan 2025",
      endDate: "Present",
      current: true,
      summary: "",
      highlights: "",
      tags: "",
      sortOrder: timeline.length + 1,
    });
  };

  const startEdit = (item: TimelineItem) => {
    setEditing({
      id: item.id,
      type: item.type,
      title: item.title,
      organization: item.organization,
      location: item.location,
      startDate: item.startDate,
      endDate: item.endDate,
      current: item.current,
      summary: item.summary,
      highlights: item.highlights.join("\n"),
      tags: item.tags.join(", "),
      sortOrder: item.sortOrder,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);

    try {
      const url = editing.id
        ? `/api/admin/timeline/${editing.id}`
        : "/api/admin/timeline";
      const method = editing.id ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editing),
      });
      if (res.ok) {
        const { entry } = await res.json();
        if (editing.id) {
          onChange(timeline.map((t) => (t.id === entry.id ? entry : t)));
        } else {
          onChange([entry, ...timeline]);
        }
        setEditing(null);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this timeline milestone?")) return;
    const res = await fetch(`/api/admin/timeline/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      onChange(timeline.filter((t) => t.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Timeline Manager ({timeline.length})
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Manage work experience and academic education milestones.
          </p>
        </div>
        {!editing && (
          <button
            type="button"
            onClick={startCreate}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 dark:bg-sky-500 dark:text-slate-950"
          >
            <Plus className="h-4 w-4" />
            Add Milestone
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
              {editing.id ? "Edit Milestone" : "New Milestone"}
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
                Type
              </label>
              <select
                value={editing.type}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    type:
                      e.target.value === "education"
                        ? "education"
                        : "experience",
                  })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
              >
                <option value="experience">Experience</option>
                <option value="education">Education</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Role / Degree *
              </label>
              <input
                type="text"
                required
                value={editing.title}
                onChange={(e) =>
                  setEditing({ ...editing, title: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Organization / University *
              </label>
              <input
                type="text"
                required
                value={editing.organization}
                onChange={(e) =>
                  setEditing({ ...editing, organization: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Start Date
              </label>
              <input
                type="text"
                value={editing.startDate}
                onChange={(e) =>
                  setEditing({ ...editing, startDate: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                End Date
              </label>
              <input
                type="text"
                value={editing.endDate}
                onChange={(e) =>
                  setEditing({ ...editing, endDate: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Location
              </label>
              <input
                type="text"
                value={editing.location}
                onChange={(e) =>
                  setEditing({ ...editing, location: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Summary
            </label>
            <textarea
              rows={2}
              value={editing.summary}
              onChange={(e) =>
                setEditing({ ...editing, summary: e.target.value })
              }
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Expandable Highlights (one bullet per line)
            </label>
            <textarea
              rows={4}
              value={editing.highlights}
              onChange={(e) =>
                setEditing({ ...editing, highlights: e.target.value })
              }
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Tags (comma-separated)
              </label>
              <input
                type="text"
                value={editing.tags}
                onChange={(e) =>
                  setEditing({ ...editing, tags: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
            <div className="flex items-end gap-4 pb-1">
              <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={editing.current}
                  onChange={(e) =>
                    setEditing({ ...editing, current: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600"
                />
                Current role
              </label>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 dark:bg-sky-500 dark:text-slate-950"
            >
              <Save className="h-4 w-4" />
              {saving ? "Saving..." : "Save Milestone"}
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

      <div className="space-y-3">
        {timeline.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-[#0d131f]"
          >
            <div>
              <span className="font-mono text-[11px] uppercase text-indigo-600 dark:text-sky-400">
                {item.type} · {item.startDate} — {item.endDate}
              </span>
              <h3 className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                {item.title} — {item.organization}
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {item.summary}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => startEdit(item)}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <Edit3 className="h-3.5 w-3.5" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-600 dark:bg-rose-950/50 dark:text-rose-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
