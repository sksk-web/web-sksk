import Link from "next/link";
import { semuaTag } from "@/lib/posts";

export const metadata = { title: "Kategori" };

export default function SenaraiKategori() {
  const tags = semuaTag();
  return (
    <>
      <h1>Kategori</h1>
      <ul>
        {tags.map((t) => (
          <li key={t.slug}>
            <Link href={`/tag/${t.slug}/`}>{t.nama}</Link> ({t.bilangan})
          </li>
        ))}
      </ul>
    </>
  );
}
