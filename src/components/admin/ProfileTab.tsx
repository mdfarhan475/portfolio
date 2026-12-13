"use client";

import React, { useState } from "react";
import type { SiteProfile } from "@/lib/data";
import { CheckCircle2, Save } from "lucide-react";

export function ProfileTab({
  profile,
  onChange,
}: {
  profile: SiteProfile | null;
  onChange: (next: SiteProfile) => void;
}) {
  const [form, setForm] = useState({
    fullName: profile?.fullName ?? "Md Farhan Shariar Nirzon",
    headline: profile?.headline ?? "",
    typingRoles: profile?.typingRoles.join(", ") ?? "",
    bio: profile?.bio ?? "",
    location: profile?.location ?? "",
    email: profile?.email ?? "",
    githubUsername: profile?.githubUsername ?? "mdfarhan475",
    linkedinUrl: profile?.linkedinUrl ?? "",
    twitterUrl: profile?.twitterUrl ?? "",
    websiteUrl: profile?.websiteUrl ?? "",
    resumeSummary: profile?.resumeSummary ?? "",
    availableForWork: profile?.availableForWork ?? true,
  });
  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedToast(false);

    try {
      const res = await fetch("/api/admin/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        const json = await res.json();
        onChange(json.profile);
        setSavedToast(true);
        setTimeout(() => setSavedToast(false), 3000);
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSave}
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0d131f]"
    >
      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Site Profile &amp; GitHub Integration Settings
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Updates here reflect immediately across the Hero, Resume, Contact, and GitHub API sections.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
            Full Name
          </label>
          <input
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
            Location
          </label>
          <input
            type="text"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
          Hero Headline
        </label>
        <input
          type="text"
          value={form.headline}
          onChange={(e) => setForm({ ...form, headline: e.target.value })}
          className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
          Dynamic Typing Roles (comma-separated)
        </label>
        <input
          type="text"
          value={form.typingRoles}
          onChange={(e) => setForm({ ...form, typingRoles: e.target.value })}
          className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs dark:border-slate-700 dark:bg-slate-900"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
          Bio
        </label>
        <textarea
          rows={3}
          value={form.bio}
          onChange={(e) => setForm({ ...form, bio: e.target.value })}
          className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
          Resume Executive Summary
        </label>
        <textarea
          rows={3}
          value={form.resumeSummary}
          onChange={(e) => setForm({ ...form, resumeSummary: e.target.value })}
          className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
            Contact Email
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
            GitHub Username
          </label>
          <input
            type="text"
            value={form.githubUsername}
            onChange={(e) =>
              setForm({ ...form, githubUsername: e.target.value })
            }
            className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-900"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
            LinkedIn URL
          </label>
          <input
            type="url"
            value={form.linkedinUrl}
            onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
            X / Twitter URL
          </label>
          <input
            type="url"
            value={form.twitterUrl}
            onChange={(e) => setForm({ ...form, twitterUrl: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
          />
        </div>
      </div>

      <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
        <input
          type="checkbox"
          checked={form.availableForWork}
          onChange={(e) =>
            setForm({ ...form, availableForWork: e.target.checked })
          }
          className="h-4 w-4 rounded border-slate-300 text-indigo-600"
        />
        Display &quot;Available for select roles&quot; status badge
      </label>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-60 dark:bg-sky-500 dark:text-slate-950"
        >
          <Save className="h-4 w-4" />
          {saving ? "Saving..." : "Save Profile Settings"}
        </button>

        {savedToast && (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="h-4 w-4" />
            Profile saved!
          </span>
        )}
      </div>
    </form>
  );
}
