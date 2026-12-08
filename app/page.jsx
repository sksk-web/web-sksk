import Link from "next/link";
import { semuaSiaran } from "@/lib/posts";
import { site } from "@/lib/site";
import KadSiaran from "./KadSiaran";

export default function LamanUtama() {
  const terkini = semuaSiaran().slice(0, 5);
  return (
    <>
      <section className="wira">
        <h1>{site.nama}</h1>
        <p>{site.slogan}.</p>
      </section>
      <h2>Berita terkini</h2>
      {terkini.length === 0 && <p>Belum ada siaran.</p>}
      {terkini.map((s) => <KadSiaran key={s.slug} siaran={s} />)}
      <p><Link href="/blog/">Lihat semua berita →</Link></p>
    </>
  );
}
