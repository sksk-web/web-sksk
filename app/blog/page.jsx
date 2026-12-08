import { semuaSiaran } from "@/lib/posts";
import KadSiaran from "../KadSiaran";

export const metadata = { title: "Berita" };

export default function SenaraiBlog() {
  const siaran = semuaSiaran();
  return (
    <>
      <h1>Berita dan Pengumuman</h1>
      {siaran.length === 0 && <p>Belum ada siaran.</p>}
      {siaran.map((s) => <KadSiaran key={s.slug} siaran={s} />)}
    </>
  );
}
