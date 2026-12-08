import Link from "next/link";
import { semuaTag, siaranMengikutTag } from "@/lib/posts";
import KadSiaran from "../../KadSiaran";

export const dynamicParams = false;

export function generateStaticParams() {
  return semuaTag().map((t) => ({ slug: t.slug }));
}

function cariTag(slug) {
  return semuaTag().find((t) => t.slug === slug);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: `Kategori: ${cariTag(slug)?.nama ?? slug}` };
}

export default async function HalamanTag({ params }) {
  const { slug } = await params;
  const siaran = siaranMengikutTag(slug);
  const nama = cariTag(slug)?.nama ?? slug;
  return (
    <>
      <section className="siaran-kepala">
        <p className="label"><Link href="/tag/">Kategori</Link></p>
        <h1 className="huruf-awal">{nama}</h1>
        <p className="meta">{siaran.length} siaran</p>
      </section>
      <div className="senarai">
        {siaran.map((s) => <KadSiaran key={s.slug} siaran={s} />)}
      </div>
    </>
  );
}
