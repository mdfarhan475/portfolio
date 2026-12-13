import React from "react";
import Link from "next/link";
import { getPublicPortfolioData } from "@/lib/data";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BlogArchiveClient } from "@/components/BlogArchiveClient";
import { ArrowLeft } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function BlogIndexPage() {
  const { profile, posts } = await getPublicPortfolioData();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar ownerName={profile?.fullName} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-sky-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>

        <div className="mt-5">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-sky-400">
            Technical Journal
          </p>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            All Articles
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
            Notes on Android with Kotlin, Firebase, Room and SEO.
          </p>
        </div>

        <BlogArchiveClient posts={posts} />
      </main>
      <Footer profile={profile} />
    </div>
  );
}
