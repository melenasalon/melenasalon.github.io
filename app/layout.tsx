import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { Snowfall } from "@/components/snowfall";
import "./globals.css";
import { Cormorant_Garamond, Geist } from "next/font/google";
import { Clock, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { BridgeProvider } from "@/components/bridge-provider";
import { ScrollToTop } from "@/components/scroll-to-top";
import { Toaster } from "@/components/ui/sonner";
import {
  locations,
  navItems,
  socialLinks,
  studio,
  workingHours,
} from "@/lib/data";

const socialIcons = {
  Telegram: Send,
  MAX: MessageCircle,
} as const;

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif-display",
});

const appName = "МЕлена";
const siteTitle = "Студия косметологии и перманентного макияжа в Омске и Калачинске";
const ogDescription =
  "Камерная студия Елены Миненковой: увеличение губ, ботулинотерапия, пудровые брови, акварельные губы, межресничка и пирсинг. Стаж более 10 лет.";

export const metadata: Metadata = {
  metadataBase: new URL("https://melenasalon.github.io"),
  title: `${appName} — ${siteTitle}`,
  description: studio.description,
  icons: {
    icon: "/favicon.svg",
  },
  verification: {
    yandex: "775adc67b7bf55c0",
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "https://melenasalon.github.io",
    siteName: studio.name,
    title: siteTitle,
    description: ogDescription,
    images: [
      {
        url: "https://melenasalon.github.io/assets/og-elena.jpg",
        width: 1200,
        height: 630,
        alt: "Елена Миненкова — мастер студии красоты МЕлена",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: ogDescription,
    images: ["https://melenasalon.github.io/assets/og-elena.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={cn("font-sans", geist.variable, cormorant.variable)}
    >
      <body className="antialiased min-h-screen bg-background flex flex-col">
        <Snowfall />
        <Script id="yandex-metrika" strategy="afterInteractive">
          {`
            (function(m,e,t,r,i,k,a){
                m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
                m[i].l=1*new Date();
                for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
                k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
            })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=114846681', 'ym');

            ym(114846681, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
          `}
        </Script>
        <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
        __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BeautySalon",
        "@id": "github.io",
        name: "Студия красоты МЕлена",
        url: "github.io",
        image: "github.io",
        logo: "github.io",
        description:
        "Камерная студия косметологии, перманентного макияжа, пирсинга и прокола ушей в Омске и Калачинске. Мастер Елена Миненкова, стаж более 10 лет.",
        telephone: "+7-950-217-79-71",
        priceRange: "₽₽",
        founder: {
        "@type": "Person",
        name: "Елена Миненкова",
        jobTitle:
        "Косметолог-инъекционист, мастер перманентного макияжа",
        },
        address: [
        {
        "@type": "PostalAddress",
        addressCountry: "RU",
        addressRegion: "Омская область",
        addressLocality: "Омск",
        streetAddress:
        "улица Молодова, 12/1, второй этаж, кабинет 23",
        },
        {
        "@type": "PostalAddress",
        addressCountry: "RU",
        addressRegion: "Омская область",
        addressLocality: "Калачинск",
        streetAddress: "улица Калачинская, 33, цокольный этаж",
        },
        ],
        areaServed: ["Омск", "Калачинск"],
        openingHoursSpecification: [
        {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        ],
        opens: "10:00",
        closes: "19:00",
        },
        {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "10:00",
        closes: "15:00",
        },
        ],
        knowsAbout: [
        "Косметология",
        "Увеличение губ",
        "Ботулинотерапия",
        "Биоревитализация",
        "Мезотерапия",
        "Перманентный макияж",
        "Пудровые брови",
        "Акварельные губы",
        "Межресничка",
        "Пирсинг",
        "Прокол ушей",
        ],
        }),
        }}
        />        
        <BridgeProvider />
        <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/85 backdrop-blur-md">
          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2.5 sm:px-6 lg:px-8">
            <Link
              href="/#about"
              className="flex min-h-12 items-center gap-3"
              aria-label={`${appName} — на главную`}
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 bg-primary/10 font-serif text-base leading-none text-foreground">
                МE
              </span>
              <span className="leading-tight">
                <span className="block text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  {studio.tagline}
                </span>
                <span className="block font-serif text-xl tracking-[0.16em] text-foreground">
                  {appName}
                </span>
              </span>
            </Link>
            <nav aria-label="Навигация по разделам" className="w-full lg:w-auto">
              <ul className="flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {navItems.map((item) => (
                  <li key={item.href} className="shrink-0">
                    <a
                      href={item.href}
                      className="inline-flex min-h-10 items-center whitespace-nowrap rounded-full px-2.5 text-xs text-foreground/75 transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40 sm:min-h-11 sm:px-3 sm:text-sm"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-border/70 bg-secondary/40">
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
            <div className="space-y-4">
              <p className="font-serif text-2xl leading-snug text-foreground">
                {studio.name}
              </p>
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                {studio.footerDescription}
              </p>
              <div className="flex flex-wrap gap-2">
                {socialLinks.map((link) => {
                  const Icon = socialIcons[link.label];
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-background/60 px-3.5 text-xs text-foreground/75 transition-colors hover:border-primary/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
                    >
                      <Icon className="size-3.5 text-primary" />
                      {link.label}
                    </a>
                  );
                })}
              </div>
            </div>
            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
                Разделы
              </p>
              <ul className="space-y-1">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="inline-flex min-h-9 items-center text-sm text-foreground/75 transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
                Контакты
              </p>
              <ul className="space-y-2 text-sm text-foreground/75">
                {locations.map((location) => (
                  <li key={location.city} className="flex items-start gap-2">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                    <a
                      href={location.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center hover:text-foreground hover:underline hover:underline-offset-4"
                    >
                      {location.address}
                    </a>
                  </li>
                ))}
                <li className="flex items-start gap-2">
                  <Phone className="mt-0.5 size-4 shrink-0 text-primary" />
                  <a
                    href={studio.phoneHref}
                    className="inline-flex min-h-6 items-center hover:text-foreground"
                  >
                    {studio.phone}
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <Clock className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>
                    {workingHours[0].days}: {workingHours[0].time}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Clock className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>
                    {workingHours[1].days}: {workingHours[1].time}
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/60">
            <div className="mx-auto w-full max-w-6xl px-4 py-5 text-center text-xs text-muted-foreground sm:px-6 lg:px-8">
              © {new Date().getFullYear()} {appName}. Все права защищены.
            </div>
          </div>
        </footer>
        <Toaster richColors position="top-right" />
        <ScrollToTop />
      </body>
    </html>
  );
}
