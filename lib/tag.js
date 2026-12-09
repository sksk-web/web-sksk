import fs from "node:fs";
import path from "node:path";
import { semuaSiaran, slugify } from "./posts";

// Senarai tag rasmi disunting oleh admin dalam panel: Senarai tag (content/tetapan/tag.json).
// Setiap tag ada "bahagian": umum, pengurusan, kurikulum, hem, kokurikulum atau pibg.
const FAIL_TAG = path.join(process.cwd(), "content", "tetapan", "tag.json");

const sudahAmaran = new Set();

export function senaraiTagRasmi() {
  if (!fs.existsSync(FAIL_TAG)) return [];
  const data = JSON.parse(fs.readFileSync(FAIL_TAG, "utf8"));
  const dilihat = new Set();
  const hasil = [];
  for (const t of Array.isArray(data.tag) ? data.tag : []) {
    const nama = String(t?.nama ?? "").trim();
    const slug = slugify(nama);
    if (!slug || dilihat.has(slug)) continue; // abaikan tag kosong atau berulang
    dilihat.add(slug);
    hasil.push({ nama, slug, bahagian: String(t?.bahagian || "umum") });
  }
  return hasil;
}

// Semua tag yang perlu ada halaman: tag rasmi (walaupun belum ada siaran) + tag lama dalam siaran.
// [{ nama, slug, bahagian, bilangan }]
export function semuaTag() {
  const peta = new Map(senaraiTagRasmi().map((t) => [t.slug, { ...t, bilangan: 0 }]));
  for (const s of semuaSiaran()) {
    for (const t of s.tags) {
      const slug = slugify(t);
      if (!slug) continue;
      if (!peta.has(slug)) {
        if (!sudahAmaran.has(slug)) {
          sudahAmaran.add(slug);
          console.warn(`Amaran: tag "${t}" (siaran ${s.slug}) tiada dalam Senarai tag. Tambah dalam panel admin.`);
        }
        peta.set(slug, { nama: t, slug, bahagian: "umum", bilangan: 0 });
      }
      peta.get(slug).bilangan += 1;
    }
  }
  return [...peta.values()].sort((a, b) => a.nama.localeCompare(b.nama, "ms"));
}

export function cariTag(slug) {
  return semuaTag().find((t) => t.slug === slug) ?? null;
}

// Nama paparan bagi tag yang ditulis dalam siaran, contohnya "hem" -> "HEM"
export function namaTag(t) {
  return cariTag(slugify(t))?.nama ?? t;
}

// Slug semua tag bagi satu bahagian (unit)
export function tagBahagian(bahagian) {
  return semuaTag().filter((t) => t.bahagian === bahagian);
}

// Siaran bagi satu tag. Tag utama unit (contohnya "kurikulum") turut mengumpul
// siaran daripada semua tag dalam bahagian itu (contohnya "Panitia Matematik").
export function siaranMengikutTag(tagSlug, unitSlug = null) {
  const sasaran = new Set([tagSlug]);
  if (unitSlug) for (const t of tagBahagian(unitSlug)) sasaran.add(t.slug);
  return semuaSiaran().filter((s) => s.tags.some((t) => sasaran.has(slugify(t))));
}
