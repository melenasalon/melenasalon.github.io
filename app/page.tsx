import {
  ArrowRight,
  Award,
  BadgeCheck,
  Clock,
  Ear,
  Gem,
  Gift,
  Heart,
  Leaf,
  MapPin,
  Medal,
  MessageCircle,
  Palette,
  Phone,
  QrCode,
  Send,
  ShieldCheck,
  Sparkles,
  Syringe,
  Trophy,
} from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button-variants";
import { Card, CardContent } from "@/components/ui/card";
import { Gallery } from "@/components/gallery";
import { CertificatesGallery } from "@/components/certificates-gallery";
import { Reviews } from "@/components/reviews";
import { GlowTitle } from "@/components/glow-title";
import { ShareButton } from "@/components/share-button";
import {
  advantages,
  awards,
  directions,
  giftCertificates,
  locations,
  master,
  socialLinks,
  studio,
  workingHours,
} from "@/lib/data";

const advantageIcons = {
  award: Award,
  leaf: Leaf,
  heart: Heart,
} as const;

const masterApproachIcons = {
  sparkles: Sparkles,
  leaf: Leaf,
  shield: ShieldCheck,
} as const;

const awardIcons = {
  trophy: Trophy,
  medal: Medal,
  badge: BadgeCheck,
  award: Award,
  syringe: Syringe,
} as const;

const directionIcons = {
  syringe: Syringe,
  palette: Palette,
  gem: Gem,
  ear: Ear,
} as const;

const socialIcons = {
  Telegram: Send,
  MAX: MessageCircle,
} as const;

