# Mailo's — Peluquería y Estética Canina

Sitio web oficial de **Mailo's Peluquería y Estética Canina** (Hualpén, Región del Biobío), diseñado **Mobile-First** para cotizar servicios según el peso de cada mascota y agendar horas directamente por **WhatsApp**.

Construido con **Astro 7**, **Tailwind CSS v4** e **Islas de React 19**, y configurado para despliegue estático en **Cloudflare Workers**.

---

## ✨ Características Actuales

- **Arquitectura de Islas (0 KB JS en secciones estáticas):** Encabezado, portada (`Hero`), pie de página, historia (`/sobre-nosotros/`) y página `404` se sirven como HTML estático puro. Solo se hidratan en el cliente la galería Antes/Después (`client:idle`) y el cotizador de reservas (`client:visible`).
- **Cotizador interactivo por WhatsApp:** Permite elegir servicio, tramo de peso, preferencia horaria, datos del tutor/mascota y confirmación del protocolo sanitario, mostrando una vista previa del mensaje antes de abrir `https://api.whatsapp.com/send...`.
- **Imágenes y fuentes optimizadas:** Fotografías pre-generadas en **AVIF** y **WebP** responsivos mediante `astro:assets`, junto con fuentes variables WOFF2 auto-hospedadas (`Arima`, `Nunito` y `Cabin`) sin peticiones a terceros.
- **SEO local y seguridad:** Metadatos Open Graph (`/og-mailos.jpg`), esquema JSON-LD `LocalBusiness` para Hualpén, `sitemap.xml` generado en compilación, `robots.txt` y cabeceras HTTP de seguridad y caché en `public/_headers`.
- **Contenido centralizado:** Precios, horarios, textos, enlaces y fotografías del negocio viven en un único archivo tipado (`src/config/business.ts`).

---

## 🚀 Comandos Principales

| Comando | ¿Para qué sirve? |
| :--- | :--- |
| `npm install` | Instala las dependencias del proyecto. |
| `npm run dev` | Inicia el servidor de desarrollo local en `http://localhost:4321/`. |
| `npm run build` | Ejecuta verificación de tipos (`astro check`) y compila el sitio estático en `dist/`. |
| `npm run preview` | Previsualiza localmente la compilación de producción. |
| `npm run lint` | Revisa reglas de TypeScript y ESLint en el proyecto. |

---

## 📁 Estructura del Proyecto

```text
├── public/
│   ├── _headers                 # Cabeceras de seguridad HTTP y caché inmutable para /_astro/*
│   ├── og-mailos.jpg            # Imagen Open Graph para vista previa en WhatsApp y redes
│   └── favicon.*                # Iconos del sitio y Apple Touch Icon
├── src/
│   ├── assets/
│   │   └── Recursos_peluqueria/ # Logo, mapa y fotografías reales de pacientes e historia
│   ├── components/
│   │   ├── Header.astro             # Barra superior estática (0 KB JS)
│   │   ├── Hero.astro               # Portada principal con ubicación y horario (0 KB JS)
│   │   ├── CarouselBeforeAfter.tsx  # Isla React (client:idle): Galería Antes y Después
│   │   ├── BookingBuilder.tsx       # Isla React (client:visible): Cotizador y reserva WhatsApp
│   │   ├── Footer.astro             # Dirección, Google Maps, horarios y redes (0 KB JS)
│   │   └── BrandMotifs.tsx          # Siluetas e ilustraciones vectoriales de Mailo's
│   ├── config/
│   │   └── business.ts          # Datos reales del negocio (precios, horarios, textos y fotos)
│   ├── layouts/
│   │   └── BaseLayout.astro     # HTML base, fuentes locales, SEO Open Graph y JSON-LD
│   ├── pages/
│   │   ├── index.astro          # Página principal "/" (Hero + Carrusel + Cotizador)
│   │   ├── sobre-nosotros.astro # Página "/sobre-nosotros/" con la historia de Mailo's (0 KB JS)
│   │   ├── 404.astro            # Página 404 personalizada con noindex (0 KB JS)
│   │   ├── robots.txt.ts        # Generación estática de /robots.txt según SITE_URL
│   │   └── sitemap.xml.ts       # Generación estática de /sitemap.xml
│   ├── types/
│   │   └── business.ts          # Interfaces TypeScript estrictas de la configuración
│   ├── utils/
│   │   └── whatsapp.ts          # Construcción del mensaje de cotización y enlace wa.me
│   └── index.css                # Tailwind CSS v4 y tokens visuales de la marca
├── astro.config.mjs             # Configuración de Astro, React, Tailwind v4 y URL base
└── wrangler.jsonc               # Configuración de despliegue en Cloudflare Workers (peluqueria-mailos)
```

---

## 🔧 Mantenimiento Rápido

1. **Precios, servicios, horarios, WhatsApp o textos:**
   Edita `src/config/business.ts`.
2. **Paleta de colores y estilos base:**
   Edita las variables y utilidades en `src/index.css`.
3. **Dominio de producción y despliegue:**
   Revisa `wrangler.jsonc` y `astro.config.mjs` (o la variable `SITE_URL`).
