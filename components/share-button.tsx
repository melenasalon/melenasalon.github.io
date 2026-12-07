"use client";

import { Share2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button-variants";

export function ShareButton({ className }: { className?: string }) {
  const handleShare = async () => {
    const shareData = {
      title: "Студия красоты МЕлена — Омск и Калачинск",
      text: "Косметология, перманентный макияж и пирсинг от мастера Елены Миненковой",
      url: window.location.origin,
    };

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        return;
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.origin);
      toast.success("Ссылка на сайт скопирована в буфер обмена");
    } catch {
      toast.error("Не удалось скопировать ссылку");
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className={cn(
        buttonVariants({ variant: "outline", size: "lg" }),
        "min-h-12 cursor-pointer gap-3 rounded-full border-background/25 bg-transparent px-7 text-background hover:bg-background/10 hover:text-background",
        className
      )}
    >
      <Share2 className="mr-2 size-4 text-primary" />
      Поделиться
    </button>
  );
}
