import Link from "next/link";
import { semuaTag } from "@/lib/tag";
import { UNIT } from "@/lib/unit";

export const metadata = { title: "Kategori" };

// Kumpulan dipaparkan mengikut susunan menu, kemudian tag umum
const KUMPULAN = [...UNIT.map((u) => ({ slug: u.slug, nama: u.nama })), { slug: "umum", nama: "Umum" }];

export default function SenaraiKategori() {
  const tags = semuaTag();
  return (
    <>
      <section className="siaran-kepala">
        <p className="label">Kategori</p>
        <h1>Cari mengikut kategori</h1>
      </section>
      {KUMPULAN.map((k) => {
        const ahli = tags.filter((t) => (KUMPULAN.some((x) => x.slug === t.bahagian) ? t.bahagian : "umum") === k.slug);
        if (ahli.length === 0) return null;
        return (
          <section className="seksyen" key={k.slug} aria-labelledby={`kumpulan-${k.slug}`}>
            <h2 className="label" id={`kumpulan-${k.slug}`}>{k.nama}</h2>
            <ul className="grid-kategori">
              {ahli.map((t) => (
                <li key={t.slug}>
                  <Link href={`/tag/${t.slug}/`}>
                    {t.nama}
                    <span>{t.bilangan} siaran</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
