"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, GraduationCap } from "lucide-react";
import { education, interests } from "@/data/about";
import { btnSecondary } from "@/lib/ui";

export default function AboutPage() {
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});

  return (
    <div className="relative overflow-hidden">
      {/* Dekorasi Cahaya Halus di Latar Belakang */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[28rem] w-[28rem] rounded-full bg-sky/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-96 -left-32 h-[22rem] w-[22rem] rounded-full bg-powder/50 blur-3xl"
      />

      <div className="relative mx-auto max-w-page px-5 py-16 lg:py-24">
        {/* Bagian Atas: Split-Screen Editorial */}
        <section className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Kolom Kiri: Narasi & Tombol */}
          <div className="lg:col-span-7">
            {/* Judul & Tagline dengan Animasi Warna Full Kiri ke Kanan */}
            <div className="relative mt-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-4 -top-2 h-16 w-48 rounded-full bg-steel/25 blur-2xl animate-pulse"
              />

              <h1 className="relative font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                <span className="animate-gradient-text bg-gradient-to-r from-navy via-deep to-steel bg-clip-text text-transparent">
                  About me
                </span>
              </h1>

              <p className="mt-4 text-xl font-semibold leading-snug sm:text-2xl">
                <span className="animate-gradient-text bg-gradient-to-r from-navy via-[#0ea5e9] to-deep bg-clip-text text-transparent">
                  Turn curiosity into innovation and data into solutions that matter.
                </span>
              </p>
            </div>

            {/* Paragraf Bio Lengkap */}
            <div className="mt-8 max-w-[65ch] space-y-4 border-l-2 border-steel/60 pl-5 text-base leading-relaxed text-navy/90">
              <p>
                Hello! I&apos;m <span className="font-semibold text-navy">Sheva Arzadina Hizbullah Kurniawan</span>, but
                you can call me <span className="font-semibold text-deep">Sheva</span>. I&apos;m a third-semester
                Informatics Engineering student at{" "}
                <span className="font-medium text-navy">Politeknik Negeri Malang (Polinema)</span>, passionate about
                Artificial Intelligence, Machine Learning, and Data Science.
              </p>
              <p>
                I enjoy experimenting with ideas, exploring datasets, building intelligent models, and turning technical
                concepts into practical applications. My interests span data analysis, machine learning, deep learning,
                computer vision, AI agents, and backend development.
              </p>
              <p>
                Using tools such as Python, TensorFlow, Visual Studio Code, and Jupyter Notebook, I continuously explore
                new approaches, test different models, and develop projects that challenge my problem-solving skills.
              </p>
              <p>
                I&apos;m currently focused on growing as an AI Engineer by deepening my technical knowledge, building
                meaningful projects, and learning how to bring AI solutions from experimentation to real-world
                applications.
              </p>
            </div>

            {/* Highlight Goal Quote */}
            <blockquote className="mt-6 max-w-[65ch] rounded-xl border border-powder bg-white/80 px-5 py-3.5 font-display text-sm font-medium italic text-deep shadow-sm">
              &ldquo;My goal is to turn curiosity into innovation and data into solutions that matter.&rdquo;
            </blockquote>

            {/* Ringkasan Tools & Fokus Teknis */}
            <div className="mt-7 flex flex-wrap gap-2">
              {[
                "Python",
                "TensorFlow",
                "PyTorch",
                "Computer Vision",
                "AI Agents",
                "Backend Development",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-powder bg-white/75 px-3 py-1 text-xs font-medium text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Tombol Aksi */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                href="/projects"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-deep px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-deep/20 transition-all hover:-translate-y-0.5 hover:bg-navy hover:shadow-xl hover:shadow-navy/20"
              >
                <span>See my projects</span>
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                  &rarr;
                </span>
              </Link>
              <Link
                href="/contact"
                className={`${btnSecondary} rounded-xl border-powder bg-white/80 px-6 py-3 text-navy hover:border-steel hover:bg-white`}
              >
                Get in touch
              </Link>
            </div>
          </div>

          {/* Kolom Kanan: Foto Besar dengan Bingkai Berlapis */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="relative mx-auto max-w-md">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rotate-2 rounded-3xl border border-steel/40 bg-gradient-to-br from-sky/40 via-powder/40 to-white/60"
              />

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border-2 border-white bg-white shadow-2xl shadow-deep/15">
                <Image
                  src="/images/photo_profile2.jpeg"
                  alt="Portrait of Sheva Arzadina Hizbullah Kurniawan"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top transition duration-500 hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 via-navy/45 to-transparent p-5 pt-14">
                  <p className="font-display text-base font-semibold text-white">
                    Sheva Arzadina Hizbullah Kurniawan
                  </p>
                  <p className="text-xs text-sky">AI &amp; ML Engineering &bull; Polinema</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bagian Education: Campus & Senior High School dengan Logo */}
        <section className="mt-24 border-t border-powder/80 pt-16">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-deep">Background</p>
              <h2 className="mt-1 font-display text-2xl font-bold text-navy sm:text-3xl">Education</h2>
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {education.map((edu) => {
              const showLogo = Boolean(edu.logo) && !failedLogos[edu.institution];

              return (
                <div
                  key={edu.institution}
                  className="group relative flex flex-col justify-between rounded-2xl border border-powder bg-white/90 p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-steel hover:bg-white hover:shadow-lg hover:shadow-deep/10"
                >
                  <div>
                    {/* Header Kartu: Logo Institusi + Period */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-powder bg-white p-2 shadow-sm">
                        {showLogo && edu.logo ? (
                          <Image
                            src={edu.logo}
                            alt={`Logo ${edu.institution}`}
                            width={64}
                            height={64}
                            onError={() =>
                              setFailedLogos((prev) => ({ ...prev, [edu.institution]: true }))
                            }
                            className="h-full w-full object-contain"
                          />
                        ) : (
                          <GraduationCap className="h-8 w-8 text-deep" />
                        )}
                      </div>

                      <div className="flex flex-col items-end gap-1.5">
                        <span className="inline-flex rounded-full bg-lav px-3 py-1 text-xs font-semibold text-deep ring-1 ring-powder">
                          {edu.period}
                        </span>
                        <span className="text-[11px] font-medium text-muted">{edu.level}</span>
                      </div>
                    </div>

                    {/* Nama Sekolah / Kampus */}
                    <h3 className="mt-5 font-display text-xl font-bold text-navy group-hover:text-deep">
                      {edu.institution}
                    </h3>

                    {/* Jurusan & Program Studi */}
                    <div className="mt-2 space-y-1">
                      <p className="text-sm font-semibold text-deep">{edu.department}</p>
                      {edu.program && (
                        <p className="text-sm font-medium text-navy/85">{edu.program}</p>
                      )}
                    </div>

                    {/* Catatan Singkat */}
                    {edu.note && (
                      <p className="mt-3 text-sm leading-relaxed text-muted">{edu.note}</p>
                    )}
                  </div>

                  {/* Link Eksternal Institusi (Opsional) */}
                  {edu.website && (
                    <div className="mt-5 border-t border-powder/70 pt-3.5">
                      <a
                        href={edu.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-deep transition hover:text-navy"
                      >
                        <span>Official Channel / Website</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Bagian Interests: Grid Kartu Bernomor */}
        <section className="mt-24 border-t border-powder/80 pt-16">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-deep">Focus Areas</p>
              <h2 className="mt-1 font-display text-2xl font-bold text-navy sm:text-3xl">What I am interested in</h2>
            </div>
            <p className="text-sm text-muted">Core areas across modeling, evaluation, and deployment.</p>
          </div>

          <dl className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {interests.map((i, idx) => (
              <div
                key={i.title}
                className="group relative overflow-hidden rounded-2xl border border-powder bg-white/85 p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-steel hover:bg-white hover:shadow-lg hover:shadow-deep/10"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-deep to-steel opacity-0 transition-opacity group-hover:opacity-100" />

                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-lav font-display text-xs font-bold text-deep ring-1 ring-powder">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <dt className="mt-4 font-display text-lg font-semibold text-navy group-hover:text-deep">
                  {i.title}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">{i.text}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}