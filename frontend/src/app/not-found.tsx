import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-[720px] flex-col items-center justify-center gap-6 px-4 py-16 text-center">
      <div className="space-y-3">
        <p className="font-mono text-caption tabular-nums text-[var(--cv-text-secondary)]">
          404
        </p>
        <h1 className="text-display leading-[1.05] tracking-[-0.03em] text-[var(--cv-text-primary)]">
          Page not found
        </h1>
        <p className="text-body text-[var(--cv-text-secondary)]">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-full bg-[var(--cv-accent)] px-6 text-[14px] font-medium text-[var(--cv-on-accent)]"
        >
          Back to home
        </Link>
        <Link
          href="/scoring"
          className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--cv-border)] px-6 text-[14px] font-medium text-[var(--cv-text-primary)]"
        >
          Score a patient
        </Link>
        <Link
          href="/docs"
          className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--cv-border)] px-6 text-[14px] font-medium text-[var(--cv-text-primary)]"
        >
          User guide
        </Link>
      </div>
    </section>
  );
}
