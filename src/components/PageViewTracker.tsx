"use client";

import { useEffect } from "react";

export function PageViewTracker({ endpoint }: { endpoint: string }) {
  useEffect(() => {
    const key = `viewed:${endpoint}`;
    if (typeof window !== "undefined" && !sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, "1");
      fetch(endpoint, { method: "POST" }).catch(() => {});
    }
  }, [endpoint]);

  return null;
}
