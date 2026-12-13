"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/components/ThemeProvider";
import {
  FileText,
  Menu,
  Monitor,
  Moon,
  ShieldCheck,
  Sun,
  Terminal,
  X,
} from "lucide-react";

const NAV_LINKS = [
  { label: "Timeline", href: "/#timeline" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Blog", href: "/blog" },
  { label: "GitHub", href: "/#github" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar({ ownerName = "Md Farhan Shariar Nirzon" }: { ownerName?: string }) {
  const { theme, preference, mounted, toggleTheme, setPreference } = useTheme();
  const pathname = usePathname();
  const [openAtPath, setOpenAtPath] = useState<string | null>(null);
  const drawerOpen = openAtPath === pathname;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenAtPath(null);
    };
    if (drawerOpen) {
      document.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const initials = ownerName
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="no-print sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#070a11]/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 font-mono text-sm font-bold text-white shadow-sm dark:bg-sky-500 dark:text-slate-950">
            {initials || <Terminal className="h-4 w-4" />}
          </span>
          <span className="text-base font-semibold truncate max-w-[160px] sm:max-w-none">
            {ownerName}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1"
        >
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/blog" && pathname.startsWith("/blog");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-indigo-50 text-indigo-700 dark:bg-sky-500/15 dark:text-sky-300"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden md:flex items-center gap-2">
          <Link
            href="/resume"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-xs transition hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-500/50 dark:hover:text-sky-300"
          >
            <FileText className="h-4 w-4" />
            Resume
          </Link>

          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            title="Admin Dashboard"
          >
            <ShieldCheck className="h-4 w-4" />
            Admin
          </Link>

          <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                mounted && theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              title={`Theme: ${mounted ? (preference === "system" ? `System (${theme})` : theme) : "auto"}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-700 transition hover:bg-white hover:shadow-xs dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {mounted && theme === "dark" ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-indigo-600" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setPreference("system")}
              aria-label="Use system OS theme"
              title="Match OS theme preference"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-md transition ${
                mounted && preference === "system"
                  ? "bg-white text-indigo-600 shadow-xs dark:bg-slate-800 dark:text-sky-400"
                  : "text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            {mounted && theme === "dark" ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-indigo-600" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setOpenAtPath(pathname)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Accessible Mobile Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setOpenAtPath(null)}
            aria-hidden="true"
          />
          <aside
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed right-0 top-0 flex h-dvh w-72 max-w-[85vw] flex-col justify-between border-l border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-[#0d131f]"
          >
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
                <span className="font-semibold text-slate-900 dark:text-white">
                  Navigation
                </span>
                <button
                  type="button"
                  onClick={() => setOpenAtPath(null)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-4 flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenAtPath(null)}
                    className="rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 transition hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-sky-400"
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="my-2 border-t border-slate-200 dark:border-slate-800" />
                <Link
                  href="/resume"
                  onClick={() => setOpenAtPath(null)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <FileText className="h-4 w-4 text-indigo-600 dark:text-sky-400" />
                  Resume (Printable)
                </Link>
                <Link
                  href="/admin"
                  onClick={() => setOpenAtPath(null)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  Admin Dashboard
                </Link>
              </nav>
            </div>

            <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Theme Preference
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                {(["light", "dark", "system"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setPreference(opt)}
                    className={`rounded-md px-2 py-1.5 text-xs font-medium capitalize transition ${
                      preference === opt
                        ? "bg-indigo-600 text-white dark:bg-sky-500 dark:text-slate-950"
                        : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
