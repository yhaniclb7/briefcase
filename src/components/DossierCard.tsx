"use client";

import { useState } from "react";
import type { DossierSection } from "@/types/dossier";

interface DossierCardProps {
  section: DossierSection;
  defaultOpen?: boolean;
  index?: number;
}

export function DossierCard({
  section,
  defaultOpen = true,
  index = 0,
}: DossierCardProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div
      className="animate-fade-in-up overflow-hidden rounded-xl border border-border-primary bg-bg-card opacity-0"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between px-6 py-4 text-left transition-colors hover:bg-bg-card-hover"
      >
        <div className="flex items-center gap-3">
          <span className="text-xl">{section.icon}</span>
          <h3 className="text-base font-semibold text-text-primary">
            {section.title}
          </h3>
        </div>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`text-text-muted transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {isOpen && (
        <div className="border-t border-border-primary px-6 py-4">
          <ul className="space-y-2.5">
            {section.content.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
              >
                <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-accent-blue" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
