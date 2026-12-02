"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, Quote, Star } from "lucide-react";

import { cn } from "@/lib/utils";
import { reviews } from "@/lib/data";

function Stars({ value, className }: { value: number; className?: string }) {
  return (
    <span
      className={cn("inline-flex items-center gap-0.5", className)}
      aria-hidden
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={cn(
            "size-4",
            index < Math.round(value)
              ? "fill-primary text-primary"
              : "fill-transparent text-muted-foreground/40"
          )}
        />
      ))}
    </span>
  );
}

export function Reviews() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateScrollState = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    setCanScrollPrev(scroller.scrollLeft > 4);
    setCanScrollNext(
      scroller.scrollLeft + scroller.clientWidth < scroller.scrollWidth - 4
    );
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const scrollByCard = (direction: 1 | -1) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const card = scroller.querySelector<HTMLElement>("[data-review-card]");
    const step = card ? card.offsetWidth + 16 : scroller.clientWidth * 0.9;

    scroller.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <div className="mt-10 flex flex-col gap-8">
      <div className="min-w-0">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
            Отзывы гостей
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canScrollPrev}
              aria-label="Предыдущие отзывы"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card/80 text-foreground/75 transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canScrollNext}
              aria-label="Следующие отзывы"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card/80 text-foreground/75 transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          onScroll={updateScrollState}
          role="list"
          aria-label="Отзывы клиентов"
          className="-mx-4 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:px-0"
        >
          {reviews.map((review) => (
            <article
              key={review.id}
              data-review-card
              role="listitem"
              className="flex w-[85%] shrink-0 snap-start flex-col rounded-2xl border border-border/70 bg-card/90 p-6 shadow-sm sm:w-[340px] lg:w-[360px]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/15 font-serif text-lg text-foreground">
                    {review.name.charAt(0)}
                  </span>
                  <div className="space-y-1">
                    <p className="font-medium leading-snug text-foreground">
                      {review.name}
                    </p>
                    <Stars value={review.rating} />
                  </div>
                </div>
                <Quote className="size-6 shrink-0 text-primary/40" />
              </div>

              <p className="mt-5 flex-1 text-sm leading-relaxed text-foreground/80">
                {review.text}
              </p>

              <div className="mt-5 flex items-end justify-between gap-3 border-t border-border/70 pt-4">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">
                    {review.service}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {review.date}
                  </p>
                </div>
                <span className="whitespace-nowrap font-serif text-lg text-foreground">
                  {review.rating.toFixed(1).replace(".", ",")}
                </span>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-2 text-xs text-muted-foreground sm:hidden">
          Листайте отзывы в сторону →
        </p>
      </div>

      <aside className="rounded-[1.75rem] border border-primary/25 bg-accent/40 p-7 shadow-sm sm:p-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background/70 px-4 py-1.5 text-xs text-muted-foreground">
          <MapPin className="size-3.5 text-primary" />2 города: Омск и Калачинск
        </span>
        <h3 className="mt-5 font-serif text-2xl leading-snug text-foreground">
          Обратная связь
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-foreground/80">
          Всегда остаюсь на связи после визита, чтобы проконтролировать
          заживление и ответить на любые вопросы.
        </p>
      </aside>
    </div>
  );
}
