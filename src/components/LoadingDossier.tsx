export function LoadingDossier() {
  const sections = [
    "Researching person...",
    "Analyzing company...",
    "Scanning recent news...",
    "Generating talking points...",
    "Preparing key questions...",
    "Identifying deal angles...",
  ];

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-2 border-border-primary border-t-accent-blue" />
        <p className="text-lg font-medium text-text-primary">
          Generating your dossier...
        </p>
        <p className="mt-1 text-sm text-text-muted">
          This typically takes 10-15 seconds
        </p>
      </div>
      {sections.map((label, i) => (
        <div
          key={i}
          className="animate-fade-in-up opacity-0"
          style={{ animationDelay: `${i * 200}ms` }}
        >
          <div className="overflow-hidden rounded-xl border border-border-primary bg-bg-card">
            <div className="flex items-center gap-3 px-6 py-4">
              <div className="shimmer h-6 w-6 rounded" />
              <div className="shimmer h-4 w-48 rounded" />
            </div>
            <div className="border-t border-border-primary px-6 py-4">
              <div className="space-y-2">
                <div className="shimmer h-3 w-full rounded" />
                <div className="shimmer h-3 w-5/6 rounded" />
                <div className="shimmer h-3 w-4/6 rounded" />
              </div>
            </div>
          </div>
          <p className="mt-1.5 text-center text-xs text-text-muted">{label}</p>
        </div>
      ))}
    </div>
  );
}
