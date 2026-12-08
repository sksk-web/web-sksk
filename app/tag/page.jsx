import Link from "next/link";
import { semuaTag } from "@/lib/posts";

export const metadata = { title: "Kategori" };

export default function SenaraiKategori() {
  const tags = semuaTag();
  return (
    <>
      <section className="siaran-kepala">
        <p className="label">Kategori</p>
        <h1>Cari mengikut kategori</h1>
      </section>
      <ul className="grid-kategori">
        {tags.map((t) => (
          <li key={t.slug}>
            <Link href={`/tag/${t.slug}/`} className="huruf-awal">
              {t.nama}
              <span>{t.bilangan} siaran</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
