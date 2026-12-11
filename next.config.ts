import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Réplica estática de boletapp.co (public/boletapp, export de Next con basePath /boletapp y sin
  // barra final): cada página es un .html. Va después de los archivos de public, así que los
  // assets (_next, afiches, .txt de navegación) se sirven tal cual.
  async rewrites() {
    return [
      { source: "/boletapp", destination: "/boletapp/index.html" },
      // Sin barra final, el router de la réplica pide el payload del home como /boletapp.txt.
      { source: "/boletapp.txt", destination: "/boletapp/index.txt" },
      { source: "/boletapp/:path+", destination: "/boletapp/:path+.html" },
      // Presentaciones de tutoría (public/tutoring/session2, session3): HTML estático con rutas absolutas.
      { source: "/tutoring/session2", destination: "/tutoring/session2/index.html" },
      { source: "/tutoring/session3", destination: "/tutoring/session3/index.html" },
      // Hub de estudio SDA (public/tutoring/sda): enlace oculto, noindex (cabecera abajo).
      { source: "/tutoring/sda", destination: "/tutoring/sda/index.html" },
      // Propuesta animada para clubes de Lima (public/propuestas): HTML estático, noindex.
      { source: "/propuestas/clubes-lima", destination: "/propuestas/clubes-lima.html" },
    ];
  },
  // El hub SDA incluye PDFs y notebooks: noindex también para lo que no es HTML.
  async headers() {
    return [
      { source: "/tutoring/sda", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/tutoring/sda/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
};

export default nextConfig;
