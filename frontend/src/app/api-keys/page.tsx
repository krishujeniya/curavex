"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ApiKeysPage() {
  const router = useRouter();

  React.useEffect(() => {
    router.replace("/monitoring");
  }, [router]);

  return (
    <section className="mx-auto flex min-h-[50vh] max-w-[720px] flex-col items-center justify-center gap-4 px-4 py-16 text-center">
      <p className="text-body text-[var(--cv-text-secondary)]">
        API keys moved to the monitoring workspace.
      </p>
      <Link
        href="/monitoring"
        className="inline-flex min-h-[44px] items-center rounded-full bg-[var(--cv-accent)] px-6 text-[14px] font-medium text-[var(--cv-on-accent)]"
      >
        Go to API keys
      </Link>
    </section>
  );
}
