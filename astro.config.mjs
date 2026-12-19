/* ==========================================================================
   CONFIGURACIÓN PRINCIPAL DE ASTRO (ASTRO.CONFIG.MJS)
   --------------------------------------------------------------------------
   - `@astrojs/react`: Hidrata únicamente las islas interactivas (Carrusel y
     Cotizador de WhatsApp).
   - `@tailwindcss/vite`: Compila Tailwind CSS v4 directamente sobre Vite.
   - `site`: Detecta automáticamente el dominio real al desplegar en Cloudflare
     Pages, Vercel o Netlify para generar URLs absolutas en `og:image`.
   ========================================================================== */

import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

const urlSitio =
  process.env.SITE_URL ||
  process.env.CF_PAGES_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined) ||
  process.env.URL ||
  "https://peluqueria-mailos.provoste-tech.workers.dev";

export default defineConfig({
  site: urlSitio,
  trailingSlash: "always",
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
