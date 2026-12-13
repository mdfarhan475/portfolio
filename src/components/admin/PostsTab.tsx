"use client";

import React, { useState } from "react";
import type { PostItem } from "@/lib/data";
import { calculateReadingTime, formatDate, slugify } from "@/lib/utils";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import {
  Clock,
  Edit3,
  ExternalLink,
  Eye,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";

interface PostFormState {
  id?: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  tags: string;
  coverImage: string;
  published: boolean;
}

const DEFAULT_MD = `## Introduction

Write your technical deep dive in **Markdown** with GitHub-flavored tables and fenced code blocks.

\`\`\`typescript
export function greet(engineer: string): string {
  return \`Hello, \${engineer}!\`;
}
\`\`\`
`;

export function PostsTab({
  posts,
  onChange,
}: {
  posts: PostItem[];
  onChange: (next: PostItem[]) => void;
}) {
  const [editing, setEditing] = useState<PostFormState | null>(null);
  const [previewMode, setPreviewMode] = useState<"split" | "edit" | "preview">(
    "split"
  );
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const startCreate = () => {
    setFeedback(null);
    setEditing({
      title: "",
      slug: "",
      excerpt: "",
      content: DEFAULT_MD,
      tags: "Architecture, TypeScript",
      coverImage: "",
      published: true,
    });
  };

  const startEdit = (p: PostItem) => {
    setFeedback(null);
    setEditing({
      id: p.id,
      title: p.title,
      slug: p.slug,
      excerpt: p.excerpt,
      content: p.content,
      tags: p.tags.join(", "),
      coverImage: p.coverImage,
      published: p.published,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setFeedback(null);

    try {
      const url = editing.id
        ? `/api/admin/posts/${editing.id}`
        : "/api/admin/posts";
      const method = editing.id ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editing),
      });
      const json = await res.json();
      if (!res.ok) {
        setFeedback(json.error || "Could not save blog post.");
        setSaving(false);
        return;
      }

      const saved: PostItem = json.post;
      if (editing.id) {
        onChange(posts.map((p) => (p.id === saved.id ? saved : p)));
      } else {
        onChange([saved, ...posts]);
      }
      setEditing(null);
    } catch {
      setFeedback("Network error while saving post.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this blog post permanently?")) return;
    const res = await fetch(`/api/admin/posts/${id}`, { method: "DELETE" });
    if (res.ok) {
      onChange(posts.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Blog Posts Manager ({posts.length})
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Author technical articles with live Markdown &amp; syntax-highlighted preview.
          </p>
        </div>
        {!editing && (
          <button
            type="button"
            onClick={startCreate}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500 dark:bg-sky-500 dark:text-slate-950"
          >
            <Plus className="h-4 w-4" />
            New Article
          </button>
        )}
      </div>

      {editing && (
        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0d131f]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {editing.id ? "Edit Article" : "Write New Article"}
              </h3>
              <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                Estimated reading time:{" "}
                {calculateReadingTime(editing.content)} min read
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs dark:border-slate-700 dark:bg-slate-900">
                {(["split", "edit", "preview"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setPreviewMode(m)}
                    className={`rounded-md px-2.5 py-1 font-medium capitalize ${
                      previewMode === m
                        ? "bg-white text-indigo-600 shadow-xs dark:bg-slate-800 dark:text-sky-400"
                        : "text-slate-500"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Article Title *
              </label>
              <input
                type="text"
                required
                value={editing.title}
                onChange={(e) => {
                  const title = e.target.value;
                  setEditing({
                    ...editing,
                    title,
                    slug: editing.id ? editing.slug : slugify(title),
                  });
                }}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                URL Slug
              </label>
              <input
                type="text"
                value={editing.slug}
                onChange={(e) =>
                  setEditing({ ...editing, slug: slugify(e.target.value) })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Excerpt
              </label>
              <input
                type="text"
                value={editing.excerpt}
                onChange={(e) =>
                  setEditing({ ...editing, excerpt: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Category Tags (comma-separated)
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
          </div>

          {/* Live Markdown Split Editor */}
          <div
            className={`grid gap-4 ${
              previewMode === "split" ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"
            }`}
          >
            {previewMode !== "preview" && (
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Markdown Source *
                </label>
                <textarea
                  required
                  rows={16}
                  value={editing.content}
                  onChange={(e) =>
                    setEditing({ ...editing, content: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-mono text-xs leading-relaxed text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:bg-slate-950"
                />
              </div>
            )}

            {previewMode !== "edit" && (
              <div>
                <span className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Live Markdown Preview
                </span>
                <div className="mt-1 h-[360px] overflow-y-auto rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-700 dark:bg-slate-950/60">
                  <MarkdownRenderer content={editing.content} />
                </div>
              </div>
            )}
          </div>

          <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={editing.published}
              onChange={(e) =>
                setEditing({ ...editing, published: e.target.checked })
              }
              className="h-4 w-4 rounded border-slate-300 text-indigo-600"
            />
            Publish immediately
          </label>

          {feedback && (
            <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
              {feedback}
            </p>
          )}

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-60 dark:bg-sky-500 dark:text-slate-950"
            >
              <Save className="h-4 w-4" />
              {saving ? "Saving..." : "Save Article"}
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {posts.map((post) => (
          <div
            key={post.id}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-[#0d131f]"
          >
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="truncate text-sm font-bold text-slate-900 dark:text-white">
                  {post.title}
                </h3>
                {!post.published && (
                  <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    Draft
                  </span>
                )}
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-3 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                <span>{formatDate(post.createdAt)}</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {post.readingTimeMinutes} min
                </span>
                <span className="inline-flex items-center gap-1">
                  <Eye className="h-3 w-3" /> {post.views}
                </span>
                <span>{post.tags.map((t) => `#${t}`).join(" ")}</span>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <a
                href={`/blog/${post.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Read
              </a>
              <button
                type="button"
                onClick={() => startEdit(post)}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
              >
                <Edit3 className="h-3.5 w-3.5" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(post.id)}
                className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-100 dark:bg-rose-950/50 dark:text-rose-400"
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
