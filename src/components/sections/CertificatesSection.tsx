"use client";

import { useState } from "react";
import { Award, FileText, Layers } from "lucide-react";
import {
  certificates,
  type CertificateCategory,
  type CertificateItem,
} from "@/data/certificates";
import { clearGrokBotReaction, setGrokBotReaction } from "@/lib/bot-state";
import { CertificateLightbox } from "@/components/certificates/CertificateLightbox";

type FilterValue = "All" | CertificateCategory;

export function CertificatesSection() {
  const [filter, setFilter] = useState<FilterValue>("All");
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);

  const counts: Record<FilterValue, number> = {
    All: certificates.length,
    Dicoding: certificates.filter((c) => c.category === "Dicoding").length,
    "Cloud & AI": certificates.filter((c) => c.category === "Cloud & AI").length,
    Hackathon: certificates.filter((c) => c.category === "Hackathon").length,
  };

  const filtered =
    filter === "All"
      ? certificates
      : certificates.filter((item) => item.category === filter);

  const filterTabs: FilterValue[] = [
    "All",
    "Dicoding",
    "Cloud & AI",
    "Hackathon",
  ];

  return (
    <section
      id="certificates"
      className="relative px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-display text-[clamp(2rem,4.4vw,3.5rem)] font-bold leading-[1.06] text-[var(--ink-primary)]">
              Certificate vault
            </h2>
            <p className="mt-4 max-w-[60ch] text-base text-[var(--ink-secondary)]">
              11 verified graduation, cloud/AI, and hackathon certificates
              spanning 27 multi-page records. Select any sheet to inspect every
              page in full resolution or download the original PDF.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter certificates by category"
            className="flex flex-wrap gap-2"
          >
            {filterTabs.map((tab) => {
              const selected = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className="min-h-11 cursor-pointer rounded-xl border px-4 text-sm font-medium transition-colors duration-200"
                  style={{
                    borderColor: selected
                      ? "var(--accent-cobalt)"
                      : "var(--border-hairline)",
                    backgroundColor: selected
                      ? "var(--accent-cobalt)"
                      : "var(--bg-surface)",
                    color: selected ? "#FFFFFF" : "var(--ink-secondary)",
                  }}
                >
                  <span>{tab}</span>
                  <span className="font-mono-telemetry ml-2 text-xs opacity-80">
                    {counts[tab]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cert) => (
            <button
              key={cert.id}
              type="button"
              onMouseEnter={() =>
                setGrokBotReaction(
                  "happy",
                  `Verified: ${cert.issuer} (${cert.pages.length}p)`,
                  "#F5A524",
                )
              }
              onMouseLeave={() => clearGrokBotReaction()}
              onClick={() => setActiveCert(cert)}
              className="surface-panel tilt-card group flex cursor-pointer flex-col overflow-hidden rounded-3xl text-left transition-all duration-250 hover:-translate-y-1.5 hover:border-[var(--accent-cobalt)] hover:shadow-[0_20px_48px_rgba(0,0,0,0.34)]"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[var(--bg-surface-solid)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cert.pages[0]}
                  alt={cert.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-black/70 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md">
                    <Award
                      className="h-3.5 w-3.5 text-[var(--accent-amber)]"
                      aria-hidden="true"
                    />
                    {cert.issuer}
                  </span>
                  <span className="font-mono-telemetry inline-flex items-center gap-1 rounded-lg bg-black/70 px-2.5 py-1 text-xs text-white backdrop-blur-md">
                    <Layers className="h-3 w-3" aria-hidden="true" />
                    {cert.pages.length} {cert.pages.length > 1 ? "pages" : "page"}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-display text-base font-bold leading-snug text-[var(--ink-primary)] sm:text-lg">
                    {cert.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 text-xs text-[var(--ink-muted)]">
                  <span className="font-mono-telemetry">{cert.year}</span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-[var(--accent-cobalt)]">
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    {cert.pdfUrl ? "Inspect & PDF" : "Inspect full view"}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <CertificateLightbox
        certificate={activeCert}
        onClose={() => setActiveCert(null)}
      />
    </section>
  );
}
