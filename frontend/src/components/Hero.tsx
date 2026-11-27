import Link from "next/link";
import { Download } from "lucide-react";
import { site } from "@/data/site";
import { btnPrimary, btnSecondary } from "@/lib/ui";
import NeuralArt from "./NeuralArt";
import ProfileLinks from "./ProfileLinks";

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-page items-center gap-12 px-5 pb-12 pt-16 md:grid-cols-2 md:pt-24">
      <div>
        <p className="text-slate">{site.role}</p>
        <h1 className="mt-4 text-4xl font-semibold leading-[1.1] sm:text-5xl">{site.headline}</h1>
        <p className="mt-6 max-w-[52ch] text-lg text-slate">{site.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/projects" className={btnPrimary}>View projects</Link>
          {site.cvUrl && (
            <a href={site.cvUrl} download className={btnSecondary}>
              <Download className="h-4 w-4" aria-hidden="true" />
              Download CV
            </a>
          )}
        </div>
        <ProfileLinks className="mt-8" />
      </div>
      <div className="flex justify-center md:justify-end">
        <NeuralArt />
      </div>
    </section>
  );
}
