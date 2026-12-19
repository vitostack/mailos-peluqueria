import type { APIRoute } from "astro";

const RUTAS_PUBLICAS = ["/", "/sobre-nosotros/"];

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL("https://peluqueria-mailos.provoste-tech.workers.dev");
  const urlsXml = RUTAS_PUBLICAS.map((ruta) => {
    const loc = new URL(ruta, base).href;
    return `  <url>\n    <loc>${loc}</loc>\n  </url>`;
  }).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
