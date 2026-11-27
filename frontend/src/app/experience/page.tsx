import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import { experienceGroups } from "@/data/experience";

export const metadata: Metadata = { title: "Experience", description: "Programs, projects and collaboration experience." };

export default function ExperiencePage() {
  const groups = experienceGroups
    .map((g) => ({ ...g, entries: g.entries.filter((e) => e.visible) }))
    .filter((g) => g.entries.length > 0);

  return (
    <div className="mx-auto max-w-page px-5 py-16">
      <PageIntro title="Experience">Programs and projects that shaped how I work.</PageIntro>
      <div className="mt-12 space-y-12">
        {groups.map((g) => (
          <section key={g.title} aria-labelledby={`exp-${g.title}`}>
            <h2 id={`exp-${g.title}`} className="text-2xl font-semibold">{g.title}</h2>
            <ul className="mt-4 max-w-2xl">
              {g.entries.map((e) => (
                <li key={e.title} className="border-t border-line py-5">
                  <h3 className="font-display text-lg font-medium">{e.title}</h3>
                  {(e.role || e.organization || e.period) && (
                    <p className="text-slate">{[e.role, e.organization, e.period].filter(Boolean).join(", ")}</p>
                  )}
                  {e.description && <p className="mt-2 text-mist/90">{e.description}</p>}
                  {e.href && (
                    <Link href={e.href} className="mt-2 inline-block text-glow hover:underline">View project</Link>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
