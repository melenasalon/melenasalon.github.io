import Link from "next/link";
import { ArrowLeft, CalendarCheck, Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button-variants";
import { studio } from "@/lib/data";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[72vh] items-center justify-center overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 42%, oklch(0.82 0.08 75 / 0.35), transparent 65%)",
        }}
      />

      <div className="mx-auto max-w-xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-card/85 px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-muted-foreground shadow-sm">
          <Sparkles className="size-3.5 text-primary" />
          <span>Страница не найдена</span>
        </div>

        <p
          aria-hidden="true"
          className="mt-6 select-none font-serif text-8xl leading-none tracking-tight text-primary/85 sm:text-9xl"
        >
          404
        </p>

        <h1 className="mt-4 font-serif text-3xl leading-[1.12] tracking-tight text-foreground sm:text-5xl">
          Кажется, эта страница осталась без записи
        </h1>

        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
          Возможно, ссылка устарела или в адресе закралась опечатка. Вернитесь
          на главную или перейдите сразу к выбору процедуры.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className={cn(
              buttonVariants({ size: "lg" }),
              "min-h-12 w-full rounded-full px-7 sm:w-auto"
            )}
          >
            <ArrowLeft className="mr-2 size-4" />
            На главную
          </Link>

          <Link
            href="/#services"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "min-h-12 w-full rounded-full border-primary/35 bg-card/80 px-7 hover:bg-secondary sm:w-auto"
            )}
          >
            <CalendarCheck className="mr-2 size-4 text-primary" />
            Услуги и цены
          </Link>
        </div>

        <p className="mt-8 text-xs text-muted-foreground">
          Если нужна помощь с записью — звоните{" "}
          <a
            href={studio.phoneHref}
            className="font-medium text-foreground underline decoration-primary/50 underline-offset-4 hover:text-primary"
          >
            {studio.phone}
          </a>
        </p>
      </div>
    </section>
  );
}
