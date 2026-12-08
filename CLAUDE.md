# Projek: Website Sekolah (Blog Maklumat Terkini)

Dokumen ringkasan perancangan. Baca ini sebelum membuat sebarang perubahan.

## Matlamat

- Website sekolah yang hanya menyampaikan maklumat terkini kepada ibu bapa dan komuniti.
- Beberapa halaman, termasuk blog.
- Setiap siaran blog boleh ditag. Siaran dipaparkan secara automatik pada halaman tag masing-masing, contohnya `/tag/sukan`.
- Beberapa admin boleh menulis dan menerbitkan siaran melalui panel web.
- Website ini bukan sistem pengurusan dokumen. Dokumen dipautkan dari Google Drive.

## Keputusan utama

| Perkara | Keputusan |
|---|---|
| Jenis website | Laman statik (tiada pangkalan data, tiada pelayan aplikasi) |
| Rangka kerja | Next.js dengan `output: "export"` |
| Hosting | Cloudflare Workers dengan static assets, Worker `sksk` (akaun percuma) |
| Panel admin | Decap CMS di `/admin`, menulis ke GitHub |
| Log masuk admin | Akaun GitHub, dengan akses Write sahaja |
| Aliran penerbitan | `editorial_workflow`: setiap siaran jadi Pull Request sebelum terbit |
| Dokumen | Pautan Google Drive, kebenaran "Anyone with the link: Viewer" |
| Gambar | Maksimum 3 gambar setiap siaran (`gallery`), ditukar ke WebP 1200 px (kualiti 75) tanpa metadata oleh Decap. Selebihnya melalui pautan album Google Photos |
| Storan gambar alternatif | Cloudflare R2, hanya jika gambar bertambah banyak |
| Auth proxy | `worker/index.js` dalam Worker `sksk` yang sama (laluan `/api/auth`, `/api/callback`) |
| Cara tag dipaparkan | Dijana semasa build daripada field `tags` dalam setiap siaran |

## Struktur halaman (cadangan)

```
/                  laman utama
/about, /contact   halaman statik
/blog              senarai siaran
/blog/[slug]       paparan satu siaran
/tag/[slug]        siaran mengikut tag
/[unit]            pengurusan, kurikulum, hem, kokurikulum, pibg (lib/unit.js)
/[unit]/[sub]      subhalaman unit (content/halaman/<unit>-<slug>.md)
/admin             panel Decap CMS
```

## Struktur fail (cadangan)

```
content/posts/YYYY-MM-DD-slug.md   siaran dalam format Markdown
public/admin/index.html            muat panel Decap
public/admin/config.yml            konfigurasi koleksi blog
public/images/uploads/             gambar kecil sahaja (jika ada)
_headers                           header keselamatan Cloudflare Pages
next.config.js                     output: "export", images: { unoptimized: true }
```

## Skema siaran (frontmatter)

```yaml
title: string        # tajuk
date: datetime       # tarikh terbit
tags: [string]       # contoh: sukan, akademik, pengumuman
author: string       # nama penulis
image: string        # pilihan, pautan album Google Photos
video: string        # pilihan, pautan YouTube (dimainkan dari youtube-nocookie.com)
gallery:             # pilihan, maksimum 3
  - src: string      #   /images/uploads/....webp
    alt: string      #   keterangan, tanpa nama murid
```

Badan siaran ditulis dalam Markdown.

## Kekangan

1. **Tiada maklumat peribadi** seperti nombor kad pengenalan, alamat rumah, nombor telefon, atau data kesihatan dalam projek, repositori, data ujian atau web. Gunakan data olok-olok untuk semua ujian.
2. **Gambar murid** hanya boleh dikongsi dengan kebenaran ibu bapa atau penjaga (PDPA 2010). Elakkan nama, kelas, atau lokasi tepat bersama wajah murid.
3. **Tiada pangkalan data dan tiada log masuk sendiri.** Keselamatan bergantung pada GitHub dan Cloudflare.
4. **Jangan commit fail rahsia.** `.env`, token, dan OAuth secret mesti ada dalam `.gitignore` dan disimpan sebagai secret Cloudflare.
5. **Gambar besar tidak dibenarkan dalam repositori.** Kecilkan kepada lebar maksimum 1200 px dan format WebP sebelum muat naik.
6. **Setiap siaran disemak** melalui Pull Request, dan tiada perubahan terus ke `main`.
7. **Bahasa kandungan:** Bahasa Melayu yang betul (bukan bahasa Indonesia).

## Keperluan keselamatan

- 2FA wajib pada semua akaun GitHub dan Cloudflare.
- Admin diberi akses **Write**, bukan **Admin**.
- Branch protection pada `main`: wajib Pull Request.
- Aktifkan Dependabot alerts dan secret scanning.
- Header keselamatan dalam `_headers`: CSP `script-src 'self'`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, dan HSTS.
- Semak collaborator GitHub secara berkala dan buang akaun yang tidak aktif.
- Pertimbangkan Cloudflare Access untuk melindungi `/admin`.
- Tiada skrip pihak ketiga tanpa semakan.

## Langkah seterusnya

1. Sediakan projek Next.js statik dengan halaman blog dan halaman tag.
2. Sediakan `public/admin/index.html` dan `config.yml` untuk Decap CMS.
3. Sediakan Cloudflare Worker untuk OAuth GitHub.
4. Sambungkan repositori GitHub ke Cloudflare Pages.
5. Tambah `_headers` dan semak CSP.
6. Uji dengan data olok-olok: log masuk admin, cipta draf, semak PR, terbitkan, dan semak halaman tag.
7. Uji keselamatan: cuba akses `/admin` tanpa log masuk dan cuba edit tanpa kebenaran Write.

## Perkara yang belum diputuskan

- Nama domain sekolah dan siapa pemilik akaun Cloudflare serta GitHub.
- Siapa admin awal dan peranan masing-masing.
- Sama ada gambar akan kekal pada album Google Photos sahaja, atau perlu Cloudflare R2.
- Sama ada `/admin` perlu dilindungi dengan Cloudflare Access.

## Arahan untuk Claude

- Jawab dalam Bahasa Melayu yang betul. Elakkan perkataan bahasa Indonesia seperti "bisa", "gimana", dan "kamu".
- Nyatakan langkah penyelesaian masalah dengan spesifik, termasuk arahan dan contoh kod.
- Sebelum menambah fungsi yang melibatkan data pengguna, tanya dahulu.
- Sentiasa cadangkan langkah keselamatan yang relevan.
