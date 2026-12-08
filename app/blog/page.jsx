import { semuaSiaran } from "@/lib/posts";
import KadSiaran from "../KadSiaran";

export const metadata = { title: "Berita" };

export default function SenaraiBlog() {
  const siaran = semuaSiaran();
  return (
    <>
      <section className="siaran-kepala">
        <p className="label">Berita</p>
        <h1>Berita dan pengumuman</h1>
      </section>
      {siaran.length === 0 && <p>Belum ada siaran.</p>}
      <div className="senarai">
        {siaran.map((s) => <KadSiaran key={s.slug} siaran={s} />)}
      </div>
    </>
  );
}
