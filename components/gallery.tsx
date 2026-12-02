"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronDown,
  Ear,
  Gem,
  LayoutGrid,
  Palette,
  Syringe,
} from "lucide-react";

import { galleryCategories, galleryWorks } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

const categoryIcons = {
  "layout-grid": LayoutGrid,
  syringe: Syringe,
  palette: Palette,
  gem: Gem,
  ear: Ear,
} as const;

type GalleryCategoryId = (typeof galleryCategories)[number]["id"];

const GALLERY_PAGE_SIZE_DESKTOP = 8;
const GALLERY_PAGE_SIZE_MOBILE = 4;

export function Gallery() {
  const [activeCategoryId, setActiveCategoryId] =
    useState<GalleryCategoryId>("all");
  const [activeWorkId, setActiveWorkId] = useState<string | null>(null);
  const [pageSize, setPageSize] = useState(GALLERY_PAGE_SIZE_DESKTOP);
  const [visibleCount, setVisibleCount] = useState(GALLERY_PAGE_SIZE_DESKTOP);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    const applyPageSize = () => {
      const nextPageSize = mediaQuery.matches
        ? GALLERY_PAGE_SIZE_DESKTOP
        : GALLERY_PAGE_SIZE_MOBILE;
      setPageSize(nextPageSize);
      setVisibleCount(nextPageSize);
    };

    applyPageSize();
    mediaQuery.addEventListener("change", applyPageSize);

    return () => mediaQuery.removeEventListener("change", applyPageSize);
  }, []);

  const activeWork =
    galleryWorks.find((work) => work.id === activeWorkId) ?? null;

  const categoryWorks =
    activeCategoryId === "all"
      ? galleryWorks
      : galleryWorks.filter((work) => work.category === activeCategoryId);

  const visibleWorks = categoryWorks.slice(0, visibleCount);
  const hasMoreWorks = categoryWorks.length > visibleCount;

  const handleCategoryChange = (categoryId: GalleryCategoryId) => {
    setActiveCategoryId(categoryId);
    setVisibleCount(pageSize);
  };

  return (
    <div className="mt-10">
      <div
        role="tablist"
        aria-label="Направления работ"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
      >
        {galleryCategories.map((category) => {
          const Icon = categoryIcons[category.icon];
          const isActive = category.id === activeCategoryId;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              id={`gallery-tab-${category.id}`}
              aria-selected={isActive}
              aria-controls={`gallery-panel-${category.id}`}
              onClick={() => handleCategoryChange(category.id)}
              className={cn(
                "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40",
                isActive
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "border-border bg-card/80 text-foreground/75 hover:bg-secondary hover:text-foreground"
              )}
            >
              <Icon className="size-4" />
              {category.name}
            </button>
          );
        })}
      </div>

      <div
        key={activeCategoryId}
        role="tabpanel"
        id={`gallery-panel-${activeCategoryId}`}
        aria-labelledby={`gallery-tab-${activeCategoryId}`}
        className="mt-8 grid animate-in fade-in grid-cols-2 gap-3 duration-300 slide-in-from-bottom-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4"
      >
        {visibleWorks.map((work) => (
          <button
            key={work.id}
            type="button"
            onClick={() => setActiveWorkId(work.id)}
            aria-label={`Открыть работу «${work.title}» крупным планом`}
            className="group relative aspect-square overflow-hidden rounded-2xl border border-border/70 bg-card text-left shadow-sm transition-shadow focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40 hover:shadow-lg"
          >
            <Image
              src={work.image}
              alt={work.alt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/75 via-foreground/10 to-transparent"
            />
            <span className="absolute inset-x-0 bottom-0 p-3 text-background sm:p-4">
              <span className="block font-serif text-base leading-snug sm:text-lg">
                {work.title}
              </span>
            </span>
            <span className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-background/90 text-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              <ArrowUpRight className="size-4" />
            </span>
          </button>
        ))}
      </div>

      {hasMoreWorks ? (
        <div className="mt-8 flex justify-center">
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => setVisibleCount((count) => count + pageSize)}
          >
            Показать еще
            <ChevronDown className="size-4" />
          </Button>
        </div>
      ) : null}

      <Dialog
        open={activeWork !== null}
        onOpenChange={(open) => {
          if (!open) setActiveWorkId(null);
        }}
      >
        <DialogContent className="max-w-3xl border-0 bg-transparent p-0 shadow-none">
          {activeWork ? (
            <figure className="overflow-hidden rounded-[1.5rem] border border-background/20 bg-background shadow-2xl">
              <div
                role="button"
                tabIndex={0}
                aria-label="Закрыть просмотр"
                onClick={() => setActiveWorkId(null)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setActiveWorkId(null);
                  }
                }}
                className="flex max-h-[74vh] cursor-zoom-out items-center justify-center bg-foreground/95 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
              >
                <Image
                  src={activeWork.image}
                  alt={activeWork.alt}
                  width={1200}
                  height={1200}
                  className="h-auto max-h-[74vh] w-auto max-w-full object-contain"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-4 p-4 sm:p-5">
                <div className="space-y-1">
                  <DialogTitle>{activeWork.title}</DialogTitle>
                  <DialogDescription>Работа студии МЕлена</DialogDescription>
                </div>
                <span className="hidden shrink-0 text-xs uppercase tracking-[0.2em] text-muted-foreground sm:block">
                  Работа студии
                </span>
              </figcaption>
            </figure>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
