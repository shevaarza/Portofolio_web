import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { education, interests } from "@/data/about";
import { site } from "@/data/site";
import { btnSecondary } from "@/lib/ui";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}: interests in AI, machine learning and applied software.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-page px-5 py-16">
      {/* Bagian Atas: Split-Screen (Teks + Tombol di Kiri, Foto Besar di Kanan) */}
      <section className="grid items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {/* Judul & Tagline Besar dengan Efek Bersinar (Glow) */}
          <div>
            <h1 className="font-display text-4xl font-bold tracking-tight text-white drop-shadow-[0_0_20px_rgba(56,189,248,0.45)] sm:text-5xl lg:text-6xl">
              About me
            </h1>
            <p className="mt-4 bg-gradient-to-r from-sky-300 via-cyan-200 to-indigo-300 bg-clip-text text-xl font-medium leading-snug text-transparent drop-shadow-[0_0_16px_rgba(56,189,248,0.35)] sm:text-2xl">
              I want to connect machine learning models to software people can actually use.
            </p>
          </div>

          <div className="mt-8 max-w-[65ch] space-y-4 text-mist/90 leading-relaxed">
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

          {/* Tombol Aksi Dipindahkan ke Atas agar Langsung Terlihat */}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-medium text-slate-950 transition hover:bg-sky-400"
            >
              See my projects
            </Link>
            <Link href="/contact" className={btnSecondary}>
              Get in touch
            </Link>
          </div>
        </div>

        {/* Kolom Foto Besar (Kanan) */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl border border-line bg-white/[0.03] shadow-2xl shadow-sky-500/5">
            <Image
              src="/images/profile.jpeg"
              alt={`Portrait of ${site.name}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* Bagian Interests: Grid Kartu 3 Kolom */}
      <section className="mt-20">
        <h2 className="text-2xl font-semibold">What I am interested in</h2>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {interests.map((i) => (
            <div
              key={i.title}
              className="rounded-xl border border-line bg-white/[0.02] p-5 transition hover:border-sky-400/40 hover:bg-white/[0.04]"
            >
              <dt className="font-display font-medium text-white">{i.title}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-slate">{i.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Bagian Education (Tetap Muncul Jika Data Tersedia) */}
      {education.length > 0 && (
        <section className="mt-20">
          <h2 className="text-2xl font-semibold">Education</h2>
          <ul className="mt-6 max-w-2xl divide-y divide-line border-y border-line">
            {education.map((e) => (
              <li key={e.institution} className="py-4">
                <p className="font-display font-medium">{e.institution}</p>
                {e.program && <p className="text-slate">{e.program}</p>}
                {e.period && <p className="text-sm text-slate/80">{e.period}</p>}
                {e.note && <p className="mt-1 text-slate">{e.note}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}