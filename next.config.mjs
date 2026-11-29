/**
 * Páginas privadas de Nexus Kine (panel, instalar, activar y su API): no se pueden meter dentro de
 * otra web, no se indexan y no pasan la dirección (con el código) a otros sitios.
 */
const privateHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "no-referrer" },
  { key: "X-Robots-Tag", value: "noindex, nofollow" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return ["/kine/panel", "/kine/activar", "/kine/instalar", "/api/kine/:path*"].map((source) => ({ source, headers: privateHeaders }));
  },
};

export default nextConfig;
