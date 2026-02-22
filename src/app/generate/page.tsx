"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { GenerateForm } from "@/components/GenerateForm";
import { DossierCard } from "@/components/DossierCard";
import { DossierActions } from "@/components/DossierActions";
import { LoadingDossier } from "@/components/LoadingDossier";
import type { Dossier, DossierInput, DossierHistoryEntry } from "@/types/dossier";

function saveDossierToHistory(dossier: Dossier) {
  try {
    const stored = localStorage.getItem("briefcase-history");
    const history: DossierHistoryEntry[] = stored ? JSON.parse(stored) : [];
    history.unshift({
      id: dossier.id,
      personName: dossier.input.personName,
      companyName: dossier.input.companyName,
      generatedAt: dossier.generatedAt,
      dossier,
    });
    // Keep last 50 dossiers
    if (history.length > 50) history.length = 50;
    localStorage.setItem("briefcase-history", JSON.stringify(history));
  } catch {
    // localStorage may be full or unavailable
  }
}

export default function GeneratePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [dossier, setDossier] = useState<Dossier | null>(null);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function handleGenerate(input: DossierInput) {
    setIsLoading(true);
    setError(null);
    setDossier(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to generate dossier");
      }

      const data: Dossier = await res.json();
      setDossier(data);
      saveDossierToHistory(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }

  const sections = dossier
    ? [
        dossier.sections.personBio,
        dossier.sections.companyOverview,
        dossier.sections.recentNews,
        dossier.sections.talkingPoints,
        dossier.sections.keyQuestions,
        dossier.sections.dealAngles,
      ]
    : [];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Form Section */}
      {!dossier && !isLoading && (
        <div className="animate-fade-in-up">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-text-primary">
              Generate a Dossier
            </h1>
            <p className="mt-2 text-text-secondary">
              Enter the details of who you&apos;re meeting with. We&apos;ll do the rest.
            </p>
          </div>

          <div className="mx-auto max-w-2xl rounded-2xl border border-border-primary bg-bg-card p-6 sm:p-8">
            <GenerateForm onSubmit={handleGenerate} isLoading={isLoading} />
          </div>

          {error && (
            <div className="mx-auto mt-4 max-w-2xl rounded-lg border border-accent-rose/30 bg-accent-rose/10 px-4 py-3 text-center text-sm text-accent-rose">
              {error}
            </div>
          )}
        </div>
      )}

      {/* Loading State */}
      {isLoading && <LoadingDossier />}

      {/* Dossier View */}
      {dossier && !isLoading && (
        <div>
          {/* Dossier Header */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gradient-start to-gradient-end text-xl font-bold text-white">
                {dossier.input.personName
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-text-primary">
                  {dossier.input.personName}
                </h1>
                <p className="text-sm text-text-secondary">
                  {dossier.input.role && `${dossier.input.role} @ `}
                  {dossier.input.companyName}
                  {dossier.input.context && (
                    <span className="text-text-muted">
                      {" "}
                      &bull; {dossier.input.context}
                    </span>
                  )}
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setDossier(null);
                setError(null);
              }}
              className="no-print inline-flex items-center gap-2 self-start rounded-lg border border-border-primary bg-bg-card px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-bg-card-hover hover:text-text-primary"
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
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              New Dossier
            </button>
          </div>

          {/* Actions bar */}
          <div className="mb-6">
            <DossierActions dossier={dossier} />
          </div>

          {/* Section Cards */}
          <div className="space-y-4">
            {sections.map((section, i) => (
              <DossierCard
                key={section.title}
                section={section}
                defaultOpen={true}
                index={i}
              />
            ))}
          </div>

          {/* Bottom actions */}
          <div className="no-print mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => {
                setDossier(null);
                setError(null);
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-gradient-start to-gradient-end px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-accent-blue/20 transition-all hover:shadow-xl hover:shadow-accent-blue/30"
            >
              Generate Another Dossier
            </button>
            <button
              onClick={() => router.push("/history")}
              className="inline-flex items-center gap-2 rounded-lg border border-border-primary px-6 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:bg-bg-card hover:text-text-primary"
            >
              View History
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
