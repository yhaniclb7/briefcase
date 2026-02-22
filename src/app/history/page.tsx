"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { DossierCard } from "@/components/DossierCard";
import { DossierActions } from "@/components/DossierActions";
import type { DossierHistoryEntry } from "@/types/dossier";

export default function HistoryPage() {
  const [history, setHistory] = useState<DossierHistoryEntry[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("briefcase-history");
      if (stored) {
        setHistory(JSON.parse(stored));
      }
    } catch {
      // ignore
    }
    setMounted(true);
  }, []);

  function handleDelete(id: string) {
    const updated = history.filter((h) => h.id !== id);
    setHistory(updated);
    localStorage.setItem("briefcase-history", JSON.stringify(updated));
    if (selectedId === id) setSelectedId(null);
  }

  function handleClearAll() {
    setHistory([]);
    setSelectedId(null);
    localStorage.removeItem("briefcase-history");
  }

  const selected = history.find((h) => h.id === selectedId);

  if (!mounted) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-border-primary border-t-accent-blue" />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">
            Dossier History
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            {history.length} dossier{history.length !== 1 ? "s" : ""} saved
            locally
          </p>
        </div>
        {history.length > 0 && !selected && (
          <button
            onClick={handleClearAll}
            className="rounded-lg border border-accent-rose/30 px-4 py-2 text-sm font-medium text-accent-rose transition-colors hover:bg-accent-rose/10"
          >
            Clear All
          </button>
        )}
        {selected && (
          <button
            onClick={() => setSelectedId(null)}
            className="inline-flex items-center gap-2 rounded-lg border border-border-primary px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-bg-card"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back to List
          </button>
        )}
      </div>

      {/* Selected Dossier View */}
      {selected && (
        <div>
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gradient-start to-gradient-end text-xl font-bold text-white">
              {selected.personName
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)
                .toUpperCase()}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-text-primary">
                {selected.personName}
              </h2>
              <p className="text-sm text-text-secondary">
                {selected.dossier.input.role &&
                  `${selected.dossier.input.role} @ `}
                {selected.companyName}
                <span className="text-text-muted">
                  {" "}
                  &bull;{" "}
                  {new Date(selected.generatedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </p>
            </div>
          </div>

          <div className="mb-6">
            <DossierActions dossier={selected.dossier} />
          </div>

          <div className="space-y-4">
            {[
              selected.dossier.sections.personBio,
              selected.dossier.sections.companyOverview,
              selected.dossier.sections.recentNews,
              selected.dossier.sections.talkingPoints,
              selected.dossier.sections.keyQuestions,
              selected.dossier.sections.dealAngles,
            ].map((section, i) => (
              <DossierCard
                key={section.title}
                section={section}
                defaultOpen={true}
                index={i}
              />
            ))}
          </div>
        </div>
      )}

      {/* History List */}
      {!selected && history.length === 0 && (
        <div className="rounded-2xl border border-border-primary bg-bg-card py-16 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-bg-secondary">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-text-muted"
            >
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
              <path d="M16 3h-8a2 2 0 0 0-2 2v2h12V5a2 2 0 0 0-2-2z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-text-primary">
            No dossiers yet
          </h3>
          <p className="mt-2 text-sm text-text-secondary">
            Generate your first dossier and it will appear here.
          </p>
          <Link
            href="/generate"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-gradient-start to-gradient-end px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-accent-blue/20 transition-all hover:shadow-xl hover:shadow-accent-blue/30"
          >
            Generate a Dossier
          </Link>
        </div>
      )}

      {!selected && history.length > 0 && (
        <div className="space-y-3">
          {history.map((entry) => (
            <div
              key={entry.id}
              className="group flex items-center justify-between rounded-xl border border-border-primary bg-bg-card p-4 transition-colors hover:bg-bg-card-hover"
            >
              <button
                onClick={() => setSelectedId(entry.id)}
                className="flex flex-1 items-center gap-4 text-left"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-gradient-start to-gradient-end text-sm font-bold text-white">
                  {entry.personName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-text-primary">
                    {entry.personName}
                  </div>
                  <div className="text-sm text-text-secondary">
                    {entry.companyName}
                    <span className="text-text-muted">
                      {" "}
                      &bull;{" "}
                      {new Date(entry.generatedAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-text-muted"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(entry.id);
                }}
                className="ml-3 rounded-lg p-2 text-text-muted opacity-0 transition-all hover:bg-accent-rose/10 hover:text-accent-rose group-hover:opacity-100"
                title="Delete dossier"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-2 14H7L5 6" />
                  <path d="M10 11v6" />
                  <path d="M14 11v6" />
                  <path d="M9 6V4h6v2" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
