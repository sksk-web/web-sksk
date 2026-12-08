import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import sanitizeHtml from "sanitize-html";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

// "Hari Sukan" -> "hari-sukan"
export function slugify(teks) {
  return String(teks)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Ambil ID video YouTube (11 aksara) daripada pautan biasa, youtu.be, shorts atau embed.
// Pautan lain diabaikan supaya hanya YouTube dimuatkan dalam bingkai.
export function idYoutube(pautan) {
  if (!pautan) return "";
  let u;
  try { u = new URL(String(pautan).trim()); } catch { return ""; }
  const hos = u.hostname.replace(/^(www\.|m\.)/, "");
  let id = "";
  if (hos === "youtu.be") id = u.pathname.slice(1);
  else if (hos === "youtube.com" || hos === "youtube-nocookie.com") {
    id = u.searchParams.get("v") || u.pathname.replace(/^\/(embed|shorts|live)\//, "");
  }
  return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : "";
}

// Tapis HTML daripada Markdown supaya tiada skrip atau iframe disuntik melalui siaran.
export function keHtmlSelamat(markdown) {
  const html = marked.parse(markdown, { async: false });
  return sanitizeHtml(html, {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(["img", "h1", "h2"]),
    allowedAttributes: {
      a: ["href", "title"],
      img: ["src", "alt", "title", "width", "height", "loading"],
    },
    allowedSchemes: ["https", "mailto"],
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer" }),
      img: sanitizeHtml.simpleTransform("img", { loading: "lazy" }),
    },
  });
}

function bacaSiaran(namaFail) {
  const slug = namaFail.replace(/\.md$/, "");
  const mentah = fs.readFileSync(path.join(POSTS_DIR, namaFail), "utf8");
  const { data, content } = matter(mentah);

  if (!data.title || !data.date) {
    throw new Error(`Siaran ${namaFail} mesti ada 'title' dan 'date'.`);
  }

  const tags = Array.isArray(data.tags) ? data.tags.map(String) : [];
  // Maksimum 5 gambar, dan hanya daripada folder muat naik laman ini sendiri
  const gallery = (Array.isArray(data.gallery) ? data.gallery : [])
    .filter((g) => g && typeof g.src === "string" && g.src.startsWith("/images/uploads/"))
    .slice(0, 5)
    .map((g) => ({ src: g.src, alt: g.alt ? String(g.alt) : "" }));
  return {
    slug,
    title: String(data.title),
    date: new Date(data.date).toISOString(),
    tags,
    author: data.author ? String(data.author) : "",
    image: data.image ? String(data.image) : "",
    gallery,
    video: idYoutube(data.video),
    html: keHtmlSelamat(content),
    ringkasan: content
      .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1") // [teks](pautan) -> teks
      .replace(/^\s*[-*+]\s+/gm, "")
      .replace(/[#*_>`\[\]()!]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 180),
  };
}

export function semuaSiaran() {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md"))
    .map(bacaSiaran)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function siaranMengikutSlug(slug) {
  return semuaSiaran().find((s) => s.slug === slug) ?? null;
}

// Senarai tag unik: [{ nama, slug, bilangan }]
export function semuaTag() {
  const peta = new Map();
  for (const s of semuaSiaran()) {
    for (const t of s.tags) {
      const slug = slugify(t);
      const sedia = peta.get(slug) ?? { nama: t, slug, bilangan: 0 };
      sedia.bilangan += 1;
      peta.set(slug, sedia);
    }
  }
  return [...peta.values()].sort((a, b) => a.nama.localeCompare(b.nama, "ms"));
}

export function siaranMengikutTag(tagSlug) {
  return semuaSiaran().filter((s) => s.tags.some((t) => slugify(t) === tagSlug));
}

export function formatTarikh(iso) {
  return new Intl.DateTimeFormat("ms-MY", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kuala_Lumpur",
  }).format(new Date(iso));
}
