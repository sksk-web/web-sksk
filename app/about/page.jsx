import { site } from "@/lib/site";

export const metadata = { title: "Tentang Kami" };

export default function Tentang() {
  return (
    <>
      <h1>Tentang Kami</h1>
      {/* KANDUNGAN SEMENTARA: gantikan dengan teks sebenar daripada pihak sekolah. */}
      <p>
        {site.nama} ialah sekolah rendah yang komited untuk memberikan pendidikan
        berkualiti kepada setiap murid. Halaman ini akan dikemas kini dengan visi,
        misi dan sejarah sekolah.
      </p>
      <h2>Visi</h2>
      <p>(Teks visi sekolah akan dimasukkan.)</p>
      <h2>Misi</h2>
      <p>(Teks misi sekolah akan dimasukkan.)</p>
    </>
  );
}
