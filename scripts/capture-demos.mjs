// Real captures of each demo's opening screen for the homepage work section
// (components/sections/WorkZoom.tsx). Run after changing a demo's hero:
//   npm run build && npx next start -p 3210
//   node scripts/capture-demos.mjs http://localhost:3210
import { mkdirSync, unlinkSync } from "node:fs";
import { chromium } from "playwright";
import sharp from "sharp";

const base = process.argv[2] ?? "http://localhost:3210";
const only = process.argv[3]; // e.g. autobody,barber
const view = process.argv[4]; // e.g. wide-768
const slugs = ["renovation", "landscaping", "powerwash", "florist", "lawncare", "bakery", "barber", "autobody", "magician"]
  .filter((s) => !only || only.split(",").includes(s));
// Four desktop shapes, so WorkZoom can pick one that loses no buttons to
// cropping. Heights match SHAPES there. Later scroll stops fill the grid.
const views = [
  { name: "wide", width: 1536, height: 848, scale: 1.7, scrolls: [0, 1.6, 3.4] },
  { name: "wide-990", width: 1536, height: 990, scale: 1.7, scrolls: [0] },
  { name: "wide-768", width: 1536, height: 768, scale: 1.7, scrolls: [0] },
  { name: "wide-690", width: 1536, height: 690, scale: 1.7, scrolls: [0] },
  { name: "tall", width: 390, height: 760, scale: 2, scrolls: [0] },
];
// Inner sections worth showing in the grid (EXTRA in WorkZoom.tsx).
const GRID = new Set(["barber-1", "florist-1", "autobody-2", "renovation-1", "magician-1", "powerwash-1", "bakery-2", "florist-2", "landscaping-2"]);
const out = "public/work";
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const jobs = slugs.flatMap((slug) => views.filter((v) => !view || v.name === view).map((v) => ({ slug, v })));
const run = async ({ slug, v }) => {
  const page = await browser.newPage({
    viewport: { width: v.width, height: v.height },
    deviceScaleFactor: v.scale,
  });
  await page.goto(`${base}/demos/demo-${slug}`, { waitUntil: "load" });
  // Our own chrome isn't part of the demo.
  await page.addStyleTag({ content: ".chat-launch,.sticky.top-3.z-50{visibility:hidden!important}" });
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await page.waitForTimeout(3500);
  for (const [i, s] of v.scrolls.entries()) {
    if (s) {
      for (let y = 0; y <= s; y += 0.2) {
        await page.evaluate((k) => window.scrollTo({ top: k * innerHeight, behavior: "instant" }), y);
        await page.waitForTimeout(80);
      }
      await page.waitForTimeout(1400);
    }
    if (i && !GRID.has(`${slug}-${i}`)) continue;
    const file = `${out}/${slug}-${v.name}${i ? `-${i}` : ""}`;
    await page.screenshot({ path: `${file}.png` });
    const img = sharp(`${file}.png`);
    await (i ? img.resize(1200) : img).webp({ quality: i ? 74 : 82 }).toFile(`${file}.webp`);
    unlinkSync(`${file}.png`);
  }
  await page.close();
};
for (let i = 0; i < jobs.length; i += 4) await Promise.all(jobs.slice(i, i + 4).map(run));
await browser.close();
