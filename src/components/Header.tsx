"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="no-print sticky top-0 z-50 border-b border-border-primary bg-bg-primary/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-gradient-start to-gradient-end">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
              <path d="M16 3h-8a2 2 0 0 0-2 2v2h12V5a2 2 0 0 0-2-2z" />
            </svg>
          </div>
          <span className="text-lg font-semibold tracking-tight text-text-primary">
            Briefcase
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          <Link
            href="/"
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              pathname === "/"
                ? "bg-bg-card text-text-primary"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            Home
          </Link>
          <Link
            href="/generate"
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              pathname === "/generate"
                ? "bg-bg-card text-text-primary"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            Generate
          </Link>
          <Link
            href="/history"
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              pathname === "/history"
                ? "bg-bg-card text-text-primary"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            History
          </Link>
        </nav>
      </div>
    </header>
  );
}
