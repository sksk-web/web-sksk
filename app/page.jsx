import Link from "next/link";
import { semuaSiaran } from "@/lib/posts";
import { site } from "@/lib/site";
import KadSiaran from "./KadSiaran";

export default function LamanUtama() {
  const terkini = semuaSiaran().slice(0, 5);
  return (
    <>
      <section className="wira">
        <p className="label">{site.nama}</p>
        <h1>{site.slogan}.</h1>
        <p>Berita, pengumuman dan aktiviti terkini sekolah, di satu tempat.</p>
      </section>
      <section aria-labelledby="tajuk-terkini">
        <h2 className="label" id="tajuk-terkini">Berita terkini</h2>
        {terkini.length === 0 && <p>Belum ada siaran.</p>}
        <div className="senarai">
          {terkini.map((s) => <KadSiaran key={s.slug} siaran={s} tahap={3} />)}
        </div>
        <Link className="pautan-lagi" href="/blog/">Lihat semua berita →</Link>
      </section>
    </>
  );
}
