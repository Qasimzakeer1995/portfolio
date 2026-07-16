/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export -> deployable to any static host / global CDN (Vercel, Netlify, Cloudflare Pages).
  output: "export",
  // next/image optimization is server-side; disable it for a fully static build.
  images: { unoptimized: true },
  // Emit /about/index.html style paths so static hosts resolve routes cleanly.
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
