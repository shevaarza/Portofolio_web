"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { categoryLabels } from "@/lib/labels";
import type { ProjectCategory, ProjectSummary } from "@/types";
import ProjectCard from "./ProjectCard";

type Filter = "all" | ProjectCategory;
const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All Projects" },
  { value: "ai_ml", label: categoryLabels.ai_ml },
  { value: "computer_vision", label: categoryLabels.computer_vision },
  { value: "web", label: categoryLabels.web },
];

export default function ProjectGrid({ projects }: { projects: ProjectSummary[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <MotionConfig reducedMotion="user">
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.value}
            type="button"
            aria-pressed={filter === f.value}
            onClick={() => setFilter(f.value)}
            className={`rounded-lg border px-4 py-2 text-sm transition-colors ${
              filter === f.value ? "border-signal bg-signal/15 text-mist" : "border-line text-slate hover:text-mist"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <p className="mt-4 text-sm text-slate" aria-live="polite">
        Showing {visible.length} of {projects.length} {projects.length === 1 ? "project" : "projects"}
      </p>

      {visible.length === 0 ? (
        <p className="mt-8 text-slate">No projects in this category yet.</p>
      ) : (
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <ProjectCard project={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </MotionConfig>
  );
}
