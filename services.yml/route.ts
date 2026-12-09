import { directions, studio } from "@/lib/data";

export const dynamic = "force-static";

function escapeXml(str: string) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const siteUrl = "https://" + "melenasalon.github.io";
  const now = new Date().toISOString().slice(0, 16).replace("T", " ");

  const categoriesXml = directions
    .map(
      (cat, idx) =>
        `      <category id="${idx + 1}">${escapeXml(cat.name)}</category>`
    )
    .join("\n");

  let offerIndex = 1;
  const offersXml = directions
    .flatMap((cat, catIdx) =>
      cat.services.map((item) => {
        const numericPrice = item.price.replace(/\D/g, "") || "1000";
        const offerId = `srv-${offerIndex++}`;
        const desc = `${item.name} (${item.price}) в студии красоты МЕлена в Омске и Калачинске. Мастер Елена Миненкова, стаж более 10 лет.`;

        return `      <offer id="${offerId}" available="true">
        <name>${escapeXml(item.name)}</name>
        <url>${siteUrl}/#services</url>
        <price>${numericPrice}</price>
        <currencyId>RUR</currencyId>
        <categoryId>${catIdx + 1}</categoryId>
        <picture>${siteUrl}/assets/og-elena.jpg</picture>
        <description>${escapeXml(desc)}</description>
      </offer>`;
      })
    )
    .join("\n");

  const yml = `<?xml version="1.0" encoding="UTF-8"?>
<yml_catalog date="${now}">
  <shop>
    <name>${escapeXml(studio.name)}</name>
    <company>Студия красоты МЕлена — Елена Миненкова</company>
    <url>${siteUrl}</url>
    <currencies>
      <currency id="RUR" rate="1"/>
    </currencies>
    <categories>
${categoriesXml}
    </categories>
    <offers>
${offersXml}
    </offers>
  </shop>
</yml_catalog>`;

  return new Response(yml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
