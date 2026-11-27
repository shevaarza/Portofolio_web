import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import Prose from "@/components/Prose";
import StateMessage from "@/components/StateMessage";
import { getProject } from "@/lib/api/projects";
import { categoryLabels, stateLabels, statusLabels } from "@/lib/labels";
import { btnPrimary, btnSecondary } from "@/lib/ui";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await getProject(slug);
  if (!result.ok) return { title: "Project" };
  return { title: result.data.title, description: result.data.short_description };
}

function Section({ title, show, children }: { title: string; show: boolean; children: React.ReactNode }) {
  if (!show) return null;
  const id = title.toLowerCase().replace(/[^a-z]+/g, "-");
  return (
    <section aria-labelledby={id} className="border-t border-line pt-8">
      <h2 id={id} className="mb-4 text-2xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const result = await getProject(slug);

  if (!result.ok) {
    if (result.notFound) notFound();
    return (
      <div className="mx-auto max-w-page px-5 py-16">
        <StateMessage tone="error" title="This project could not be loaded">
          {result.message} <Link href="/projects" className="text-glow underline">Back to projects</Link>
        </StateMessage>
      </div>
    );
  }

  const p = result.data;
  return (
    <div className="mx-auto max-w-page px-5 py-16">
      <Link href="/projects" className="text-sm text-slate hover:text-mist">Back to projects</Link>
      <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">{p.title}</h1>
      <p className="mt-5 max-w-2xl text-lg text-slate">{p.short_description}</p>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_18rem]">
        <div className="space-y-10">
          <Section title="Overview" show={!!p.description}><Prose text={p.description} /></Section>
          <Section title="Problem statement" show={!!p.problem_statement}><Prose text={p.problem_statement} /></Section>
          <Section title="Objectives" show={p.objectives.length > 0}>
            <ul className="max-w-[68ch] list-disc space-y-2 pl-5 text-mist/90">
              {p.objectives.map((o) => <li key={o}>{o}</li>)}
            </ul>
          </Section>
          <Section title="My contribution" show={!!p.contribution}><Prose text={p.contribution} /></Section>
          <Section title="Dataset and preprocessing" show={!!p.dataset_preprocessing}><Prose text={p.dataset_preprocessing} /></Section>
          <Section title="Architecture" show={!!p.architecture}><Prose text={p.architecture} /></Section>
          <Section title="Development workflow" show={!!p.workflow}><Prose text={p.workflow} /></Section>

          <Section title="Implementation status" show={p.implementation_status.length > 0}>
            <ul className="max-w-2xl divide-y divide-line border-y border-line">
              {p.implementation_status.map((item) => (
                <li key={item.label} className="flex flex-wrap items-baseline justify-between gap-x-4 py-3">
                  <span>{item.label}</span>
                  <span className="text-slate">{stateLabels[item.state] ?? item.state}</span>
                  {item.note && <span className="basis-full text-sm text-slate">{item.note}</span>}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Evaluation results" show={p.evaluation_results.length > 0}>
            <div className="overflow-x-auto">
              <table className="w-full max-w-2xl text-left">
                <caption className="sr-only">Evaluation results for {p.title}</caption>
                <thead className="text-slate">
                  <tr><th scope="col" className="py-2 pr-4 font-medium">Metric</th><th scope="col" className="py-2 pr-4 font-medium">Value</th><th scope="col" className="py-2 font-medium">Source</th></tr>
                </thead>
                <tbody>
                  {p.evaluation_results.map((r) => (
                    <tr key={r.label} className="border-t border-line">
                      <th scope="row" className="py-3 pr-4 font-normal">{r.label}</th>
                      <td className="py-3 pr-4">{r.value}</td>
                      <td className="py-3 text-slate">{r.note ?? ""}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section title="Challenges and lessons learned" show={!!p.challenges}><Prose text={p.challenges} /></Section>

          <Section title="Screenshots" show={p.screenshots.length > 0}>
            <ul className="grid gap-4 sm:grid-cols-2">
              {p.screenshots.map((s) => (
                <li key={s.url} className="relative aspect-video overflow-hidden rounded-lg border border-line">
                  <Image src={s.url} alt={s.alt} fill sizes="(min-width: 640px) 50vw, 100vw" unoptimized={s.url.startsWith("http")} className="object-cover" />
                </li>
              ))}
            </ul>
          </Section>
        </div>

        <aside className="h-fit space-y-6 lg:sticky lg:top-24" aria-label="Project summary">
          <div>
            <h2 className="text-sm font-medium text-slate">Status</h2>
            <p className="mt-1">{statusLabels[p.status] ?? p.status}</p>
          </div>
          <div>
            <h2 className="text-sm font-medium text-slate">Category</h2>
            <p className="mt-1">{categoryLabels[p.category] ?? "Project"}</p>
          </div>
          {p.technologies.length > 0 && (
            <div>
              <h2 className="text-sm font-medium text-slate">Technology stack</h2>
              <ul className="mt-2 flex flex-wrap gap-2">
                {p.technologies.map((t) => (
                  <li key={t} className="rounded-md border border-line px-2 py-0.5 text-sm">{t}</li>
                ))}
              </ul>
            </div>
          )}
          {(p.repository_url || p.demo_url) && (
            <div className="flex flex-col gap-3">
              {p.repository_url && (
                <a href={p.repository_url} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
                  GitHub repository <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {p.demo_url && (
                <a href={p.demo_url} target="_blank" rel="noopener noreferrer" className={btnSecondary}>
                  Live demo <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
