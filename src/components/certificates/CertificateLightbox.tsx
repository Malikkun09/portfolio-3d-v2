"use client";

import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { CertificateItem } from "@/data/certificates";

interface CertificateLightboxProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateLightbox({
  certificate,
  onClose,
}: CertificateLightboxProps) {
  if (!certificate) return null;
  return (
    <CertificateLightboxDialog
      key={certificate.id}
      certificate={certificate}
      onClose={onClose}
    />
  );
}

function CertificateLightboxDialog({
  certificate,
  onClose,
}: {
  certificate: CertificateItem;
  onClose: () => void;
}) {
  const [pageIdx, setPageIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight") {
        setPageIdx((prev) => (prev + 1) % certificate.pages.length);
      } else if (event.key === "ArrowLeft") {
        setPageIdx(
          (prev) =>
            (prev - 1 + certificate.pages.length) % certificate.pages.length,
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [certificate, onClose]);

  const totalPages = certificate.pages.length;
  const activeSrc = certificate.pages[pageIdx] ?? certificate.pages[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="surface-panel-strong relative flex max-h-[94svh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-5 py-4 sm:px-7">
          <div className="min-w-0 flex-1">
            <p className="font-mono-telemetry text-xs text-[var(--ink-muted)]">
              {certificate.issuer} / {certificate.year} / Page {pageIdx + 1} of{" "}
              {totalPages}
            </p>
            <h3
              id="certificate-lightbox-title"
              className="font-display mt-1 truncate text-lg font-bold text-[var(--ink-primary)] sm:text-xl"
            >
              {certificate.title}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setZoomed((prev) => !prev)}
              aria-label={zoomed ? "Reset zoom" : "Zoom in certificate"}
              className="surface-panel inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cobalt)]"
            >
              {zoomed ? (
                <ZoomOut className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            {certificate.pdfUrl && (
              <a
                href={certificate.pdfUrl}
                download
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl bg-[var(--accent-cobalt)] px-4 text-xs font-semibold text-white transition-opacity hover:opacity-90"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Download PDF</span>
              </a>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate viewer"
              className="surface-panel inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cobalt)]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Certificate image viewer */}
        <div className="relative flex-1 overflow-auto bg-black/45 p-4 sm:p-6">
          <div className="mx-auto flex min-h-[340px] items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={activeSrc}
              src={activeSrc}
              alt={`${certificate.title} — Page ${pageIdx + 1}`}
              className="rounded-xl shadow-2xl transition-transform duration-200"
              style={{
                maxHeight: zoomed ? "none" : "64svh",
                width: zoomed ? "135%" : "auto",
                maxWidth: zoomed ? "none" : "100%",
              }}
            />
          </div>
        </div>

        {/* Footer with description & page controls */}
        <div className="flex flex-col justify-between gap-4 border-t border-[var(--border-hairline)] px-5 py-4 sm:flex-row sm:items-center sm:px-7">
          <p className="max-w-2xl text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
            {certificate.description}
          </p>

          {totalPages > 1 && (
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setPageIdx((prev) => (prev - 1 + totalPages) % totalPages)
                }
                aria-label="Previous certificate page"
                className="surface-panel inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl text-[var(--ink-primary)] hover:border-[var(--accent-cobalt)]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <span className="font-mono-telemetry min-w-14 text-center text-xs text-[var(--ink-primary)]">
                {pageIdx + 1} / {totalPages}
              </span>

              <button
                type="button"
                onClick={() => setPageIdx((prev) => (prev + 1) % totalPages)}
                aria-label="Next certificate page"
                className="surface-panel inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl text-[var(--ink-primary)] hover:border-[var(--accent-cobalt)]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
