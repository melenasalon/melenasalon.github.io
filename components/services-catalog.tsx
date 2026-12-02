"use client";

import { useState } from "react";
import {
  Clock,
  Eye,
  Flower2,
  Hand,
  Palette,
  Phone,
  Scissors,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button-variants";
import { formatPrice, serviceCategories, studio } from "@/lib/data";

const categoryIcons = {
  scissors: Scissors,
  palette: Palette,
  hand: Hand,
  flower: Flower2,
  eye: Eye,
} as const;

export function ServicesCatalog() {
  const [activeId, setActiveId] = useState<
    (typeof serviceCategories)[number]["id"]
  >(serviceCategories[0].id);
  const activeCategory =
    serviceCategories.find((category) => category.id === activeId) ??
    serviceCategories[0];

  return (
    <div className="mt-10">
      <div
        role="tablist"
        aria-label="Категории услуг"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
      >
        {serviceCategories.map((category) => {
          const Icon = categoryIcons[category.icon];
          const isActive = category.id === activeId;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              id={`tab-${category.id}`}
              aria-selected={isActive}
              aria-controls={`panel-${category.id}`}
              onClick={() => setActiveId(category.id)}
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
        key={activeCategory.id}
        role="tabpanel"
        id={`panel-${activeCategory.id}`}
        aria-labelledby={`tab-${activeCategory.id}`}
        className="animate-in fade-in slide-in-from-bottom-3 mt-8 duration-300"
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {activeCategory.services.map((service) => (
            <div
              key={service.name}
              className="flex items-start justify-between gap-4 rounded-2xl border border-border/70 bg-card/90 p-5 shadow-sm"
            >
              <div className="space-y-1.5">
                <p className="font-medium leading-snug text-foreground">
                  {service.name}
                </p>
                <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock className="size-3.5" />
                  {service.duration}
                </p>
              </div>
              <p className="whitespace-nowrap font-serif text-xl leading-none text-foreground tabular-nums">
                {formatPrice(service.price)}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 overflow-hidden rounded-[1.75rem] border border-primary/25 bg-foreground text-background shadow-xl shadow-foreground/15">
        <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/15">
              <Sparkles className="size-5 text-primary" />
            </span>
            <div className="space-y-1">
              <p className="font-serif text-2xl leading-snug">
                Готовы к переменам?
              </p>
              <p className="max-w-md text-sm leading-relaxed text-background/70">
                Позвоните — подберём удобное время и мастера под ваши пожелания.
              </p>
            </div>
          </div>
          <a
            href={studio.phoneHref}
            className={cn(
              buttonVariants({ size: "lg" }),
              "min-h-12 shrink-0 rounded-full px-7"
            )}
          >
            <Phone className="size-4" />
            {studio.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
