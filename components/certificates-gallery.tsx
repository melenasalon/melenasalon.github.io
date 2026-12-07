"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  X,
} from "lucide-react";

import { awards } from "@/lib/data";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

const CERTIFICATES_PAGE_SIZE_DESKTOP = 8;
const CERTIFICATES_PAGE_SIZE_MOBILE = 4;

type Certificate = (typeof awards.certificates)[number];

function getCertificateAlt(certificate: Certificate) {
  return "alt" in certificate
    ? certificate.alt
    : `${certificate.title} — ${certificate.issuer}`;
}

export function CertificatesGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [pageSize, setPageSize] = useState(CERTIFICATES_PAGE_SIZE_DESKTOP);
  const [visibleCount, setVisibleCount] = useState(
    CERTIFICATES_PAGE_SIZE_DESKTOP
  );
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");

    const applyPageSize = () => {
      const nextPageSize = mediaQuery.matches
        ? CERTIFICATES_PAGE_SIZE_DESKTOP
        : CERTIFICATES_PAGE_SIZE_MOBILE;
      setPageSize(nextPageSize);
      setVisibleCount(nextPageSize);
    };

    applyPageSize();
    mediaQuery.addEventListener("change", applyPageSize);

    return () => mediaQuery.removeEventListener("change", applyPageSize);
  }, []);

  const certificates = awards.certificates;
  const visibleCertificates = certificates.slice(0, visibleCount);
  const hasMoreCertificates = certificates.length > visibleCount;
  const isExpanded = visibleCount > pageSize;
  const activeCertificate =
    activeIndex === null ? null : certificates[activeIndex];

  const handleCollapse = () => {
    setVisibleCount(pageSize);
    containerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const showPrevious = () => {
    setActiveIndex((index) =>
      index === null
        ? null
        : (index - 1 + certificates.length) % certificates.length
    );
  };

  const showNext = () => {
    setActiveIndex((index) =>
      index === null ? null : (index + 1) % certificates.length
    );
  };

  const horizontals = visibleCertificates
    .map((cert, originalIndex) => ({ cert, originalIndex }))
    .filter(({ cert }) => cert.height <= cert.width);
  const portraits = visibleCertificates
    .map((cert, originalIndex) => ({ cert, originalIndex }))
    .filter(({ cert }) => cert.height > cert.width);

  const arrangedItems: {
    cert: Certificate;
    originalIndex: number;
    spanClass: string;
  }[] = [];
  let hIdx = 0;
  let pIdx = 0;

  while (hIdx < horizontals.length || pIdx < portraits.length) {
    for (let i = 0; i < 3 && hIdx < horizontals.length; i++) {
      arrangedItems.push({ ...horizontals[hIdx++], spanClass: "sm:row-span-4" });
    }
    if (hIdx < horizontals.length) {
      arrangedItems.push({ ...horizontals[hIdx++], spanClass: "sm:row-span-4" });
    }
    if (pIdx < portraits.length) {
      arrangedItems.push({ ...portraits[pIdx++], spanClass: "sm:row-span-8" });
    }
    if (pIdx < portraits.length) {
      arrangedItems.push({ ...portraits[pIdx++], spanClass: "sm:row-span-8" });
    }
    if (hIdx < horizontals.length) {
      arrangedItems.push({ ...horizontals[hIdx++], spanClass: "sm:row-span-4" });
    }
  }

  return (
    <div ref={containerRef} className="mt-8 scroll-mt-28">
      <div
        className={`grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 ${
          isExpanded
            ? "sm:grid-flow-dense sm:auto-rows-[52px]"
            : "sm:h-[680px] sm:grid-flow-col sm:grid-rows-12"
        }`}
      >
        {arrangedItems.map(
          ({ cert: certificate, originalIndex, spanClass }, idx) => {
            const isPortrait = certificate.height > certificate.width;

            return (
              <button
                key={certificate.src}
                type="button"
                onClick={() => setActiveIndex(originalIndex)}
                aria-label={`Открыть документ «${certificate.title}» крупным планом`}
                style={
                  {
                    "--glow-delay": `${((idx * 2.7) % 7).toFixed(1)}s`,
                    "--glow-duration": `${7.5 + (idx % 4) * 1.3}s`,
                  } as React.CSSProperties
                }
                className={`certificate-glow group relative overflow-hidden rounded-2xl border border-primary/30 bg-card text-left focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40 ${
                  isPortrait
                    ? "aspect-[3/4] sm:aspect-auto"
                    : "aspect-[4/3] sm:aspect-auto"
                } ${spanClass}`}
              >
                <Image
                  src={certificate.src}
                  alt={getCertificateAlt(certificate)}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/10 to-transparent"
                />
                <span className="absolute inset-x-0 bottom-0 p-3 text-background sm:p-4">
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-background/70">
                    {certificate.category} · {certificate.year}
                  </span>
                  <span className="mt-1 block font-serif text-sm leading-snug sm:text-base">
                    {certificate.title}
                  </span>
                </span>
                <span className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-background/90 text-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <ArrowUpRight className="size-4" />
                </span>
              </button>
            );
          }
        )}
      </div>

      {hasMoreCertificates || isExpanded ? (
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {hasMoreCertificates ? (
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => setVisibleCount((count) => count + pageSize)}
            >
              Показать еще
              <ChevronDown className="size-4" />
            </Button>
          ) : null}
          {isExpanded ? (
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={handleCollapse}
            >
              Скрыть
              <ChevronUp className="size-4" />
            </Button>
          ) : null}
        </div>
      ) : null}

      <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
        {awards.note}
      </p>

      <Dialog
        open={activeCertificate !== null}
        onOpenChange={(open) => {
          if (!open) setActiveIndex(null);
        }}
      >
        <DialogContent className="max-w-4xl border-0 bg-transparent p-0 shadow-none">
          {activeCertificate ? (
            <figure className="certificate-glow overflow-hidden rounded-[1.5rem] border border-primary/40 bg-background shadow-2xl">
              <button
                type="button"
                aria-label="Закрыть просмотр"
                onClick={() => setActiveIndex(null)}
                className="relative flex max-h-[74vh] w-full cursor-zoom-out items-center justify-center bg-foreground/95 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
              >
                <Image
                  src={activeCertificate.src}
                  alt={getCertificateAlt(activeCertificate)}
                  width={activeCertificate.width}
                  height={activeCertificate.height}
                  className="h-auto max-h-[74vh] w-auto max-w-full object-contain"
                />
              </button>
              <figcaption className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <div className="space-y-1">
                  <DialogTitle>{activeCertificate.title}</DialogTitle>
                  <DialogDescription>
                    {activeCertificate.issuer} · {activeCertificate.year}
                  </DialogDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Предыдущий документ"
                    onClick={showPrevious}
                  >
                    <ChevronLeft className="size-4" />
                  </Button>
                  <span className="min-w-16 text-center text-xs tabular-nums text-muted-foreground">
                    {(activeIndex ?? 0) + 1} / {certificates.length}
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Следующий документ"
                    onClick={showNext}
                  >
                    <ChevronRight className="size-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Закрыть просмотр"
                    onClick={() => setActiveIndex(null)}
                  >
                    <X className="size-4" />
                  </Button>
                </div>
              </figcaption>
            </figure>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
