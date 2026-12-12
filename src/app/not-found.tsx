import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-6xl font-bold text-[var(--accent)] mb-4 font-mono">404</h1>
      <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-3">Page Not Found</h2>
      <p className="text-[var(--text-secondary)] max-w-md mb-8">
        The page you are looking for may have been moved, deleted, or does not exist.
      </p>
      <Link
        href="/"
        className="px-6 py-2.5 rounded-lg bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors font-medium text-sm"
      >
        Back to Home
      </Link>
    </div>
  );
}
