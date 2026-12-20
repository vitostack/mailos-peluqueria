import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const base =
    site ?? new URL("https://peluqueria-mailos.vitostack.workers.dev");
  const sitemapUrl = new URL("/sitemap.xml", base).href;
  const contenido = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;

  return new Response(contenido, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
