import type { ReactNode } from "react";

interface PageIntroProps {
  title: string;
  children?: ReactNode;
}

export default function PageIntro({ title, children }: PageIntroProps) {
  return (
    <div className="relative max-w-2xl">
      {/* Cahaya aura lembut di belakang judul */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-4 -top-2 h-16 w-48 rounded-full bg-steel/25 blur-2xl animate-pulse"
      />

      <h1 className="relative font-display text-4xl font-bold tracking-tight sm:text-5xl">
        <span className="animate-gradient-text bg-gradient-to-r from-navy via-[#0ea5e9] to-deep bg-clip-text text-transparent">
          {title}
        </span>
      </h1>

      {children && (
        <p className="mt-4 text-lg leading-relaxed text-muted">{children}</p>
      )}
    </div>
  );
}