import Link from "next/link";
import { notFound } from "next/navigation";
import { UNIT, maklumatUnit, subhalamanUnit, beritaUnit } from "@/lib/unit";
import { tagBahagian } from "@/lib/tag";
import KadSiaran from "../KadSiaran";

export const dynamicParams = false;

export function generateStaticParams() {
  return UNIT.map((u) => ({ unit: u.slug }));
}

export async function generateMetadata({ params }) {
  const { unit } = await params;
  return { title: maklumatUnit(unit)?.tajuk ?? unit };
}

export default async function HalamanUnit({ params }) {
  const { unit } = await params;
  const u = maklumatUnit(unit);
  if (!u) notFound();
  const sub = subhalamanUnit(unit);
  const berita = beritaUnit(unit);
  const tags = tagBahagian(unit).filter((t) => t.slug !== u.tag);
  return (
    <>
      <section className="siaran-kepala sempit">
        <p className="label">{u.nama}</p>
        <h1>{u.tajuk}</h1>
        {u.ringkasan && <p className="pendahuluan">{u.ringkasan}</p>}
      </section>
      {u.html && <div className="isi sempit" dangerouslySetInnerHTML={{ __html: u.html }} />}

      {sub.length > 0 && (
        <section className="seksyen" aria-labelledby="tajuk-maklumat">
          <h2 className="label" id="tajuk-maklumat">Maklumat</h2>
          <ul className="grid-kategori">
            {sub.map((h) => (
              <li key={h.slug}>
                <Link href={`/${unit}/${h.slug}/`}>
                  {h.title}
                  {h.ringkasan && <span>{h.ringkasan}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="seksyen" aria-labelledby="tajuk-berita-unit">
        <h2 className="label" id="tajuk-berita-unit">Berita {u.nama}</h2>
        {tags.length > 0 && (
          <ul className="tag" aria-label={`Tag ${u.nama}`}>
            {tags.map((t) => (
              <li key={t.slug}><Link href={`/tag/${t.slug}/`}>{t.nama}</Link></li>
            ))}
          </ul>
        )}
        {berita.length === 0 ? (
          <p className="meta">Belum ada berita untuk {u.nama}.</p>
        ) : (
          <>
            <div className="senarai">
              {berita.map((s) => <KadSiaran key={s.slug} siaran={s} tahap={3} />)}
            </div>
            <Link className="pautan-lagi" href={`/tag/${u.tag}/`}>Semua berita {u.nama} →</Link>
          </>
        )}
      </section>
    </>
  );
}
