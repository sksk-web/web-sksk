import Link from "next/link";
import { semuaSiaran } from "@/lib/posts";
import { site } from "@/lib/site";
import { UNIT, maklumatUnit } from "@/lib/unit";
import KadBerita from "./KadBerita";

const HAD_BERITA = 10;

export default function LamanUtama() {
  const terkini = semuaSiaran().slice(0, HAD_BERITA);
  return (
    <>
      <section className="wira">
        <p className="label">{site.nama}</p>
        <h1>{site.slogan}.</h1>
        <p>Berita, pengumuman dan aktiviti terkini sekolah, di satu tempat.</p>
      </section>

      <section className="seksyen" aria-labelledby="tajuk-terkini">
        <div className="seksyen-kepala">
          <h2 className="label" id="tajuk-terkini">Berita terkini</h2>
          <Link className="pautan-kecil" href="/blog/">Semua berita →</Link>
        </div>
        {terkini.length === 0 && <p>Belum ada berita.</p>}
        {/* Telefon: leret ke kiri/kanan (slaid). Komputer: grid kad. Tanpa JavaScript. */}
        <div className="grid-kad" tabIndex={0} aria-label="Berita terkini, leret untuk lihat lagi">
          {terkini.map((s, i) => <KadBerita key={s.slug} siaran={s} utama={i === 0} />)}
        </div>
      </section>

      <section className="seksyen" aria-labelledby="tajuk-unit">
        <h2 className="label" id="tajuk-unit">Unit sekolah</h2>
        <ul className="grid-kategori">
          {UNIT.map((u) => {
            const m = maklumatUnit(u.slug);
            return (
              <li key={u.slug}>
                <Link href={`/${u.slug}/`}>
                  {m.tajuk}
                  {m.ringkasan && <span>{m.ringkasan}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
