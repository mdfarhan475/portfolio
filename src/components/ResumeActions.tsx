"use client";

import React, { useEffect } from "react";
import { Download, Printer } from "lucide-react";

export function ResumeActions({
  markdownResume,
  fileName,
  autoPrint,
}: {
  markdownResume: string;
  fileName: string;
  autoPrint?: boolean;
}) {
  useEffect(() => {
    if (autoPrint) {
      const t = setTimeout(() => window.print(), 300);
      return () => clearTimeout(t);
    }
  }, [autoPrint]);

  const handleDownloadMarkdown = () => {
    const blob = new Blob([markdownResume], {
      type: "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="no-print flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
      >
        <Printer className="h-4 w-4" />
        Print / Save as PDF
      </button>
      <button
        type="button"
        onClick={handleDownloadMarkdown}
        className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
      >
        <Download className="h-4 w-4" />
        Download Resume (.md)
      </button>
    </div>
  );
}
