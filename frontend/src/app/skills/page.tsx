import type { Metadata } from "next";
import {
  Brain,
  Code2,
  Cpu,
  Database,
  Eye,
  GitBranch,
  Layers,
  Network,
  Server,
  Sparkles,
  Wrench,
} from "lucide-react";
import PageIntro from "@/components/PageIntro";
import { skillGroups } from "@/data/skills";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Skills",
  description: `Technical skills of ${site.name}: Python, TensorFlow, PyTorch, computer vision, backend and databases.`,
};

// Mapping logo resmi (semua key huruf kecil agar anti-typo)
const skillLogos: Record<string, string> = {
  python: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
  javascript: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  sql: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg",
  php: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg",
  tensorflow: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg",
  pytorch: "https://upload.wikimedia.org/wikipedia/commons/1/10/PyTorch_logo_icon.svg",
  pytoarch: "https://upload.wikimedia.org/wikipedia/commons/1/10/PyTorch_logo_icon.svg",
  "scikit-learn": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg",
  flask: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg",
  django: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg",
  postgresql: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
  mysql: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
  git: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
  github: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
  "jupyter notebook": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jupyter/jupyter-original.svg",
  "google colab": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecolab/googlecolab-original.svg",
};

// Ikon kategori di sebelah kiri judul grup
function getCategoryIcon(category?: string) {
  const key = (category ?? "").toLowerCase();
  if (key.includes("programming")) return <Code2 className="h-5 w-5 text-deep" />;
  if (key.includes("ai") || key.includes("machine")) return <Brain className="h-5 w-5 text-deep" />;
  if (key.includes("vision")) return <Eye className="h-5 w-5 text-deep" />;
  if (key.includes("backend")) return <Server className="h-5 w-5 text-deep" />;
  if (key.includes("database")) return <Database className="h-5 w-5 text-deep" />;
  return <Wrench className="h-5 w-5 text-deep" />;
}

// Ikon fallback untuk konsep AI/CV yang tidak punya logo brand
function getConceptIcon(name: string) {
  const key = (name ?? "").toLowerCase();
  if (key.includes("neural") || key.includes("cnn")) return <Network className="h-4 w-4 text-deep" />;
  if (key.includes("transfer") || key.includes("classification")) return <Layers className="h-4 w-4 text-deep" />;
  if (key.includes("api")) return <GitBranch className="h-4 w-4 text-deep" />;
  if (key.includes("evaluation")) return <Cpu className="h-4 w-4 text-deep" />;
  return <Sparkles className="h-4 w-4 text-deep" />;
}

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-page px-5 py-16">
      <PageIntro title="Skills">
        Technologies I have used in projects. Items marked learning are ones I am still building experience with.
      </PageIntro>

      <div className="mt-12 divide-y divide-powder border-y border-powder">
        {skillGroups.map((group, index) => {
          const rawGroup = group as unknown as Record<string, unknown>;
          const groupTitle = String(
            rawGroup.title ?? rawGroup.category ?? rawGroup.name ?? `Group ${index + 1}`
          );
          const groupItems = (rawGroup.items ?? rawGroup.skills ?? []) as Array<
            string | { name?: string; title?: string; learning?: boolean }
          >;

          return (
            <section
              key={groupTitle}
              className="grid gap-4 py-7 sm:grid-cols-12 sm:items-center sm:gap-8"
            >
              {/* Kolom Kiri: Nama Kategori + Ikon */}
              <div className="flex items-center gap-3 sm:col-span-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-powder bg-white shadow-sm">
                  {getCategoryIcon(groupTitle)}
                </span>
                <h2 className="font-display text-base font-semibold text-navy">
                  {groupTitle}
                </h2>
              </div>

              {/* Kolom Kanan: Daftar Pill Skill + Logo */}
              <div className="flex flex-wrap gap-2.5 sm:col-span-8">
                {groupItems.map((item) => {
                  const name =
                    typeof item === "string"
                      ? item
                      : String(item.name ?? item.title ?? "");
                  const isLearning = typeof item === "object" && Boolean(item.learning);
                  const normalizedName = name.toLowerCase().trim();
                  const logoUrl = skillLogos[normalizedName];

                  return (
                    <span
                      key={name}
                      className="group inline-flex items-center gap-2 rounded-xl border border-powder bg-white/90 px-3.5 py-2 text-sm font-medium text-navy shadow-sm transition hover:-translate-y-0.5 hover:border-steel hover:bg-white hover:shadow"
                    >
                      {logoUrl ? (
                        <img
                          src={logoUrl}
                          alt={`${name} logo`}
                          className="h-4 w-4 shrink-0 object-contain transition-transform group-hover:scale-110"
                          loading="lazy"
                        />
                      ) : (
                        <span className="shrink-0">{getConceptIcon(name)}</span>
                      )}

                      <span>{name}</span>

                      {isLearning && (
                        <span className="rounded-md bg-sky/35 px-1.5 py-0.5 text-xs font-medium text-deep">
                          learning
                        </span>
                      )}
                    </span>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}