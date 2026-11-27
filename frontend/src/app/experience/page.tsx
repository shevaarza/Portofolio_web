"use client";

import { useState } from "react";
import Image from "next/image";
import { Award, Calendar, CheckCircle2, ExternalLink, FileText, Maximize2, X } from "lucide-react";
import PageIntro from "@/components/PageIntro";
import { certifications, type Certification } from "@/data/certifications";

// Logo SVG bergaya resmi Coding Camp powered by DBS Foundation
function CodingCampLogo() {
  return (
    <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl border border-powder bg-white p-2 shadow-sm">
      <div className="flex items-center gap-0.5 font-mono text-sm font-extrabold tracking-tighter text-navy">
        <span className="text-deep">{"{"}</span>
        <span className="text-[#E11D48]">/</span>
        <span className="text-deep">{"}"}</span>
      </div>
      <span className="mt-0.5 text-[7px] font-extrabold uppercase leading-none tracking-wider text-navy">
        CODING
      </span>
      <span className="text-[7px] font-extrabold uppercase leading-none tracking-wider text-deep">
        CAMP
      </span>
    </div>
  );
}

export default function ExperiencePage() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  const isPdf = (path: string) => path.toLowerCase().endsWith(".pdf");

  return (
    <div className="mx-auto max-w-page px-5 py-16">
      <PageIntro title="Experience">
        Programs and certifications that shaped how I work.
      </PageIntro>

      {/* Bagian Programs */}
      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold text-navy">Programs</h2>
        <div className="mt-4 border-t border-powder pt-6">
          <div className="group flex flex-col gap-5 rounded-2xl border border-powder bg-white/90 p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-steel hover:bg-white hover:shadow-md sm:flex-row sm:items-start">
            <CodingCampLogo />

            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-navy">
                  Coding Camp powered by DBS Foundation
                </h3>
                <span className="rounded-full border border-powder bg-lav px-3 py-1 text-xs font-medium text-muted">
                  2026
                </span>
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-deep/10 px-3 py-1 text-xs font-semibold text-deep ring-1 ring-deep/20">
                  <span className="h-1.5 w-1.5 rounded-full bg-deep" />
                  as AI Engineering
                </span>
                <span className="text-xs font-medium text-muted">
                  DBS Foundation &times; Dicoding
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                Selected participant in the AI Engineer learning track, focusing on supervised &amp; unsupervised
                machine learning, neural networks, natural language processing, and building end-to-end applied AI
                solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bagian Certifications (11 Sertifikat) */}
      <section className="mt-16">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-navy">Certifications</h2>
          <span className="rounded-full border border-powder bg-white px-3 py-1 text-xs font-medium text-muted">
            {certifications.length} Certificates
          </span>
        </div>

        <div className="mt-4 grid gap-6 border-t border-powder pt-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => {
            const pdfFile = isPdf(cert.file);

            return (
              <article
                key={cert.file}
                className="group flex flex-col overflow-hidden rounded-2xl border border-powder bg-white shadow-sm transition hover:-translate-y-1 hover:border-steel hover:shadow-lg hover:shadow-deep/10"
              >
                {/* Preview Sertifikat (Klik untuk Zoom / Buka) */}
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="relative aspect-[16/11] w-full overflow-hidden border-b border-powder bg-lav text-left focus:outline-none"
                  aria-label={`Preview certificate ${cert.title}`}
                >
                  {pdfFile ? (
                    <div className="relative h-full w-full overflow-hidden bg-white">
                      {/* Embedded PDF Thumbnail tanpa toolbar */}
                      <iframe
                        src={`${encodeURI(cert.file)}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                        title={cert.title}
                        className="pointer-events-none h-full w-full border-0"
                      />
                      <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-navy/85 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                        <FileText className="h-3 w-3" />
                        PDF
                      </span>
                    </div>
                  ) : (
                    <Image
                      src={encodeURI(cert.file)}
                      alt={cert.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  )}

                  {/* Overlay Hover */}
                  <div className="absolute inset-0 flex items-center justify-center bg-navy/40 opacity-0 transition group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-navy shadow">
                      <Maximize2 className="h-3.5 w-3.5 text-deep" />
                      Lihat Sertifikat
                    </span>
                  </div>
                </button>

                {/* Detail Informasi Sertifikat */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-deep">
                        <Award className="h-3.5 w-3.5 shrink-0" />
                        {cert.issuer}
                      </span>
                      {cert.credentialId && (
                        <span className="rounded-md bg-lav px-2 py-0.5 font-mono text-[11px] font-medium text-muted ring-1 ring-powder">
                          {cert.credentialId}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2.5 font-display text-base font-semibold leading-snug text-navy group-hover:text-deep">
                      {cert.title}
                    </h3>

                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-steel" />
                        {cert.issuedDate}
                      </span>
                      {cert.validUntil && (
                        <span className="inline-flex items-center gap-1 text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Valid s/d {cert.validUntil}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Footer Kartu: Buka Dokumen / Link Verifikasi */}
                  <div className="mt-5 flex items-center justify-between border-t border-powder/70 pt-3.5">
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="text-xs font-semibold text-deep transition hover:text-navy"
                    >
                      Preview Dokumen
                    </button>

                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-muted transition hover:text-deep"
                      >
                        <span>Verifikasi</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Modal Lightbox Preview Sertifikat Ukuran Penuh (PDF & Gambar) */}
      {selectedCert && (
        <div
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-powder bg-white shadow-2xl"
          >
            {/* Header Modal */}
            <div className="flex items-center justify-between border-b border-powder px-5 py-3.5">
              <div>
                <h3 className="font-display text-sm font-semibold text-navy sm:text-base">
                  {selectedCert.title}
                </h3>
                <p className="text-xs text-muted">
                  {selectedCert.issuer}
                  {selectedCert.credentialId ? ` • ID: ${selectedCert.credentialId}` : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="rounded-lg p-1.5 text-muted transition hover:bg-lav hover:text-navy"
                aria-label="Close preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Isi Modal: PDF Viewer atau Gambar */}
            <div className="relative h-[70vh] w-full bg-lav">
              {isPdf(selectedCert.file) ? (
                <iframe
                  src={encodeURI(selectedCert.file)}
                  title={selectedCert.title}
                  className="h-full w-full border-0"
                />
              ) : (
                <Image
                  src={encodeURI(selectedCert.file)}
                  alt={selectedCert.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain p-3"
                />
              )}
            </div>

            {/* Footer Modal */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-powder bg-lav/50 px-5 py-3">
              <span className="text-xs text-muted">
                Diterbitkan {selectedCert.issuedDate}
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={encodeURI(selectedCert.file)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-powder bg-white px-3.5 py-2 text-xs font-semibold text-navy transition hover:border-steel"
                >
                  <span>Buka Tab Baru</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                {selectedCert.credentialUrl && (
                  <a
                    href={selectedCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-deep px-4 py-2 text-xs font-semibold text-white transition hover:bg-navy"
                  >
                    <span>Verifikasi Resmi</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}