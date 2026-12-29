import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Les appels /api/... du site sont transmis à Express (port 5000) : même adresse, pas de CORS
  async rewrites() {
   return [{ source: "/api/:path*", destination: `${process.env.API_URL || "http://localhost:5000"}/api/:path*` }];
  },
};

export default nextConfig;
