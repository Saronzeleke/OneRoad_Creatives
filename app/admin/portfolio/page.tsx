export default function PortfolioAdminPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight text-foreground mb-2">
          Portfolio Management
        </h1>
        <p className="text-muted-foreground">
          Manage all portfolio items (images and videos)
        </p>
      </div>

      <div className="rounded-lg border border-border bg-card p-12 text-center">
        <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">🖼️</span>
        </div>
        <h2 className="text-xl font-semibold text-foreground mb-2">Coming Soon</h2>
        <p className="text-muted-foreground mb-6">
          Portfolio management interface is being built. For now, manage videos in the Videos section.
        </p>
        <a
          href="/admin/videos"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium transition-colors"
        >
          Go to Videos
          <span>→</span>
        </a>
      </div>
    </div>
  );
}
