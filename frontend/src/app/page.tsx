import Link from "next/link";
import { Brain, Globe, ScanEye } from "lucide-react";
import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import StateMessage from "@/components/StateMessage";
import { getProjects } from "@/lib/api/projects";
import { btnSecondary } from "@/lib/ui";

export const revalidate = 60;

const focus = [
  { Icon: Brain, title: "Machine learning", text: "Classification models with TensorFlow, from data preparation to evaluation.", tint: "bg-powder" },
  { Icon: ScanEye, title: "Computer vision", text: "CNN and transfer-learning experiments on image and video data.", tint: "bg-sky/70" },
  { Icon: Globe, title: "Applications and APIs", text: "Flask, Django and PHP backends that connect models to users.", tint: "bg-steel/50" },
];

export default async function HomePage() {
  const result = await getProjects();
  const featured = result.ok ? result.data.filter((p) => p.featured).slice(0, 3) : [];

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-page px-5 pt-20" aria-labelledby="focus-heading">
        <h2 id="focus-heading" className="text-2xl font-semibold sm:text-3xl">What I work on</h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {focus.map(({ Icon, title, text, tint }) => (
            <li key={title} className={`rounded-2xl p-6 ${tint}`}>
              <Icon className="h-8 w-8 text-navy" aria-hidden="true" />
              <h3 className="mt-5 text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-navy/80">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20 bg-powder/50 py-16" aria-labelledby="featured-heading">
        <div className="mx-auto max-w-page px-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="featured-heading" className="text-2xl font-semibold sm:text-3xl">Featured projects</h2>
            <Link href="/projects" className={btnSecondary}>All projects</Link>
          </div>
          <div className="mt-8">
            {!result.ok ? (
              <StateMessage tone="error" title="Projects are unavailable right now">
                {result.message} Please try again in a moment.
              </StateMessage>
            ) : featured.length === 0 ? (
              <StateMessage title="No featured projects yet">Mark a project as featured in Django Admin to show it here.</StateMessage>
            ) : (
              <ul className="grid gap-6 md:grid-cols-3">
                {featured.map((p) => (
                  <li key={p.slug}><ProjectCard project={p} /></li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
