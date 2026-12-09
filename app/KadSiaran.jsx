import Link from "next/link";
import { formatTarikh, slugify } from "@/lib/posts";
import { namaTag } from "@/lib/tag";

// Satu baris dalam senarai siaran: tarikh di kiri, tajuk dan ringkasan di kanan
export default function KadSiaran({ siaran, tahap = 2 }) {
  const Tajuk = tahap === 3 ? "h3" : "h2";
  return (
    <article className="baris">
      <time dateTime={siaran.date}>{formatTarikh(siaran.date)}</time>
      <div>
        <Tajuk>
          <Link href={`/blog/${siaran.slug}/`}>{siaran.title}</Link>
        </Tajuk>
        <p>{siaran.ringkasan}…</p>
        <SenaraiTag tags={siaran.tags} />
      </div>
    </article>
  );
}

export function SenaraiTag({ tags }) {
  if (!tags.length) return null;
  return (
    <ul className="tag">
      {tags.map((t) => (
        <li key={t}>
          <Link href={`/tag/${slugify(t)}/`}>{namaTag(t)}</Link>
        </li>
      ))}
    </ul>
  );
}
