# Web SKSK

Website rasmi sekolah untuk menyampaikan maklumat terkini kepada ibu bapa dan komuniti.

- **Rangka kerja:** Next.js (laman statik, `output: "export"`)
- **Hosting:** Cloudflare Pages
- **Panel admin:** Decap CMS di `/admin` (log masuk dengan akaun GitHub)

Rujuk `CLAUDE.md` untuk keputusan reka bentuk, kekangan dan keperluan keselamatan.

## Peraturan ringkas

1. Semua perubahan melalui Pull Request. Tiada perubahan terus ke `main`.
2. Jangan commit fail rahsia (`.env`, token, OAuth secret).
3. Tiada maklumat peribadi murid, guru atau ibu bapa dalam repositori ini.
4. Gambar murid hanya dengan kebenaran ibu bapa atau penjaga (PDPA 2010).

## Cara menjalankan di komputer

```bash
npm install
npm run dev      # pratonton di http://localhost:3000
npm run build    # hasil statik dalam folder out/
```

## Menulis siaran

Tambah fail Markdown dalam `content/posts/` dengan nama `YYYY-MM-DD-tajuk.md`:

```markdown
---
title: "Tajuk siaran"
date: 2027-01-05T08:00:00+08:00
tags: [sukan, pengumuman]
author: "Unit Sukan"
image: "https://photos.app.goo.gl/..."   # pilihan: pautan album
---
Isi siaran dalam Markdown.
```

Halaman `/tag/<nama-tag>/` dijana secara automatik semasa build.

## Tetapan Cloudflare (Workers dengan static assets)

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Non-production branch deploy command: `npx wrangler versions upload`
- Tetapan laman dalam `wrangler.jsonc` (folder `out/`, halaman 404, header daripada `public/_headers`)
- Versi Node: 22 (fail `.node-version`)
