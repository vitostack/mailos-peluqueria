/* ==========================================================================
   CONTRATOS TYPESCRIPT DEL NEGOCIO (INTERFACES ESTRICTAS)
   --------------------------------------------------------------------------
   ¿Para qué sirve este archivo?
   Define el "molde obligatorio" de todos los datos del negocio (sin usar `any`).
   Funciona igual que las interfaces `Producto` y `Pagina` que viste con tu
   profesor, pero organizadas para que esta web pueda clonarse a futuro para
   otra peluquería, veterinaria o centro estético cambiando solo `config/business.ts`.
   ========================================================================== */

import type { ImageMetadata } from "astro";

/**
 * Imagen optimizada en build (AVIF + WebP responsivos) para hidratar islas React
 * sin enviar objetos completos ni perder formatos de nueva generación.
 */
export interface ImagenOptimizadaCarrusel {
  src: string;
  avifSrcSet: string;
  webpSrcSet: string;
  width: number;
  height: number;
}

/**
 * Representa un tramo de peso y su valor referencial ("Desde") para un servicio.
 * Ejemplo: { id: "0-5", etiqueta: "0 a 5 kg", precio: "$17.000" }
 */
export interface TramoPeso {
  id: string;        // Identificador único del tramo (ej. "0-5")
  etiqueta: string;  // Texto visible en el selector (ej. "0 - 5 kg")
  precio: string;    // Precio base formateado (ej. "$17.000")
}

/**
 * Representa cada servicio principal ofrecido por la peluquería.
 * Se muestra de forma resumida en el Hero y de forma interactiva en "Agendar".
 */
export interface ServicioPeluqueria {
  id: string;                 // Identificador único (ej. "bano-freyja")
  nombre: string;             // Nombre comercial (ej. "El baño de Freyja")
  resumenCorto: string;       // Frase muy breve para mostrar en el Hero compacto
  descripcion: string;        // Explicación completa de lo que incluye la sesión
  precioDesde: string;        // Valor inicial visible rápidamente (ej. "$17.000")
  destacado?: boolean;        // (Opcional) Si es true, muestra una etiqueta especial
  preciosPorPeso: TramoPeso[]; // Tabla de valores según los kilos de la mascota
}

/**
 * Representa un caso real para el Carrusel "Antes y Después" de la página principal.
 */
export interface CasoAntesDespues {
  id: string;                 // Identificador único para la prop `key` en `.map()`
  nombreMascota: string;      // Descripción accesible del caso para lectores de pantalla
  imagenAntes: ImageMetadata; // Foto mitad izquierda (Antes)
  imagenDespues: ImageMetadata; // Foto mitad derecha (Después)
}

export interface CasoAntesDespuesOptimizado {
  id: string;
  nombreMascota: string;
  antes: ImagenOptimizadaCarrusel;
  despues: ImagenOptimizadaCarrusel;
}

/**
 * Opción simple para botones de selección rápida (como jornada Mañana / Tarde).
 */
export interface OpcionSelector {
  id: string;        // Identificador único
  etiqueta: string;  // Texto principal del botón
  detalle?: string;  // (Opcional) Subtexto aclaratorio debajo
}

/**
 * Bloque narrativo para contar la historia e inspiración en la página "/sobre-nosotros".
 */
export interface BloqueHistoria {
  id: string;                 // Identificador único
  etiqueta: string;           // Pequeño subtítulo superior (ej. "Nuestra Fundadora")
  titulo: string;             // Título de la tarjeta de historia
  parrafos: string[];         // Lista de párrafos para no juntar todo en un solo bloque largo
  imagen?: ImageMetadata;     // (Opcional) Collage fotográfico real asociado al bloque
  imagenAlt?: string;         // (Opcional) Descripción accesible de la imagen
  temaImagen?: "navy" | "lavender"; // (Opcional) Color base del marco fotográfico
}

/**
 * Enlace a red social o canal de contacto para el Footer.
 */
export interface RedSocial {
  id: string;
  nombre: string;                     // Ej. "Instagram" o "WhatsApp"
  usuario: string;                    // Ej. "@mailos.peluqueria"
  url: string;                        // Enlace completo https://...
  tipo: "instagram" | "whatsapp";     // Permite elegir el ícono adecuado sin hardcodear
}

/**
 * Estructura exacta de las respuestas del cliente en el formulario "Agendar".
 * Se envía a la función pura `construirEnlaceWhatsApp` en `src/utils/whatsapp.ts`.
 */
export interface DatosReservaWhatsApp {
  nombreNegocio: string;       // Nombre de la peluquería para el saludo inicial
  nombreTutor: string;         // Nombre del dueño/tutor
  nombreMascota: string;       // Nombre del perrito
  servicioNombre: string;      // Servicio principal seleccionado
  tramoPesoEtiqueta: string;   // Tramo de peso elegido (ej. "6 - 10 kg")
  precioReferencial: string;   // Precio base "Desde" calculado automáticamente
  preferenciaHorario: string;  // Día o jornada preferida
  condicionSalud: string;      // Enfermedades cardíacas/neurológicas/respiratorias o "Ninguna"
}

