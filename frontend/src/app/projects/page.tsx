"use client";

import { useState } from "react";
import { Brain, Code2, ExternalLink, Eye, FolderGit2 } from "lucide-react";
import PageIntro from "@/components/PageIntro";
import { projects, type ProjectCategory } from "@/data/projects";

const categories: ("All Projects" | ProjectCategory)[] = [
  "All Projects",
  "AI / Machine Learning",
  "Computer Vision",
  "Web Development",
];

function CategoryFallbackIcon({ category }: { category: ProjectCategory }) {
  if (category === "Computer Vision") return <Eye className="h-11 w-11 text-navy/70" />;
  if (category === "Web Development") return <Code2 className="h-11 w-11 text-navy/70" />;
  return <Brain className="h-11 w-11 text-navy/70" />;
}

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<"All Projects" | ProjectCategory>(
    "All Projects"
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <div className="mx-auto max-w-page px-5 py-16">
      <PageIntro title="Projects">
        Machine learning models, computer vision experiments and web applications. Each card links directly to its source repository.
      </PageIntro>

      {/* Filter Tabs Kategori */}
      <div className="mt-10 flex flex-wrap items-center gap-2.5">
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-xl border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                isActive
                  ? "border-deep bg-sky/35 text-navy shadow-sm"
                  : "border-powder bg-white/80 text-muted hover:border-steel hover:bg-white hover:text-navy"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-xs font-medium text-muted">
        Showing {filteredProjects.length} of {projects.length} projects
      </p>

      {/* Grid Kartu Proyek */}
      <div className="mt-6 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => {
          const showImage = Boolean(project.image) && !failedImages[project.slug];

          return (
            <article
              key={project.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-powder bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-steel hover:shadow-xl hover:shadow-deep/10"
            >
              {/* Gambar Preview Proyek (dengan fallback otomatis jika gambar belum tersedia) */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-powder bg-gradient-to-br from-sky/50 via-powder/60 to-lav">
                {showImage ? (
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [project.slug]: true }))
                    }
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6">
                    <CategoryFallbackIcon category={project.category} />
                    <span className="text-[11px] font-medium text-navy/60">
                      Preview coming soon
                    </span>
                  </div>
                )}

                {/* Badge Status di Pojok Kanan Atas Gambar */}
                <span className="absolute top-3 right-3 rounded-full border border-white/60 bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-deep shadow-sm backdrop-blur-sm">
                  {project.status}
                </span>
              </div>

              {/* Konten Kartu */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  {/* Kategori */}
                  <p className="text-xs font-semibold text-deep">{project.category}</p>

                  {/* Judul Proyek */}
                  <h2 className="mt-1.5 font-display text-lg font-bold leading-snug text-navy group-hover:text-deep">
                    {project.title}
                  </h2>

                  {/* Deskripsi Proyek */}
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-powder bg-lav/70 px-2.5 py-1 text-xs font-medium text-navy/85"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tombol Aksi GitHub & Live Demo */}
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-powder/70 pt-4">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-deep px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-navy"
                  >
                    <FolderGit2 className="h-4 w-4" />
                    <span>GitHub Repo</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                  </a>

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-powder bg-white px-3.5 py-2 text-xs font-semibold text-navy transition hover:border-steel hover:bg-lav/50"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}