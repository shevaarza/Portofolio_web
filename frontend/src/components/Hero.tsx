import Link from "next/link";
import { Download } from "lucide-react";
import { site } from "@/data/site";
import { btnPrimary, btnSecondary } from "@/lib/ui";
import NeuralArt from "./NeuralArt";
import ProfileLinks from "./ProfileLinks";

export default function Hero() {
  return (
    <section>
      <div className="mx-auto grid max-w-page items-center gap-14 px-5 pb-20 pt-14 md:grid-cols-[1.1fr_1fr] md:pt-20">
        <div>
          <p className="inline-block rounded-full bg-powder px-4 py-1.5 text-sm font-medium text-navy">{site.role}</p>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl">{site.headline}</h1>
          <p className="mt-6 max-w-[52ch] text-lg text-muted">{site.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects" className={btnPrimary}>View projects</Link>
            {site.cvUrl && (
              <a href={site.cvUrl} download className={btnSecondary}>
                <Download className="h-4 w-4" aria-hidden="true" />
                Download CV
              </a>
            )}
          </div>
          <div className="mt-8">
            <ProfileLinks />
          </div>
        </div>

        {/* Three stacked layers: a nod to the layers of a neural network */}
        <div className="relative mx-auto w-full max-w-md pb-5 pr-5 md:mx-0 md:justify-self-end">
          <div aria-hidden="true" className="stack-layer absolute inset-0 translate-x-5 translate-y-5 rounded-[2rem] bg-steel" style={{ animationDelay: "0.2s" }} />
          <div aria-hidden="true" className="stack-layer absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-[2rem] bg-sky" style={{ animationDelay: "0.1s" }} />
          <div className="relative rounded-[2rem] border border-powder bg-white p-6 shadow-sm">
            <NeuralArt />
          </div>
        </div>
      </div>
      <div className="flex h-2" aria-hidden="true">
        <span className="flex-1 bg-powder" /><span className="flex-1 bg-sky" /><span className="flex-1 bg-steel" /><span className="flex-1 bg-deep" />
      </div>
    </section>
  );
}