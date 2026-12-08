/** @type {import('next').NextConfig} */
const nextConfig = {
  // Laman statik sepenuhnya: hasil build dalam folder out/
  output: "export",
  // Setiap halaman menjadi folder/index.html, sesuai untuk Cloudflare Pages
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
