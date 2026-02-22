"use client";

import { useState } from "react";
import type { Dossier } from "@/types/dossier";

interface DossierActionsProps {
  dossier: Dossier;
}

function dossierToMarkdown(dossier: Dossier): string {
  const { input, sections } = dossier;
  let md = `# Meeting Prep: ${input.personName} — ${input.companyName}\n`;
  if (input.role) md += `**Role:** ${input.role}\n`;
  if (input.context) md += `**Context:** ${input.context}\n`;
  md += `**Generated:** ${new Date(dossier.generatedAt).toLocaleDateString()}\n\n---\n\n`;

  const allSections = [
    sections.personBio,
    sections.companyOverview,
    sections.recentNews,
    sections.talkingPoints,
    sections.keyQuestions,
    sections.dealAngles,
  ];

  for (const section of allSections) {
    md += `## ${section.icon} ${section.title}\n\n`;
    for (const item of section.content) {
      md += `- ${item}\n`;
    }
    md += "\n";
  }

  return md;
}

export function DossierActions({ dossier }: DossierActionsProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const md = dossierToMarkdown(dossier);
    await navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handlePrint() {
    window.print();
  }

  return (
    <div className="no-print flex flex-wrap items-center gap-3">
      <button
        onClick={handleCopy}
        className="flex items-center gap-2 rounded-lg border border-border-primary bg-bg-card px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-bg-card-hover hover:text-text-primary"
      >
        {copied ? (
          <>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-accent-emerald"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
            Copied!
          </>
        ) : (
          <>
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
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            Copy as Markdown
          </>
        )}
      </button>

      <button
        onClick={handlePrint}
        className="flex items-center gap-2 rounded-lg border border-border-primary bg-bg-card px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-bg-card-hover hover:text-text-primary"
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
          <polyline points="6 9 6 2 18 2 18 9" />
          <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
          <rect x="6" y="14" width="12" height="8" />
        </svg>
        Print / Export PDF
      </button>

      <div className="flex items-center gap-1.5 rounded-lg bg-accent-emerald/10 px-3 py-2 text-sm font-medium text-accent-emerald">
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
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
        Prep time saved: ~{dossier.prepTimeSaved} min
      </div>
    </div>
  );
}
