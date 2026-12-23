import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true, // 💥 Esto evita que Vercel pete por errores de estilo
  },
  async redirects() {
    return [
      { source: "/mates", destination: "/", permanent: true },
      {
        source: "/mates/confirma-tu-email",
        destination: "/confirma-tu-email",
        permanent: true,
      },
      {
        source: "/mates/confirmado",
        destination: "/confirmado",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
