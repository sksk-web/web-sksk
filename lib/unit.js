import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { idYoutube, keHtmlSelamat, slugify } from "./posts";
import { siaranMengikutTag } from "./tag";

// Senarai unit tetap. Susunan di sini = susunan dalam menu.
// "tag" = tag siaran yang dipaparkan sebagai berita unit itu.
export const UNIT = [
  { slug: "pengurusan", nama: "Pengurusan", tag: "pengurusan" },
  { slug: "kurikulum", nama: "Kurikulum", tag: "kurikulum" },
  { slug: "hem", nama: "HEM", tag: "hem" },
  { slug: "kokurikulum", nama: "Kokurikulum", tag: "kokurikulum" },
  { slug: "pibg", nama: "PIBG", tag: "pibg" },
];

const UNIT_DIR = path.join(process.cwd(), "content", "unit");
const HALAMAN_DIR = path.join(process.cwd(), "content", "halaman");

function bacaMd(fail) {
  const { data, content } = matter(fs.readFileSync(fail, "utf8"));
  return { data, html: keHtmlSelamat(content) };
}

// Maklumat satu unit: nama, pengenalan (daripada content/unit/<slug>.md), subhalaman, berita
export function maklumatUnit(slug) {
  const asas = UNIT.find((u) => u.slug === slug);
  if (!asas) return null;
  const fail = path.join(UNIT_DIR, `${slug}.md`);
  const { data, html } = fs.existsSync(fail) ? bacaMd(fail) : { data: {}, html: "" };
  return {
    ...asas,
    tajuk: data.title ? String(data.title) : asas.nama,
    ringkasan: data.ringkasan ? String(data.ringkasan) : "",
    html,
  };
}

// Semua subhalaman (content/halaman/*.md). URL: /<unit>/<slug>/
export function semuaSubhalaman() {
  if (!fs.existsSync(HALAMAN_DIR)) return [];
  return fs
    .readdirSync(HALAMAN_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { data, html } = bacaMd(path.join(HALAMAN_DIR, f));
      if (!data.title || !data.unit) throw new Error(`Subhalaman ${f} mesti ada 'title' dan 'unit'.`);
      return {
        // Nama fail "<unit>-<slug>.md" -> URL /<unit>/<slug>/
        slug: slugify(f.replace(/\.md$/, "").replace(new RegExp(`^${String(data.unit)}-`), "")),
        unit: String(data.unit),
        title: String(data.title),
        ringkasan: data.ringkasan ? String(data.ringkasan) : "",
        susunan: Number(data.susunan ?? 100),
        video: idYoutube(data.video),
        html,
      };
    })
    .filter((h) => UNIT.some((u) => u.slug === h.unit))
    .sort((a, b) => a.susunan - b.susunan || a.title.localeCompare(b.title, "ms"));
}

export function subhalamanUnit(unit) {
  return semuaSubhalaman().filter((h) => h.unit === unit);
}

export function beritaUnit(unit, had = 6) {
  const u = UNIT.find((x) => x.slug === unit);
  // Berita unit = siaran bertag unit itu ATAU mana-mana tag dalam bahagiannya (contohnya panitia)
  return u ? siaranMengikutTag(u.tag, u.slug).slice(0, had) : [];
}
