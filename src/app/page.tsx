"use client";

import { useState } from "react";
import Link from "next/link";
import { DossierCard } from "@/components/DossierCard";
import type { DossierSection } from "@/types/dossier";

const sampleSections: DossierSection[] = [
  {
    title: "Person Bio",
    icon: "\u{1F464}",
    content: [
      "Sarah Chen is CEO & Co-founder of Lumina AI, a Series B enterprise AI company backed by Sequoia and a16z.",
      "Previously VP of Engineering at Stripe, where she led the team that built Stripe Radar.",
      "Stanford CS PhD dropout. Published researcher in ML interpretability with 2,000+ citations.",
    ],
  },
  {
    title: "Talking Points",
    icon: "\u{1F4AC}",
    content: [
      "Their Series B was led by Sequoia at $180M valuation \u2014 ask about capital deployment strategy.",
      "Recent pivot from horizontal AI to vertical SaaS for healthcare \u2014 explore the strategic rationale.",
      "She has a reputation for technical depth \u2014 lead with product architecture questions.",
    ],
  },
  {
    title: "Key Questions",
    icon: "\u2753",
    content: [
      '"What\'s your current burn multiple, and how has it trended since the pivot?"',
      '"Which healthcare sub-vertical shows the strongest pull, and how big is that wedge market?"',
      '"What\'s your moat against Epic and Cerner building this in-house?"',
    ],
  },
];

export default function LandingPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleWaitlist(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  }

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden pb-20 pt-20 sm:pt-32">
        {/* Background gradient effects */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-b from-accent-blue/8 to-transparent blur-3xl" />
          <div className="absolute right-0 top-1/4 h-[400px] w-[400px] rounded-full bg-gradient-to-b from-gradient-end/5 to-transparent blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border-primary bg-bg-card px-4 py-1.5 text-sm text-text-secondary">
              <span className="h-2 w-2 animate-pulse rounded-full bg-accent-emerald" />
              AI-powered meeting intelligence
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
              Walk into every meeting{" "}
              <span className="bg-gradient-to-r from-gradient-start to-gradient-end bg-clip-text text-transparent">
                prepared.
              </span>
              <br />
              <span className="text-text-secondary">In 30 seconds.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-text-secondary">
              AI-powered meeting prep for investors, operators, and dealmakers.
              Generate comprehensive dossiers on anyone, instantly.
            </p>

            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/generate"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-gradient-start to-gradient-end px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-accent-blue/20 transition-all hover:shadow-xl hover:shadow-accent-blue/30"
              >
                Generate Your First Dossier &mdash; Free
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
              <div className="flex items-center gap-2 text-sm text-text-muted">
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
                Saves ~45 min per meeting
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-border-primary bg-bg-secondary/50">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 px-4 py-8 sm:grid-cols-4 sm:px-6 lg:px-8">
          {[
            { value: "30s", label: "Average generation" },
            { value: "45min", label: "Prep time saved" },
            { value: "6", label: "Intel sections" },
            { value: "100%", label: "Client-side privacy" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-text-primary">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-text-muted">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Sample Dossier Preview */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-bold text-text-primary sm:text-3xl">
              What you get in every dossier
            </h2>
            <p className="mt-3 text-text-secondary">
              Comprehensive intelligence, structured for quick scanning before
              any meeting.
            </p>
          </div>

          <div className="mx-auto max-w-3xl space-y-4">
            <div className="mb-6 rounded-xl border border-border-primary bg-bg-card p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-gradient-start to-gradient-end text-lg font-bold text-white">
                  SC
                </div>
                <div>
                  <div className="font-semibold text-text-primary">
                    Sarah Chen
                  </div>
                  <div className="text-sm text-text-muted">
                    CEO &amp; Co-founder @ Lumina AI &bull; Series B Discussion
                  </div>
                </div>
              </div>
            </div>

            {sampleSections.map((section, i) => (
              <DossierCard
                key={section.title}
                section={section}
                defaultOpen={i === 0}
                index={i}
              />
            ))}

            <div className="flex justify-center pt-4">
              <Link
                href="/generate"
                className="inline-flex items-center gap-2 text-sm font-medium text-accent-blue transition-colors hover:text-accent-blue-hover"
              >
                Generate your own dossier
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="border-t border-border-primary bg-bg-secondary/30 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-bold text-text-primary sm:text-3xl">
              Built for dealmakers
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: "\u26A1",
                title: "30-Second Generation",
                desc: "From name to comprehensive dossier in the time it takes to pour coffee.",
              },
              {
                icon: "\u{1F50D}",
                title: "Deep Web Research",
                desc: "Aggregates data from news, LinkedIn, Crunchbase, SEC filings, and more.",
              },
              {
                icon: "\u{1F3AF}",
                title: "Deal-Focused Intel",
                desc: "Not just facts \u2014 actionable talking points, questions, and deal angles.",
              },
              {
                icon: "\u{1F512}",
                title: "Privacy First",
                desc: "All dossiers stored client-side. Your research stays your research.",
              },
              {
                icon: "\u{1F4CB}",
                title: "Export Anywhere",
                desc: "Copy as Markdown, print to PDF, or share with your team.",
              },
              {
                icon: "\u{1F4C8}",
                title: "Meeting History",
                desc: "All your past dossiers saved locally for quick reference.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-border-primary bg-bg-card p-6 transition-colors hover:bg-bg-card-hover"
              >
                <span className="text-2xl">{feature.icon}</span>
                <h3 className="mt-3 text-base font-semibold text-text-primary">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Waitlist Section */}
      <section className="border-t border-border-primary py-20">
        <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
          <h2 className="text-2xl font-bold text-text-primary sm:text-3xl">
            Get early access
          </h2>
          <p className="mt-3 text-text-secondary">
            Join the waitlist for priority access to premium features including
            real-time search, team sharing, and CRM integration.
          </p>

          {submitted ? (
            <div className="mt-8 flex items-center justify-center gap-2 rounded-xl border border-accent-emerald/30 bg-accent-emerald/10 px-6 py-4 text-accent-emerald">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span className="font-medium">
                You&apos;re on the list. We&apos;ll be in touch.
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleWaitlist}
              className="mt-8 flex gap-3 sm:mx-auto sm:max-w-md"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@firm.com"
                className="flex-1 rounded-lg border border-border-primary bg-bg-input px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue focus:outline-none focus:ring-1 focus:ring-accent-blue"
              />
              <button
                type="submit"
                className="shrink-0 rounded-lg bg-gradient-to-r from-gradient-start to-gradient-end px-6 py-2.5 text-sm font-semibold text-white transition-all hover:shadow-lg hover:shadow-accent-blue/20"
              >
                Join Waitlist
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border-primary bg-bg-secondary/30 py-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <div className="flex h-5 w-5 items-center justify-center rounded bg-gradient-to-br from-gradient-start to-gradient-end">
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 3h-8a2 2 0 0 0-2 2v2h12V5a2 2 0 0 0-2-2z" />
              </svg>
            </div>
            Briefcase
          </div>
          <div className="text-xs text-text-muted">
            &copy; {new Date().getFullYear()} Briefcase. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
