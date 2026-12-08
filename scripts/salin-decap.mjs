// Salin fail Decap CMS daripada node_modules ke public/admin/ sebelum build.
// Dengan cara ini panel admin tidak memuatkan skrip daripada CDN pihak ketiga.
import fs from "node:fs";
import path from "node:path";

const SUMBER = path.resolve("node_modules/decap-cms/dist");
const DESTINASI = path.resolve("public/admin");

let bil = 0;
for (const f of fs.readdirSync(SUMBER)) {
  // .wasm diperlukan untuk pemprosesan gambar (tukar ke WebP) dalam pelayar
  if (f === "decap-cms.js" || /^\d+\.decap-cms\.js$/.test(f) || f.endsWith(".wasm")) {
    fs.copyFileSync(path.join(SUMBER, f), path.join(DESTINASI, f));
    bil++;
  }
}
console.log(`salin-decap: ${bil} fail Decap CMS disalin ke public/admin/`);