/**
 * CONTRATO MAESTRO DE LA PLANTILLA (`BusinessConfig`)
 * Centraliza absolutamente toda la configuración del negocio.
 */
export interface BusinessConfig {
  // 1. Identidad de marca y logo
  identidad: {
    nombre: string;            // Ej. "Mailo's"
    subtitulo: string;         // Ej. "Peluquería y estética canina"
    esloganCorto: string;      // Frase breve para acompañar la marca
    profesionalNombre: string; // Ej. "Catalina Astudillo González"
    profesionalRol: string;    // Ej. "Técnico Veterinaria y Peluquera Canina"
    logoImagen: ImageMetadata; // Imagen principal del logo (Hero, Historia y SEO)
    logoHeaderImagen: ImageMetadata; // Isotipo limpio para la barra superior (Header)
    logoAlt: string;           // Descripción accesible del logo
    fondoPaginaImagen: ImageMetadata; // Fondo decorativo global del sitio
  };

  // 2. Contacto directo para WhatsApp
  contacto: {
    telefonoWhatsApp: string;  // Número en formato internacional sin "+" (ej. "56912345678")
    telefonoVisible: string;   // Número formateado para lectura humana en el Footer
  };

  // 3. Ubicación física y Google Maps
  ubicacion: {
    direccion: string;         // Ej. "Rafael #449, Hualpén"
    localidad: string;         // Ej. "Hualpén" (para JSON-LD addressLocality y areaServed)
    region: string;            // Ej. "Región del Biobío" (para JSON-LD addressRegion)
    codigoPais: string;        // Código ISO 3166-1 alpha-2 (ej. "CL")
    codigoPostal: string;      // Código postal comunal/sector (ej. "4600000")
    coordenadas: {
      latitud: number;         // Latitud decimal WGS84 para GeoCoordinates
      longitud: number;        // Longitud decimal WGS84 para GeoCoordinates
    };
    comunaCiudad: string;      // Ej. "Hualpén, Región del Biobío"
    referencias: string[];     // Puntos cercanos para ubicarse fácil
    googleMapsUrl: string;     // Enlace directo para abrir el GPS en el celular
    mapaImagen?: ImageMetadata; // (Opcional) Vista previa estática del mapa del sector
    mapaImagenAlt?: string;    // (Opcional) Texto alternativo del mapa
  };

  // 4. Horarios de atención
  horarios: {
    resumenCorto: string;      // Texto compacto para mostrar rápido
    detalleDias: string[];     // Lista detallada para el Footer
    modalidad: string;         // Ej. "Atención con cita previa"
    aperturaSchema: {
      diasIngles: string[];    // Días en formato Schema.org (Monday..Sunday)
      abre: string;            // Hora apertura 24h (ej. "10:00")
      cierra: string;          // Hora cierre 24h (ej. "18:00")
    };
  };

  // 5. Metadatos estructurados SEO Local (Schema.org LocalBusiness)
  seoLocal: {
    descripcionNegocio: string; // Descripción canónica para buscadores
    rangoPrecios: string;       // Ej. "$17.000 - $65.000 CLP"
    moneda: string;             // Código ISO 4217 (ej. "CLP")
    imagenDestacada: ImageMetadata; // Fotografía real representativa del servicio
  };

  // 6. Analítica web opcional (sin cookies)
  analitica?: {
    cloudflareBeaconToken?: string; // Token opcional de Cloudflare Web Analytics
  };

  // 5. Catálogo de servicios principales y nota de evaluación presencial
  servicios: ServicioPeluqueria[];
  notaPrecios: string;

  // 6. Galería interactiva para el Carrusel de Antes y Después
  carruselAntesDespues: {
    titulo: string;
    subtitulo: string;
    casos: CasoAntesDespues[];
  };

  // 7. Textos y opciones configurables de la sección "Agendar"
  agendar: {
    titulo: string;
    subtitulo: string;
    preferenciasHorario: OpcionSelector[];
    requisitosProtocolo: string[];
    notaExtrasPresencial: string;
    textoBotonWhatsApp: string;
  };

  // 8. Contenido exclusivo para la página "/sobre-nosotros"
  sobreNosotros: {
    tituloPagina: string;
    introduccion: string;
    bloquesHistoria: BloqueHistoria[];
    pilaresTrabajo: string[];
  };

  // 9. Redes sociales y pie de página
  redesSociales: RedSocial[];
  footer: {
    fraseCierre: string;
    anio: number;
    derechosTexto: string;
  };
}
