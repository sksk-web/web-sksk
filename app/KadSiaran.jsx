import Link from "next/link";
import { formatTarikh, slugify } from "@/lib/posts";

export default function KadSiaran({ siaran }) {
  return (
    <article className="kad">
      <h2>
        <Link href={`/blog/${siaran.slug}/`}>{siaran.title}</Link>
      </h2>
      <p className="meta">
        <time dateTime={siaran.date}>{formatTarikh(siaran.date)}</time>
        {siaran.author && <> · {siaran.author}</>}
      </p>
      <p>{siaran.ringkasan}…</p>
      <SenaraiTag tags={siaran.tags} />
    </article>
  );
}

export function SenaraiTag({ tags }) {
  if (!tags.length) return null;
  return (
    <ul className="tag">
      {tags.map((t) => (
        <li key={t}>
          <Link href={`/tag/${slugify(t)}/`}>#{t}</Link>
        </li>
      ))}
    </ul>
  );
}
