import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import { education, interests } from "@/data/about";
import { site } from "@/data/site";
import { btnSecondary } from "@/lib/ui";

export const metadata: Metadata = { title: "About", description: `About ${site.name}: interests in AI, machine learning and applied software.` };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-page px-5 py-16">
      <PageIntro title="About me">
        I want to connect machine learning models to software people can actually use.
      </PageIntro>

      <div className="mt-12 max-w-[68ch] space-y-4 text-mist/90">
        <p>
          I am {site.name}, an aspiring AI engineer and machine learning engineer. I enjoy the full path from a
          dataset to a working application: cleaning data, training and comparing models, checking the results, and
          exposing the model through an API or web interface.
        </p>
        <p>
          My projects include classification models built with TensorFlow, computer vision experiments, and web
          applications built with Flask, Django and PHP.
        </p>
      </div>

      <h2 className="mt-16 text-2xl font-semibold">What I am interested in</h2>
      <dl className="mt-6 grid gap-x-10 sm:grid-cols-2">
        {interests.map((i) => (
          <div key={i.title} className="border-t border-line py-4">
            <dt className="font-display font-medium">{i.title}</dt>
            <dd className="mt-1 text-slate">{i.text}</dd>
          </div>
        ))}
      </dl>

      {education.length > 0 && (
        <>
          <h2 className="mt-16 text-2xl font-semibold">Education</h2>
          <ul className="mt-6 max-w-2xl">
            {education.map((e) => (
              <li key={e.institution} className="border-t border-line py-4">
                <p className="font-display font-medium">{e.institution}</p>
                {e.program && <p className="text-slate">{e.program}</p>}
                {e.period && <p className="text-slate">{e.period}</p>}
                {e.note && <p className="mt-1 text-slate">{e.note}</p>}
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="mt-16 flex flex-wrap gap-3">
        <Link href="/projects" className={btnSecondary}>See my projects</Link>
        <Link href="/contact" className={btnSecondary}>Get in touch</Link>
      </div>
    </div>
  );
}
