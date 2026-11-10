type LoadingKind = "repositories" | "pull-requests" | "detail";

function SkeletonLine({ className = "" }: { className?: string }) {
  return <span className={`github-skeleton-line ${className}`} aria-hidden="true" />;
}

function PullRequestCardSkeleton() {
  return (
    <div className="github-pr-card github-pr-card-skeleton" aria-hidden="true">
      <div className="github-skeleton-heading">
        <div>
          <SkeletonLine className="github-skeleton-short" />
          <SkeletonLine className="github-skeleton-title" />
        </div>
        <SkeletonLine className="github-skeleton-badge" />
      </div>
      <SkeletonLine className="github-skeleton-meta" />
      <SkeletonLine className="github-skeleton-meta github-skeleton-short" />
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div className="github-detail-skeleton" aria-hidden="true">
      <section className="github-detail-heading">
        <SkeletonLine className="github-skeleton-short" />
        <SkeletonLine className="github-skeleton-title" />
        <SkeletonLine className="github-skeleton-meta" />
      </section>
      <div className="github-detail-grid">
        <section className="panel">
          <SkeletonLine className="github-skeleton-section-title" />
          <SkeletonLine />
          <SkeletonLine />
          <SkeletonLine className="github-skeleton-meta" />
          <SkeletonLine className="github-skeleton-section-title" />
          <SkeletonLine className="github-skeleton-file" />
          <SkeletonLine className="github-skeleton-file" />
          <SkeletonLine className="github-skeleton-file" />
        </section>
        <aside className="github-detail-side">
          {["checks", "reviews", "conversation"].map((section) => (
            <section className="panel" key={section}>
              <SkeletonLine className="github-skeleton-section-title" />
              <SkeletonLine className="github-skeleton-meta" />
              <SkeletonLine />
            </section>
          ))}
        </aside>
      </div>
    </div>
  );
}

export function GitHubLoading({ kind }: { kind: LoadingKind }) {
  if (kind === "repositories") {
    return (
      <div className="github-repository-skeleton" aria-label="Loading repositories">
        <SkeletonLine className="github-skeleton-label" />
        <SkeletonLine className="github-skeleton-select" />
      </div>
    );
  }
  if (kind === "detail") return <DetailSkeleton />;
  return (
    <div className="github-pr-grid" aria-label="Loading pull requests" aria-busy="true">
      {Array.from({ length: 4 }, (_, index) => (
        <PullRequestCardSkeleton key={index} />
      ))}
    </div>
  );
}
