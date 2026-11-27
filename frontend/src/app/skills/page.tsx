import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import { skillGroups } from "@/data/skills";

const tints = ["bg-powder", "bg-sky/60", "bg-steel/40"];

export const metadata: Metadata = { title: "Skills", description: "Technologies and tools I use across machine learning, computer vision and backend development." };

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-page px-5 py-16">
      <PageIntro title="Skills">
        Technologies I have used in projects. Items marked learning are ones I am still building experience with.
      </PageIntro>
      <div className="mt-12 divide-y divide-powder border-y border-powder">
        {skillGroups.map((group, gi) => (
          <section key={group.title} className="grid gap-4 py-8 md:grid-cols-[14rem_1fr]" aria-labelledby={`skills-${group.title}`}>
            <h2 id={`skills-${group.title}`} className="text-lg font-medium">{group.title}</h2>
            <ul className="flex flex-wrap gap-2">
              {group.skills.map((s) => (
                <li key={s.name} className={`rounded-lg ${tints[gi % tints.length]} px-3 py-1.5 text-sm text-navy`}>
                  {s.name}
                  {s.note && <span className="ml-2 text-deep">({s.note})</span>}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
