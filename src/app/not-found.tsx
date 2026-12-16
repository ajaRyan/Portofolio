import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-[1216px] mx-auto px-5 sm:px-8 lg:px-10 min-h-[65vh] flex flex-col items-center justify-center text-center">
      <h1 className="text-[clamp(4rem,12vw,9rem)] font-medium leading-none tracking-[-0.04em] text-[var(--text-primary)] mb-4">
        404
      </h1>
      <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[var(--text-primary)] mb-3">
        Page Not Found
      </h2>
      <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-md mb-10">
        The page you are looking for may have been moved, deleted, or does not exist.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center px-8 py-4 min-h-[52px] rounded-full bg-[var(--bg-inverted)] text-[var(--text-inverted)] hover:opacity-85 transition-opacity font-medium text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
      >
        Back to Home
      </Link>
    </div>
  );
}
