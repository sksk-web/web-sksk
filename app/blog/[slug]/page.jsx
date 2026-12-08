import { notFound } from "next/navigation";
import Link from "next/link";
import { semuaSiaran, siaranMengikutSlug, formatTarikh } from "@/lib/posts";
import { SenaraiTag } from "../../KadSiaran";
import VideoYoutube from "../../VideoYoutube";

export const dynamicParams = false;

export function generateStaticParams() {
  return semuaSiaran().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = siaranMengikutSlug(slug);
  return s ? { title: s.title, description: s.ringkasan } : {};
}

export default async function Siaran({ params }) {
  const { slug } = await params;
  const s = siaranMengikutSlug(slug);
  if (!s) notFound();
  return (
    <article className="sempit">
      <header className="siaran-kepala">
        <p><Link className="kembali" href="/blog/">← Semua berita</Link></p>
        <h1>{s.title}</h1>
        <p className="meta">
          <time dateTime={s.date}>{formatTarikh(s.date)}</time>
          {s.author && <> · {s.author}</>}
        </p>
        <SenaraiTag tags={s.tags} />
      </header>
      {/* HTML ini sudah ditapis oleh sanitize-html dalam lib/posts.js */}
      <div className="isi" dangerouslySetInnerHTML={{ __html: s.html }} />
      <VideoYoutube id={s.video} tajuk={s.title} />
      {s.gallery.length > 0 && (
        <div className="galeri">
          {s.gallery.map((g) => (
            <a key={g.src} href={g.src}>
              <img src={g.src} alt={g.alt} loading="lazy" />
            </a>
          ))}
        </div>
      )}
      {s.image && (
        <p><a className="butang" href={s.image} rel="noopener noreferrer">Lihat album gambar →</a></p>
      )}
    </article>
  );
}
