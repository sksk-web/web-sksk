import Link from "next/link";

export default function TidakDijumpai() {
  return (
    <section className="wira">
      <p className="label">404</p>
      <h1>Halaman tidak dijumpai</h1>
      <p><Link href="/">Kembali ke laman utama</Link></p>
    </section>
  );
}
