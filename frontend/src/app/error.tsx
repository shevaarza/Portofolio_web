"use client";

import { btnPrimary } from "@/lib/ui";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto max-w-page px-5 py-24" role="alert">
      <h1 className="text-4xl font-semibold">Something went wrong</h1>
      <p className="mt-4 text-slate">This page failed to load. Try again, and if it keeps happening come back later.</p>
      <button type="button" onClick={reset} className={`${btnPrimary} mt-8`}>Try again</button>
    </div>
  );
}
