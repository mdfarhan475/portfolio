import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getSiteProfile } from "@/lib/data";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { PageViewTracker } from "@/components/PageViewTracker";
import { formatDate } from "@/lib/utils";
import { ArrowLeft, Calendar, Clock, Eye } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, profile] = await Promise.all([
    getPostBySlug(slug),
    getSiteProfile(),
  ]);

  if (!post) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <PageViewTracker
        endpoint={`/api/posts/${encodeURIComponent(post.slug)}/view`}
      />
      <Navbar ownerName={profile?.fullName} />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-sky-400"
        >
          <ArrowLeft className="h-4 w-4" />
          All Articles
        </Link>

        <article className="mt-6">
          <header className="border-b border-slate-200 pb-8 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {formatDate(post.createdAt)}
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {post.readingTimeMinutes} min read
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Eye className="h-3.5 w-3.5" />
                {post.views} views
              </span>
            </div>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                {post.excerpt}
              </p>
            )}

            <div className="mt-5 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-indigo-50 px-2.5 py-1 font-mono text-xs font-medium text-indigo-700 dark:bg-sky-500/15 dark:text-sky-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </header>

          {post.coverImage && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.coverImage}
                alt={post.title}
                className="aspect-video w-full object-cover"
              />
            </div>
          )}

          <div className="mt-8">
            <MarkdownRenderer content={post.content} />
          </div>
        </article>
      </main>

      <Footer profile={profile} />
    </div>
  );
}
