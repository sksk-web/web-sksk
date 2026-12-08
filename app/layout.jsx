import Link from "next/link";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata = {
  title: { default: site.nama, template: `%s | ${site.singkatan}` },
  description: site.slogan,
};

export default function RootLayout({ children }) {
  const tahun = new Date().getFullYear();
  return (
    <html lang="ms">
      <body>
        <a className="langkau" href="#kandungan">Langkau ke kandungan</a>
        <header className="kepala">
          <div className="bekas">
            <Link href="/" className="logo">{site.nama}</Link>
            <nav aria-label="Menu utama">
              <Link href="/blog/">Berita</Link>
              <Link href="/tag/">Kategori</Link>
              <Link href="/about/">Tentang Kami</Link>
              <Link href="/contact/">Hubungi</Link>
            </nav>
          </div>
        </header>
        <main id="kandungan" className="bekas">{children}</main>
        <footer className="kaki">
          <div className="bekas">
            <span>© {tahun} {site.nama}</span>
            <nav aria-label="Pautan kaki">
              <Link href="/blog/">Berita</Link>
              <Link href="/about/">Tentang Kami</Link>
              <Link href="/contact/">Hubungi</Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
