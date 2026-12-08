import Link from "next/link";
import { notFound } from "next/navigation";
import { semuaSubhalaman, maklumatUnit } from "@/lib/unit";
import VideoYoutube from "../../VideoYoutube";

export const dynamicParams = false;

export function generateStaticParams() {
  const semua = semuaSubhalaman().map((h) => ({ unit: h.unit, sub: h.slug }));
  // Next.js memerlukan sekurang-kurangnya satu laluan semasa eksport statik
  return semua.length ? semua : [{ unit: "pengurusan", sub: "tiada" }];
}

function cari(unit, sub) {
  return semuaSubhalaman().find((h) => h.unit === unit && h.slug === sub);
}

export async function generateMetadata({ params }) {
  const { unit, sub } = await params;
  return { title: cari(unit, sub)?.title ?? sub };
}

export default async function Subhalaman({ params }) {
  const { unit, sub } = await params;
  const h = cari(unit, sub);
  if (!h) notFound();
  const u = maklumatUnit(unit);
  return (
    <article className="sempit">
      <header className="siaran-kepala">
        <Link className="kembali" href={`/${unit}/`}>← {u.nama}</Link>
        <h1>{h.title}</h1>
        {h.ringkasan && <p className="pendahuluan">{h.ringkasan}</p>}
      </header>
      <div className="isi" dangerouslySetInnerHTML={{ __html: h.html }} />
      <VideoYoutube id={h.video} tajuk={h.title} />
    </article>
  );
}