export default function HomePage() {
  return (
    <>
      <section
        id="about"
        className="gradient-warm-hero relative scroll-mt-24 overflow-hidden"
      >
        <div
          aria-hidden
          className="glow-primary pointer-events-none absolute -left-24 top-16 h-64 w-64 rounded-full"
        />
        <div
          aria-hidden
          className="glow-accent pointer-events-none absolute -right-16 top-0 h-80 w-80 rounded-full"
        />
        <div className="relative mx-auto w-full max-w-4xl px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:px-8 lg:pb-24">
          <div className="animate-in fade-in slide-in-from-bottom-4 space-y-8 duration-700">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-background/70 px-4 py-1.5 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                <Sparkles className="size-3.5 text-primary" />
                Эстетика и уход
              </span>
              <div className="space-y-3">
                <GlowTitle
                  text="Студия красоты МЕлена"
                  className="font-serif text-5xl leading-[0.98] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
                />
                <p className="font-serif text-2xl leading-snug text-foreground/85 sm:text-3xl">
                  Профессиональная косметика и персональный подход
                </p>
              </div>
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Камерное пространство, где мастер с десятилетним опытом бережно
                подчёркивает вашу индивидуальность с помощью проверенных
                средств
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#services"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "min-h-12 rounded-full px-7 text-sm"
                )}
              >
                К направлениям и услугам
                <ArrowRight className="size-4" />
              </a>
              <a
                href="#contacts"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "min-h-12 rounded-full bg-background/70 px-7 text-sm backdrop-blur-sm"
                )}
              >
                Связаться с мастером
              </a>
            </div>

            <div
              id="advantages"
              className="grid max-w-2xl scroll-mt-28 gap-2.5 sm:grid-cols-3 sm:gap-3"
            >
              {advantages.map((item) => {
                const Icon = advantageIcons[item.icon];
                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-2.5 rounded-2xl border border-primary/25 bg-card/90 px-3.5 py-3 shadow-sm backdrop-blur-sm"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/12">
                      <Icon className="size-4 text-primary" />
                    </span>
                    <p className="text-xs font-medium leading-snug text-foreground sm:text-[13px]">
                      {item.title}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      <section
        id="master"
        className="scroll-mt-24 bg-secondary/40 py-20 sm:py-24"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
            <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
              <div
                aria-hidden
                className="absolute -inset-3 rounded-[2.75rem] border border-primary/25"
              />
              <div className="relative overflow-hidden rounded-[2.25rem] border border-primary/25 bg-card/90 p-5 shadow-2xl shadow-foreground/10 backdrop-blur-sm sm:p-7">
                <div
                  aria-hidden
                  className="pattern-dots-warm absolute inset-0 opacity-50"
                />
                <div className="relative flex flex-col items-center gap-6">
                  <div className="relative w-full overflow-hidden rounded-[1.6rem] border border-primary/20 bg-secondary/50">
                    <Image
                      src="assets/MElena.jpg"
                      alt={`${master.name} — ${master.role}`}
                      width={960}
                      height={1280}
                      sizes="(max-width: 1024px) 384px, 40vw"
                      className="aspect-[3/4] w-full object-cover object-center"
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-foreground/25 via-foreground/5 to-transparent"
                    />
                  </div>

                  <div className="space-y-1 text-center">
                    <p className="font-serif text-3xl leading-tight text-foreground">
                      Елена Миненкова
                    </p>
                    <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                      {master.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
                  О мастере
                </p>
                <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
                  Один мастер — полное внимание к вам
                </h2>
                <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
                  {master.intro}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {master.approach.map((item) => {
                  const Icon = masterApproachIcons[item.icon];
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-border/70 bg-background/70 p-5 backdrop-blur-sm"
                    >
                      <Icon className="size-5 text-primary" />
                      <p className="mt-3 text-sm font-medium leading-snug text-foreground">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              <blockquote className="border-l-2 border-primary/50 pl-5">
                <p className="font-serif text-xl leading-snug text-foreground/85 sm:text-2xl">
                  {`«${master.quote}»`}
                </p>
              </blockquote>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contacts"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "min-h-12 rounded-full px-7 text-sm"
                  )}
                >
                  Записаться к мастеру
                  <ArrowRight className="size-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="awards"
        className="scroll-mt-24 bg-background py-20 sm:py-24"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
              {awards.eyebrow}
            </p>
            <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
              {awards.title}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              {awards.description}
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {awards.items.map((item) => {
              const Icon = awardIcons[item.icon];
              return (
                <Card
                  key={item.title}
                  className="card-hover h-full rounded-2xl border border-border/70 bg-card/90 py-0 shadow-sm"
                >
                  <CardContent className="flex h-full flex-col gap-4 p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/12">
                        <Icon className="size-5 text-foreground" />
                      </span>
                      <span className="rounded-full border border-primary/30 bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground">
                        {item.year}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        {item.category}
                      </p>
                      <h3 className="font-serif text-2xl leading-snug text-foreground">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-6 rounded-3xl border border-primary/25 bg-secondary/50 p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <BadgeCheck className="size-5 text-primary" />
              <h3 className="font-serif text-2xl leading-snug text-foreground">
                Сертификаты и обучение
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Дипломы конкурсов и сертификаты обучения — нажмите на документ,
              чтобы рассмотреть его крупным планом.
            </p>
            <CertificatesGallery />
          </div>
        </div>
      </section>

      <section
        id="services"
        className="scroll-mt-24 bg-background py-20 sm:py-24"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
              Направления студии
            </p>
            <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
              Всё для вашей красоты
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              Косметология, перманентный макияж, пирсинг и прокол ушей —
              аккуратные процедуры с индивидуальным подходом и соблюдением
              медицинских норм.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {directions.map((direction) => {
              const Icon = directionIcons[direction.icon];
              return (
                <Card
                  key={direction.name}
                  className="card-hover h-full rounded-2xl border border-border/70 bg-card/90 py-0 shadow-sm"
                >
                  <CardContent className="flex h-full flex-col gap-4 p-6 sm:p-7">
                    <div className="flex items-center gap-3">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/12">
                        <Icon className="size-5 text-foreground" />
                      </span>
                      <h3 className="font-serif text-2xl leading-snug text-foreground">
                        {direction.name}
                      </h3>
                    </div>
                    <ul className="divide-y divide-border/60 text-sm leading-relaxed">
                      {direction.services.map((service) => (
                        <li
                          key={service.name}
                          className="flex items-baseline justify-between gap-4 py-2.5 first:pt-0 last:pb-0"
                        >
                          <span className="text-muted-foreground">
                            {service.name}
                          </span>
                          <span className="shrink-0 whitespace-nowrap font-medium text-foreground">
                            {service.price}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl border border-primary/30 bg-accent/50 p-6 shadow-sm sm:p-8">
            <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
                  Консультация и запись
                </p>
                <p className="max-w-xl font-serif text-2xl leading-snug text-foreground sm:text-3xl">
                  Свяжитесь со мной — подберу процедуру и удобное время
                </p>
                <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
                  Отвечу на вопросы о подготовке и противопоказаниях, помогу
                  выбрать направление.
                </p>
              </div>
              <a
                href={studio.phoneHref}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "min-h-14 shrink-0 rounded-full px-8 text-base"
                )}
              >
                <Phone className="mr-2.5 size-5" />
                {studio.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        id="certificates"
        className="scroll-mt-24 bg-secondary/40 py-20 sm:py-24"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] border border-primary/30 bg-accent/50 p-7 shadow-sm sm:p-10 lg:p-14">
            <div
              aria-hidden
              className="pattern-dots-warm absolute inset-0 opacity-40"
            />
            <div
              aria-hidden
              className="glow-primary pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full"
            />
            <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-14">
              <div className="space-y-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-background/70 px-4 py-1.5 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                  <Gift className="size-3.5 text-primary" />
                  {giftCertificates.eyebrow}
                </span>
                <div className="space-y-3">
                  <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
                    {giftCertificates.title}
                  </h2>
                  <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
                    {giftCertificates.description}
                  </p>
                </div>
                <p className="inline-flex items-center gap-2 rounded-full bg-background/70 px-4 py-2 text-sm font-medium text-foreground">
                  <Sparkles className="size-4 text-primary" />
                  {giftCertificates.availability}
                </p>
              </div>

              <div className="rounded-2xl border border-primary/25 bg-background/80 p-6 shadow-sm backdrop-blur-sm sm:p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15">
                  <Gift className="size-6 text-foreground" />
                </span>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {giftCertificates.points.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {giftCertificates.note}
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  <a
                    href={studio.phoneHref}
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "min-h-12 rounded-full px-7 text-sm"
                    )}
                  >
                    <Phone className="mr-2 size-4" />
                    Позвонить мастеру
                  </a>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    {socialLinks.map((link) => {
                      const Icon = socialIcons[link.label];
                      return (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            buttonVariants({ variant: "outline", size: "lg" }),
                            "min-h-12 flex-1 rounded-full px-5 text-sm"
                          )}
                        >
                          <Icon className="mr-2 size-4 text-primary" />
                          {link.label}
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="gallery"
        className="scroll-mt-24 bg-background py-20 sm:py-24"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
              Галерея работ
            </p>
            <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
              Красота в деталях
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              Реальные результаты процедур мастера по направлениям. Выберите
              направление и нажмите на фотографию, чтобы рассмотреть её крупным
              планом.
            </p>
          </div>

          <Gallery />
        </div>
      </section>

      <section
        id="reviews"
        className="scroll-mt-24 bg-secondary/40 py-20 sm:py-24"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
              Впечатления гостей
            </p>
            <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
              Что говорят о студии
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              Делюсь сообщениями клиентов из мессенджеров — о комфорте во время
              процедуры, заживлении и результате.
            </p>
          </div>

          <Reviews />
        </div>
      </section>

      <section
        id="contacts"
        className="scroll-mt-24 bg-background py-20 sm:py-24"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
              Контакты и часы работы
            </p>
            <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
              Буду рада видеть вас в студии «МЕлена»
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              Позвоните или напишите в Telegram и MAX — лично отвечу на вопросы,
              помогу выбрать процедуру и удобное время.
            </p>
          </div>

          <div className="mt-12 overflow-hidden rounded-[2rem] border border-primary/25 bg-foreground text-background shadow-2xl shadow-foreground/20">
            <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:p-14">
              <div className="flex flex-col gap-6">
                <div className="space-y-3">
                  <p className="text-xs uppercase tracking-[0.3em] text-primary">
                    Запись
                  </p>
                  <h3 className="font-serif text-3xl leading-tight sm:text-4xl">
                    Позвоните или напишите
                  </h3>
                  <p className="max-w-md text-sm leading-relaxed text-background/70 sm:text-base">
                    Мастер подскажет свободное время и поможет подобрать
                    подходящую процедуру. Telegram и MAX — на том же номере.
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-[0.2em] text-background/50">
                    Телефон
                  </p>
                  <a
                    href={studio.phoneHref}
                    className="inline-flex min-h-12 items-center font-serif text-3xl text-primary transition-colors hover:text-primary/80 sm:text-4xl"
                  >
                    {studio.phone}
                  </a>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href={studio.phoneHref}
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "min-h-12 rounded-full px-7"
                    )}
                  >
                    <Phone className="mr-2 size-4" />
                    Позвонить
                  </a>
                  {socialLinks.map((link) => {
                    const Icon = socialIcons[link.label];
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          buttonVariants({ variant: "outline", size: "lg" }),
                          "min-h-12 rounded-full border-background/25 bg-transparent px-7 text-background hover:bg-background/10 hover:text-background"
                        )}
                      >
                        <Icon className="mr-2 size-4 text-primary" />
                        {link.label}
                      </a>
                    );
                  })}
                 <ShareButton />
                </div>

                <div className="flex flex-1 flex-col gap-4 rounded-2xl border border-background/15 bg-background/5 p-5 sm:flex-row sm:items-center">
                  <a
                    href={socialLinks[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Открыть чат с мастером в Telegram по QR-коду"
                    className="mx-auto w-40 shrink-0 overflow-hidden rounded-xl bg-white p-2 transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-primary/40 sm:mx-0"
                  >
                    <Image
                      src="assets/messenger-qr.png"
                      alt="QR-код для быстрого перехода в мессенджер Telegram"
                      width={765}
                      height={765}
                      className="h-auto w-full"
                    />
                  </a>
                  <div className="space-y-1 text-center sm:text-left">
                    <div className="flex items-center justify-center gap-2 text-background/60 sm:justify-start">
                      <QrCode className="size-4 text-primary" />
                      <span className="text-xs uppercase tracking-[0.2em]">
                        QR-код
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-background/85">
                      Наведите камеру телефона — откроется чат с мастером в
                      Telegram.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="overflow-hidden rounded-2xl border border-background/15 bg-background/5">
                  <div
                    role="img"
                    aria-label={`Схема расположения студии: ${locations
                      .map((location) => location.address)
                      .join("; ")}`}
                    className="relative h-52 overflow-hidden sm:h-56"
                  >
                    <div
                      aria-hidden
                      className="pattern-dots-warm absolute inset-0 opacity-70"
                    />
                    <div
                      aria-hidden
                      className="absolute left-0 right-0 top-1/3 h-4 bg-background/10"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-y-0 left-[38%] w-4 bg-background/10"
                    />
                    <div
                      aria-hidden
                      className="absolute -left-10 bottom-10 right-1/2 h-3 rotate-12 bg-background/10"
                    />
                    <div
                      aria-hidden
                      className="absolute -right-10 top-12 left-1/2 h-3 -rotate-6 bg-background/10"
                    />
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                      <span className="relative mx-auto flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-foreground/30">
                        <span
                          aria-hidden
                          className="pulse-dot absolute inset-0 rounded-full border-2 border-primary/50"
                        />
                        <MapPin className="size-5" />
                      </span>
                      <span className="mt-2 inline-block rounded-full bg-foreground/80 px-3 py-1 text-[11px] font-medium tracking-wide text-background backdrop-blur">
                        Омск · Калачинск
                      </span>
                    </div>
                  </div>
                  <div className="space-y-3 border-t border-background/15 p-5">
                    {locations.map((location) => (
                      <div
                        key={location.city}
                        className="flex items-start gap-3"
                      >
                        <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                        <div className="space-y-1">
                          <p className="text-xs uppercase tracking-[0.2em] text-background/50">
                            Адрес · {location.city}
                          </p>
                          <a
                            href={location.mapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm leading-relaxed text-background/85 underline-offset-4 transition-colors hover:text-primary hover:underline"
                          >
                            {location.address}
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-1 flex-col rounded-2xl border border-background/15 bg-background/5 p-5">
                  <div className="flex items-center gap-3 text-background/60">
                    <Clock className="size-4 text-primary" />
                    <span className="text-xs uppercase tracking-[0.2em]">
                      График работы
                    </span>
                  </div>
                  <ul className="mt-3 space-y-2 text-sm text-background/85">
                    {workingHours.map((entry) => (
                      <li
                        key={entry.days}
                        className="flex items-baseline justify-between gap-4"
                      >
                        <span className="text-background/70">{entry.days}</span>
                        <span className="whitespace-nowrap font-medium">
                          {entry.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs leading-relaxed text-background/60">
                    Приём в Омске и Калачинске ведётся по предварительной
                    записи.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
