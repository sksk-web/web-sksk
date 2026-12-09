import Link from "next/link";
import { semuaTag, cariTag, siaranMengikutTag, tagBahagian } from "@/lib/tag";
import { UNIT } from "@/lib/unit";
import KadSiaran from "../../KadSiaran";

export const dynamicParams = false;

export function generateStaticParams() {
  return semuaTag().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: `Kategori: ${cariTag(slug)?.nama ?? slug}` };
}

export default async function HalamanTag({ params }) {
  const { slug } = await params;
  const tag = cariTag(slug);
  const nama = tag?.nama ?? slug;
  // Tag utama unit (contohnya Kurikulum) turut memaparkan siaran semua tag dalam bahagian itu
  const unit = UNIT.find((u) => u.tag === slug);
  const siaran = siaranMengikutTag(slug, unit?.slug);
  // Pautan ke halaman unit bagi tag dalam bahagian tertentu
  const unitInduk = UNIT.find((u) => u.slug === tag?.bahagian);
  const tagLain = unit ? tagBahagian(unit.slug).filter((t) => t.slug !== slug) : [];
  return (
    <>
      <section className="siaran-kepala">
        <p className="label"><Link href="/tag/">Kategori</Link></p>
        <h1 className="huruf-awal">{nama}</h1>
        <p className="meta">
          {siaran.length} siaran
          {unitInduk && unitInduk.tag !== slug && (
            <> · <Link href={`/${unitInduk.slug}/`}>{unitInduk.nama}</Link></>
          )}
        </p>
        {tagLain.length > 0 && (
          <ul className="tag">
            {tagLain.map((t) => (
              <li key={t.slug}><Link href={`/tag/${t.slug}/`}>{t.nama}</Link></li>
            ))}
          </ul>
        )}
      </section>
      {siaran.length === 0 && <p className="meta">Belum ada siaran untuk tag ini.</p>}
      <div className="senarai">
        {siaran.map((s) => <KadSiaran key={s.slug} siaran={s} />)}
      </div>
    </>
  );
}
