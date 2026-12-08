export const metadata = { title: "Hubungi Kami" };

export default function Hubungi() {
  return (
    <div className="sempit prosa">
      <section className="siaran-kepala">
        <p className="label">Hubungi</p>
        <h1>Hubungi kami</h1>
      </section>
      {/* KANDUNGAN SEMENTARA: masukkan hanya maklumat rasmi sekolah, bukan nombor peribadi guru. */}
      <p>Untuk sebarang pertanyaan, sila hubungi pejabat sekolah pada waktu pejabat.</p>
      <ul className="kad-lembut">
        <li>Alamat: (alamat rasmi sekolah)</li>
        <li>Telefon pejabat: (nombor rasmi pejabat)</li>
        <li>E-mel: (e-mel rasmi sekolah)</li>
        <li>Waktu pejabat: Isnin hingga Jumaat, 7.30 pagi hingga 4.30 petang</li>
      </ul>
    </div>
  );
}
