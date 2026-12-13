"use client";

import React, { useState } from "react";
import type { MessageRow } from "@/db/schema";
import { formatDate } from "@/lib/utils";
import { Check, Inbox, Mail, MailOpen, Trash2 } from "lucide-react";

export function InboxTab({
  messages,
  onChange,
}: {
  messages: MessageRow[];
  onChange: (next: MessageRow[]) => void;
}) {
  const [filter, setFilter] = useState<"all" | "unread" | "read">("all");
  const [selectedId, setSelectedId] = useState<number | null>(
    messages[0]?.id ?? null
  );

  const filtered = messages.filter((m) => {
    if (filter === "unread") return !m.isRead;
    if (filter === "read") return m.isRead;
    return true;
  });

  const selected =
    messages.find((m) => m.id === selectedId) ?? filtered[0] ?? null;

  const toggleRead = async (msg: MessageRow, nextRead: boolean) => {
    const res = await fetch(`/api/admin/messages/${msg.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isRead: nextRead }),
    });
    if (res.ok) {
      const { message } = await res.json();
      onChange(messages.map((m) => (m.id === message.id ? message : m)));
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this message permanently?")) return;
    const res = await fetch(`/api/admin/messages/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      const next = messages.filter((m) => m.id !== id);
      onChange(next);
      if (selectedId === id) {
        setSelectedId(next[0]?.id ?? null);
      }
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Message Inbox ({messages.length})
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Messages submitted via your public contact form.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 text-xs dark:border-slate-800 dark:bg-slate-900">
          {(["all", "unread", "read"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-lg px-3 py-1.5 font-semibold capitalize ${
                filter === f
                  ? "bg-indigo-600 text-white dark:bg-sky-500 dark:text-slate-950"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center dark:border-slate-700">
          <Inbox className="mx-auto h-10 w-10 text-slate-400" />
          <p className="mt-2 text-sm font-medium text-slate-600 dark:text-slate-400">
            No {filter === "all" ? "" : filter} messages found.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Message List */}
          <div className="space-y-2.5 lg:col-span-5">
            {filtered.map((m) => {
              const active = selected?.id === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedId(m.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition ${
                    active
                      ? "border-indigo-500 bg-indigo-50/50 dark:border-sky-400 dark:bg-sky-500/10"
                      : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-[#0d131f]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                      {!m.isRead && (
                        <span className="h-2 w-2 rounded-full bg-indigo-600 dark:bg-sky-400" />
                      )}
                      {m.name}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {formatDate(m.createdAt)}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {m.subject}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                    {m.body}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Message Detail */}
          {selected && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-[#0d131f]">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                        selected.isRead
                          ? "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                          : "bg-indigo-100 text-indigo-700 dark:bg-sky-500/20 dark:text-sky-300"
                      }`}
                    >
                      {selected.isRead ? "Read" : "Unread"}
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      {formatDate(selected.createdAt)}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                    {selected.subject}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    From <strong className="text-slate-900 dark:text-white">{selected.name}</strong>{" "}
                    &lt;{selected.email}&gt;
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleRead(selected, !selected.isRead)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {selected.isRead ? (
                      <>
                        <Mail className="h-3.5 w-3.5" /> Mark Unread
                      </>
                    ) : (
                      <>
                        <MailOpen className="h-3.5 w-3.5" /> Mark Read
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(selected.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-100 dark:bg-rose-950/50 dark:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </button>
                </div>
              </div>

              <div className="mt-5 whitespace-pre-wrap text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {selected.body}
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
                <a
                  href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: ${selected.subject}`)}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 dark:bg-sky-500 dark:text-slate-950"
                >
                  <Check className="h-3.5 w-3.5" />
                  Reply via Email Client
                </a>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
