import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import ProjectGrid from "@/components/ProjectGrid";
import StateMessage from "@/components/StateMessage";
import { getProjects } from "@/lib/api/projects";

export const revalidate = 60;
export const metadata: Metadata = { title: "Projects", description: "Machine learning, computer vision and web development projects." };

export default async function ProjectsPage() {
  const result = await getProjects();
  return (
    <div className="mx-auto max-w-page px-5 py-16">
      <PageIntro title="Projects">
        Machine learning models, computer vision experiments and web applications. Each page states what is built and what is still unverified.
      </PageIntro>
      <div className="mt-10">
        {!result.ok ? (
          <StateMessage tone="error" title="Projects could not be loaded">
            {result.message} Refresh the page to try again.
          </StateMessage>
        ) : result.data.length === 0 ? (
          <StateMessage title="No projects published yet">Publish a project in Django Admin and it will appear here.</StateMessage>
        ) : (
          <ProjectGrid projects={result.data} />
        )}
      </div>
    </div>
  );
}
