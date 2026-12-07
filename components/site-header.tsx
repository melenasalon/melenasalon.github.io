"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronUp, Menu } from "lucide-react";
import { navItems, studio } from "@/lib/data";

export function SiteHeader({ appName = "МЕлена" }: { appName?: string }) {
  const [hidden, setHidden] = useState(false);
  const [pinnedOff, setPinnedOff] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      if (pinnedOff) return;
      const currentY = window.scrollY;
      if (currentY > 120 && currentY > lastScrollY.current + 8) {
        setHidden(true);
      } else if (currentY < lastScrollY.current - 8 || currentY <= 80) {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pinnedOff]);

  const isHidden = hidden || pinnedOff;

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full border-b border-border/70 bg-background/90 backdrop-blur-md transition-transform duration-300 ${
          isHidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 sm:px-6 lg:px-8">
          <Link
            href="/#about"
            className="flex min-h-11 items-center gap-3"
            aria-label={`${appName} — на главную`}
          >
            <img
              src="/favicon.svg"
              alt="Логотип студии МЕлена"
              className="h-10 w-10 shrink-0 rounded-full"
            />
            <span className="leading-tight">
              <span className="block text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                {studio.tagline}
              </span>
              <span className="block font-serif text-xl tracking-[0.16em] text-foreground">
                {appName}
              </span>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setPinnedOff(true)}
            aria-label="Скрыть меню"
            title="Скрыть меню"
            className="inline-flex h-9 items-center gap-1 rounded-full border border-border/70 bg-secondary/50 px-2.5 text-xs text-muted-foreground transition-colors hover:text-foreground lg:order-3"
          >
            <ChevronUp className="size-3.5" />
            <span className="hidden sm:inline">Скрыть</span>
          </button>

          <nav
            aria-label="Навигация по разделам"
            className="w-full lg:order-2 lg:w-auto"
          >
            <ul className="flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {navItems.map((item) => (
                <li key={item.href} className="shrink-0">
                  <a
                    href={item.href}
                    className="inline-flex min-h-9 items-center whitespace-nowrap rounded-full px-2.5 text-xs text-foreground/75 transition-colors hover:bg-secondary hover:text-foreground sm:min-h-10 sm:px-3 sm:text-sm"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      {isHidden && (
        <button
          type="button"
          onClick={() => {
            setPinnedOff(false);
            setHidden(false);
          }}
          aria-label="Показать меню"
          className="fixed top-3 right-3 z-50 inline-flex h-10 items-center gap-1.5 rounded-full border border-border/80 bg-background/90 px-3.5 text-xs font-medium text-foreground shadow-sm backdrop-blur-md transition-all hover:bg-secondary"
        >
          <Menu className="size-4 text-primary" />
          <span>Меню</span>
        </button>
      )}
    </>
  );
}
