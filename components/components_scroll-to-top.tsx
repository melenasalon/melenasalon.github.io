"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Button
      type="button"
      aria-label="Пролистать наверх"
      title="Пролистать наверх"
      onClick={scrollToTop}
      className={cn(
        "fixed right-4 bottom-4 z-40 size-12 rounded-full shadow-lg shadow-foreground/20 transition-all duration-300 sm:right-6 sm:bottom-6",
        isVisible
          ? "pointer-events-auto translate-y-0 opacity-100 animate-in fade-in slide-in-from-bottom-2"
          : "pointer-events-none translate-y-2 opacity-0"
      )}
    >
      <ArrowUp className="size-5" />
    </Button>
  );
}
