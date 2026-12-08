import Link from "next/link";
import { formatTarikh } from "@/lib/posts";
import { UNIT } from "@/lib/unit";

// "pibg" -> "PIBG", "hem" -> "HEM"; tag lain dipapar seperti biasa
const namaTag = (t) => UNIT.find((u) => u.tag === t)?.nama ?? t;

// Kad berita untuk laman utama: gambar pertama (jika ada), tarikh, tajuk, ringkasan
export default function KadBerita({ siaran, utama = false }) {
  // Gambar kad: gambar pertama, atau lakaran kecil video YouTube jika tiada gambar
  const gambar = siaran.gallery[0] ??
    (siaran.video ? { src: `https://i.ytimg.com/vi/${siaran.video}/hqdefault.jpg`, alt: "" } : null);
  return (
    <article className={utama ? "kad kad-utama" : "kad"}>
      <Link href={`/blog/${siaran.slug}/`} className="kad-pautan">
        {gambar ? (
          <img src={gambar.src} alt={gambar.alt} loading={utama ? "eager" : "lazy"} className="kad-gambar" />
        ) : (
          <div className="kad-gambar kad-tanpa-gambar" aria-hidden="true">
            <span>{siaran.tags[0] ? namaTag(siaran.tags[0]) : "Berita"}</span>
          </div>
        )}
        <div className="kad-isi">
          <time dateTime={siaran.date}>{formatTarikh(siaran.date)}</time>
          <h3>{siaran.title}</h3>
          <p>{siaran.ringkasan}…</p>
        </div>
      </Link>
    </article>
  );
}
