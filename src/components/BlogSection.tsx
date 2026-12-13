import React from "react";
import Link from "next/link";
import type { PostItem } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { ArrowRight, BookOpen, Clock, Eye } from "lucide-react";

export function BlogSection({ posts }: { posts: PostItem[] }) {
  const featuredPosts = posts.slice(0, 4);

  return (
    <section
      id="blog"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-sky-400">
            Technical Writing
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Blog &amp; Learning Notes
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
            Markdown articles on Android, Kotlin, Firebase and digital marketing, with syntax-highlighted code and reading times.
          </p>
        </div>

        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 self-start rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-500/50 dark:hover:text-sky-300"
        >
          All Articles ({posts.length})
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {featuredPosts.map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-[#0d131f] dark:hover:border-sky-500/40"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-mono">{formatDate(post.createdAt)}</span>
                <div className="flex items-center gap-3 font-mono">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readingTimeMinutes} min read
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Eye className="h-3.5 w-3.5" />
                    {post.views}
                  </span>
                </div>
              </div>

              <h3 className="mt-3 text-lg font-bold tracking-tight text-slate-900 transition group-hover:text-indigo-600 sm:text-xl dark:text-white dark:group-hover:text-sky-400">
                {post.title}
              </h3>

              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-indigo-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-indigo-700 dark:bg-sky-500/15 dark:text-sky-300"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-sky-400">
                <BookOpen className="h-3.5 w-3.5" />
                Read Article
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
