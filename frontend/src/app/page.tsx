import Link from "next/link";
import ProfileLinks from "@/components/ProfileLinks";
import { site } from "@/data/site";

const focusCards = [
  {
    title: "Machine Learning & Deep Learning",
    description:
      "Training, tuning, and evaluating tabular, NLP, and neural network models in Python with TensorFlow, PyTorch, and scikit-learn.",
  },
  {
    title: "Computer Vision Pipelines",
    description:
      "Building image and video classification workflows, landmark extraction, and real-time inference experiments.",
  },
  {
    title: "Applied Web & API Integration",
    description:
      "Wrapping trained models into Flask and full-stack web applications backed by PostgreSQL so users can interact with them directly.",
  },
];

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Dekorasi Cahaya Latar Belakang */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-10 h-80 w-80 rounded-full bg-sky/25 blur-3xl"
      />

      {/* Hero Section */}
      <section className="mx-auto max-w-page px-5 py-16 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Kolom Kiri: Headline Beranimasi & CTA */}
          <div className="lg:col-span-7">
        

            <div className="relative mt-6">
              {/* Aura lembut di belakang headline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-6 top-2 h-28 w-72 rounded-full bg-steel/20 blur-3xl animate-pulse"
              />

              <h1 className="relative font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
                <span className="animate-gradient-text bg-gradient-to-r from-navy via-[#0ea5e9] to-deep bg-clip-text text-transparent">
                  {site.headline}
                </span>
              </h1>
            </div>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {site.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-deep px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-deep/20 transition hover:-translate-y-0.5 hover:bg-navy"
              >
                <span>View projects</span>
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                  &rarr;
                </span>
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-xl border border-powder bg-white/85 px-6 py-3 text-sm font-semibold text-navy transition hover:border-steel hover:bg-white"
              >
                About me
              </Link>
            </div>

            <div className="mt-8">
              <ProfileLinks />
            </div>
          </div>

          {/* Kolom Kanan: Kartu Ilustrasi Neural Network */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 h-full w-full rounded-3xl bg-steel/60"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-2 -right-2 h-full w-full rounded-3xl bg-sky/70"
              />
              <div className="relative flex aspect-[4/3] items-center justify-center rounded-3xl border border-powder bg-white p-8 shadow-xl shadow-deep/10">
                <svg
                  viewBox="0 0 320 220"
                  className="h-full w-full"
                  fill="none"
                  aria-label="Neural network architecture diagram"
                >
                  {/* Connections Layer 1 -> 2 */}
                  {[45, 110, 175].map((y1) =>
                    [30, 83, 137, 190].map((y2) => (
                      <line
                        key={`1-${y1}-${y2}`}
                        x1="45"
                        y1={y1}
                        x2="125"
                        y2={y2}
                        stroke="#9ECAE1"
                        strokeWidth="1.2"
                      />
                    ))
                  )}
                  {/* Connections Layer 2 -> 3 */}
                  {[30, 83, 137, 190].map((y1) =>
                    [30, 83, 137, 190].map((y2) => (
                      <line
                        key={`2-${y1}-${y2}`}
                        x1="125"
                        y1={y1}
                        x2="205"
                        y2={y2}
                        stroke="#9ECAE1"
                        strokeWidth="1.2"
                      />
                    ))
                  )}
                  {/* Connections Layer 3 -> 4 */}
                  {[30, 83, 137, 190].map((y1) =>
                    [78, 142].map((y2) => (
                      <line
                        key={`3-${y1}-${y2}`}
                        x1="205"
                        y1={y1}
                        x2="280"
                        y2={y2}
                        stroke="#6BAED6"
                        strokeWidth="1.3"
                      />
                    ))
                  )}

                  {/* Input Layer Nodes */}
                  {[45, 110, 175].map((cy) => (
                    <circle key={`n1-${cy}`} cx="45" cy={cy} r="9" fill="#C6DBEF" stroke="#0B2A4A" strokeWidth="1.8" />
                  ))}
                  {/* Hidden Layer 1 Nodes */}
                  {[30, 83, 137, 190].map((cy) => (
                    <circle key={`n2-${cy}`} cx="125" cy={cy} r="9" fill="#9ECAE1" stroke="#0B2A4A" strokeWidth="1.8" />
                  ))}
                  {/* Hidden Layer 2 Nodes */}
                  {[30, 83, 137, 190].map((cy) => (
                    <circle key={`n3-${cy}`} cx="205" cy={cy} r="9" fill="#6BAED6" stroke="#0B2A4A" strokeWidth="1.8" />
                  ))}
                  {/* Output Layer Nodes */}
                  {[78, 142].map((cy) => (
                    <circle key={`n4-${cy}`} cx="280" cy={cy} r="10" fill="#08519C" stroke="#0B2A4A" strokeWidth="1.8" />
                  ))}
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Garis Pemisah Gradasi */}
      <div className="flex h-1.5 w-full">
        <span className="flex-1 bg-powder" />
        <span className="flex-1 bg-sky" />
        <span className="flex-1 bg-steel" />
        <span className="flex-1 bg-deep" />
      </div>

      {/* Section: What I work on */}
      <section className="mx-auto max-w-page px-5 py-16 lg:py-20">
        <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
          <span className="animate-gradient-text bg-gradient-to-r from-navy via-[#0ea5e9] to-deep bg-clip-text text-transparent">
            What I work on
          </span>
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {focusCards.map((card, idx) => (
            <div
              key={card.title}
              className="group rounded-2xl border border-powder bg-white/90 p-6 shadow-sm transition hover:-translate-y-1 hover:border-steel hover:bg-white hover:shadow-md"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-lav font-display text-xs font-bold text-deep ring-1 ring-powder">
                0{idx + 1}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-navy group-hover:text-deep">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{card.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}