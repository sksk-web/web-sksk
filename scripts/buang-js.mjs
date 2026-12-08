// Selepas `next build`, buang semua tag <script> daripada fail HTML dalam out/.
//
// Kenapa: laman ini hanya memaparkan kandungan statik dan tidak memerlukan
// JavaScript di pelayar. Next.js menyisipkan skrip inline yang akan disekat oleh
// CSP `script-src 'self'`. Dengan membuang semuanya, CSP kekal ketat, laman
// lebih laju, dan tiada ralat di konsol. Pautan tetap berfungsi seperti pautan biasa.
//
// Folder out/admin/ (Decap CMS) TIDAK disentuh.
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve("out");
const DIKECUALIKAN = [path.join(OUT, "admin")];

function* failHtml(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (DIKECUALIKAN.some((x) => p === x || p.startsWith(x + path.sep))) continue;
    if (e.isDirectory()) yield* failHtml(p);
    else if (e.name.endsWith(".html")) yield p;
  }
}

let bilFail = 0;
let bilSkrip = 0;
for (const fail of failHtml(OUT)) {
  const asal = fs.readFileSync(fail, "utf8");
  const baharu = asal
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, () => { bilSkrip++; return ""; })
    .replace(/<link\b[^>]*\bas="script"[^>]*\/?>/gi, "");
  if (baharu !== asal) {
    fs.writeFileSync(fail, baharu);
    bilFail++;
  }
}

// Fail .txt (data RSC) tidak diperlukan tanpa JavaScript
for (const f of fs.readdirSync(OUT, { recursive: true })) {
  const nama = path.basename(String(f));
  // Hanya fail data RSC Next.js (index.txt, __next.*.txt); fail lain seperti robots.txt dikekalkan
  if ((nama === "index.txt" || nama.startsWith("__next")) && nama.endsWith(".txt") && !String(f).startsWith("admin")) {
    fs.rmSync(path.join(OUT, String(f)));
  }
}

console.log(`buang-js: ${bilSkrip} tag <script> dibuang daripada ${bilFail} fail HTML.`);
