import fs from "node:fs";
import path from "node:path";

const siteUrl = "https://" + "melenasalon.github.io";
const dataPath = path.join(process.cwd(), "lib", "data.ts");
const dataContent = fs.readFileSync(dataPath, "utf8");

const dirMatch = dataContent.match(
  /export const directions = (\[[\s\S]*?\]) as const;/
);
if (!dirMatch) {
  throw new Error("Не найден массив directions в lib/data.ts");
}

const directions = new Function(`return ${dirMatch[1]}`)();

const escapeXml = (str) =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const now = new Date().toISOString().slice(0, 16).replace("T", " ");

const categoriesXml = directions
  .map(
    (cat, idx) =>
      `      <category id="${idx + 1}">${escapeXml(cat.name)}</category>`
  )
  .join("\n");

let offerId = 1;
const offersXml = directions
  .flatMap((cat, catIdx) =>
    cat.services.map((item) => {
      const numericPrice = item.price.replace(/\D/g, "") || "1000";
      const desc = `${item.name} (${item.price}) в студии красоты МЕлена в Омске и Калачинске. Мастер Елена Миненкова, стаж более 10 лет.`;

      return `      <offer id="srv-${offerId++}" available="true">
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
    <name>Студия красоты МЕлена</name>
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
</yml_catalog>
`;

const outPath = path.join(process.cwd(), "public", "services.xml");
fs.writeFileSync(outPath, yml, "utf8");
console.log("Generated public/services.yml successfully");
