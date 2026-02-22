"use client";

import { useState } from "react";
import type { DossierInput } from "@/types/dossier";

interface GenerateFormProps {
  onSubmit: (input: DossierInput) => void;
  isLoading: boolean;
}

export function GenerateForm({ onSubmit, isLoading }: GenerateFormProps) {
  const [personName, setPersonName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [role, setRole] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [context, setContext] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!personName.trim() || !companyName.trim()) return;
    onSubmit({
      personName: personName.trim(),
      companyName: companyName.trim(),
      role: role.trim() || undefined,
      linkedinUrl: linkedinUrl.trim() || undefined,
      context: context.trim() || undefined,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="personName"
            className="mb-1.5 block text-sm font-medium text-text-secondary"
          >
            Person Name <span className="text-accent-rose">*</span>
          </label>
          <input
            id="personName"
            type="text"
            required
            value={personName}
            onChange={(e) => setPersonName(e.target.value)}
            placeholder="e.g. Sarah Chen"
            className="w-full rounded-lg border border-border-primary bg-bg-input px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue focus:outline-none focus:ring-1 focus:ring-accent-blue"
          />
        </div>
        <div>
          <label
            htmlFor="companyName"
            className="mb-1.5 block text-sm font-medium text-text-secondary"
          >
            Company Name <span className="text-accent-rose">*</span>
          </label>
          <input
            id="companyName"
            type="text"
            required
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="e.g. Acme Corp"
            className="w-full rounded-lg border border-border-primary bg-bg-input px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue focus:outline-none focus:ring-1 focus:ring-accent-blue"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="role"
          className="mb-1.5 block text-sm font-medium text-text-secondary"
        >
          Role / Title{" "}
          <span className="text-text-muted">(optional)</span>
        </label>
        <input
          id="role"
          type="text"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="e.g. CEO & Co-founder"
          className="w-full rounded-lg border border-border-primary bg-bg-input px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue focus:outline-none focus:ring-1 focus:ring-accent-blue"
        />
      </div>

      <div>
        <label
          htmlFor="linkedinUrl"
          className="mb-1.5 block text-sm font-medium text-text-secondary"
        >
          LinkedIn URL{" "}
          <span className="text-text-muted">(optional)</span>
        </label>
        <input
          id="linkedinUrl"
          type="url"
          value={linkedinUrl}
          onChange={(e) => setLinkedinUrl(e.target.value)}
          placeholder="https://linkedin.com/in/..."
          className="w-full rounded-lg border border-border-primary bg-bg-input px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue focus:outline-none focus:ring-1 focus:ring-accent-blue"
        />
      </div>

      <div>
        <label
          htmlFor="context"
          className="mb-1.5 block text-sm font-medium text-text-secondary"
        >
          Meeting Context{" "}
          <span className="text-text-muted">(optional)</span>
        </label>
        <textarea
          id="context"
          rows={3}
          value={context}
          onChange={(e) => setContext(e.target.value)}
          placeholder="e.g. Series A discussion, introductory call, board meeting..."
          className="w-full resize-none rounded-lg border border-border-primary bg-bg-input px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue focus:outline-none focus:ring-1 focus:ring-accent-blue"
        />
      </div>

      <button
        type="submit"
        disabled={isLoading || !personName.trim() || !companyName.trim()}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-gradient-start to-gradient-end px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent-blue/20 transition-all hover:shadow-xl hover:shadow-accent-blue/30 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isLoading ? (
          <>
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            Generating Dossier...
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
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            Generate Dossier
          </>
        )}
      </button>
    </form>
  );
}
