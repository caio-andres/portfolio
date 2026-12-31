import type { NextConfig } from "next";

// ATENÇÃO: mantenha este arquivo autocontido. O `next start` recarrega o
// next.config.ts em produção, e um deploy que leve só o build não tem lib/
// nem components/ ao lado. Não importe nada do projeto aqui (um teste avisa).

/** Cabeçalhos de segurança estáticos. A CSP, que depende do nonce, fica no proxy.ts. */
export const securityHeaders: { key: string; value: string }[] = [
  // 2 anos. Sem "preload": entrar na lista é difícil de desfazer e vale para todo subdomínio.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: [
      "accelerometer=()",
      "autoplay=()",
      "camera=()",
      "display-capture=()",
      "geolocation=()",
      "gyroscope=()",
      "magnetometer=()",
      "microphone=()",
      "midi=()",
      "payment=()",
      "usb=()",
      "browsing-topics=()",
    ].join(", "),
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Sem otimizador sob demanda (/_next/image): as imagens já saem prontas do
  // scripts/optimize-images.mjs. Menos superfície de ataque.
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BUILD_SHA: (process.env.GITHUB_SHA ?? "local").slice(0, 7),
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
