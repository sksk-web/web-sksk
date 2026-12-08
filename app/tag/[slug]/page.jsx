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
  return (
    <>
      <h1>Kategori: {cariTag(slug)?.nama ?? slug}</h1>
      {siaran.map((s) => <KadSiaran key={s.slug} siaran={s} />)}
    </>
  );
}
