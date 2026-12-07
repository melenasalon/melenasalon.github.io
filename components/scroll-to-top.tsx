"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [bottomOffset, setBottomOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400);

      const footer = document.querySelector("footer");
      if (footer) {
        const footerTop = footer.getBoundingClientRect().top;
        const overlap = window.innerHeight - footerTop;
        const maxOffset =
          window.innerWidth < 768
            ? 115
            : Math.max(0, window.innerHeight - 140);
        setBottomOffset(overlap > 0 ? Math.min(overlap, maxOffset) : 0);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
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
      style={
        bottomOffset > 0
          ? { transform: `translateY(-${bottomOffset}px)` }
          : undefined
      }
      className={cn(
        "fixed right-4 bottom-4 z-40 size-12 rounded-full shadow-lg shadow-foreground/20 transition-all duration-150 sm:right-6 sm:bottom-6",
        isVisible
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      )}
    >
      <ArrowUp className="size-5" />
    </Button>
  );
}
