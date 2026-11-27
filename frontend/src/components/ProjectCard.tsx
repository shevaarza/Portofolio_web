import Image from "next/image";
import Link from "next/link";
import { Brain, Globe, ScanEye, ArrowUpRight } from "lucide-react";
import { categoryLabels, statusLabels } from "@/lib/labels";
import type { ProjectCategory, ProjectSummary } from "@/types";

const icons: Record<ProjectCategory, typeof Brain> = { ai_ml: Brain, computer_vision: ScanEye, web: Globe };
const tints: Record<ProjectCategory, string> = { ai_ml: "bg-steel/50", computer_vision: "bg-sky/70", web: "bg-powder" };

function Thumbnail({ project }: { project: ProjectSummary }) {
  if (project.thumbnail) {
    return (
      <Image
        src={project.thumbnail}
        alt={`Screenshot of ${project.title}`}
        fill
        sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw"
        unoptimized={project.thumbnail.startsWith("http")}
        className="object-cover"
      />
    );
  }
  const Icon = icons[project.category] ?? Globe;
  return (
    <div className={`flex h-full items-center justify-center ${tints[project.category] ?? "bg-powder"}`} aria-hidden="true">
      <Icon className="h-12 w-12 text-navy/70" />
    </div>
  );
}

export default function ProjectCard({ project }: { project: ProjectSummary }) {
  const href = `/projects/${project.slug}`;
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-powder bg-white transition-colors hover:border-steel">
      <div className="relative aspect-video border-b border-powder">
        <Thumbnail project={project} />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="flex flex-wrap gap-x-3 text-sm text-muted">
          <span>{categoryLabels[project.category] ?? "Project"}</span>
          <span className="text-deep">{statusLabels[project.status] ?? project.status}</span>
        </p>
        <h3 className="mt-2 text-xl font-semibold leading-snug">
          <Link href={href} className="hover:text-deep">{project.title}</Link>
        </h3>
        <p className="mt-3 text-muted">{project.short_description}</p>
        {project.technologies.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technology stack">
            {project.technologies.map((t) => (
              <li key={t} className="rounded-md bg-lav px-2 py-0.5 text-sm text-navy">{t}</li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5 text-sm">
          <Link href={href} className="font-medium text-deep hover:underline">
            View details<span className="sr-only"> for {project.title}</span>
          </Link>
          {project.repository_url && (
            <a href={project.repository_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-navy">
              GitHub<span className="sr-only"> repository for {project.title}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          {project.demo_url && (
            <a href={project.demo_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-navy">
              Live demo<span className="sr-only"> of {project.title}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
