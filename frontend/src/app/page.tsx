import Link from "next/link";
import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import StateMessage from "@/components/StateMessage";
import { getProjects } from "@/lib/api/projects";
import { btnSecondary } from "@/lib/ui";

export const revalidate = 60;

export default async function HomePage() {
  const result = await getProjects();
  const featured = result.ok ? result.data.filter((p) => p.featured).slice(0, 3) : [];

  return (
    <>
      <Hero />
      <section className="mx-auto max-w-page px-5 pt-16" aria-labelledby="featured-heading">
        <div className="flex items-end justify-between gap-4">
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
      </section>
    </>
  );
}
