/* ==========================================================================
   GENERADOR PURO DE ENLACES DE WHATSAPP (UTILS/WHATSAPP.TS)
   --------------------------------------------------------------------------
   Nota técnica importante:
   Se utiliza directamente `https://api.whatsapp.com/send?phone=...&text=...`
   en lugar del acortador `https://wa.me/...`, ya que la redirección HTTP 302
   de `wa.me` corrompe los emojis UTF-8 de 4 bytes mostrándolos como "".
   ========================================================================== */

import type { DatosReservaWhatsApp } from "../types/business";

/**
 * Arma el texto legible que aparecerá en la vista previa y en el chat de WhatsApp.
 */
export function construirTextoMensajeWhatsApp(
  datos: DatosReservaWhatsApp,
): string {
  const tutorLimpio = datos.nombreTutor.trim();
  const mascotaLimpia = datos.nombreMascota.trim();
  const saludLimpia = datos.condicionSalud.trim();

  const textoServicio = datos.servicioNombre || "Por seleccionar";
  const textoPeso = datos.tramoPesoEtiqueta
    ? `${datos.tramoPesoEtiqueta} (Desde ${datos.precioReferencial})`
    : datos.precioReferencial && datos.precioReferencial !== "$0"
      ? `Por seleccionar (Desde ${datos.precioReferencial})`
      : "Por seleccionar ($0)";
  const textoJornada = datos.preferenciaHorario || "Por seleccionar";

  const lineasMensaje: string[] = [
    `¡Hola ${datos.nombreNegocio}! \u{1F43E} Me gustaría agendar hora para mi perrito/a:`,
    "",
    `\u2702\uFE0F Servicio: ${textoServicio}`,
    `\u2696\uFE0F Peso: ${textoPeso}`,
    `\u23F0 Jornada: ${textoJornada}`,
    `\u{1F436} Mascota: ${mascotaLimpia || "Por confirmar"}`,
    `\u{1F64B} Tutor/a: ${tutorLimpio || "Por confirmar"}`,
    ...(saludLimpia ? [`\u{1FA7A} Salud a informar: ${saludLimpia}`] : []),
    "",
    "\u2705 Cumple con vacunas y desparasitación al día.",
  ];

  return lineasMensaje.join("\n");
}

/**
 * Construye la URL oficial `https://api.whatsapp.com/send` preservando emojis UTF-8.
 */
export function construirEnlaceWhatsApp(
  telefono: string,
  datos: DatosReservaWhatsApp,
): string {
  const numeroLimpio = telefono.replace(/\D/g, "");
  const mensaje = construirTextoMensajeWhatsApp(datos);
  const mensajeCodificado = encodeURIComponent(mensaje);

  return `https://api.whatsapp.com/send?phone=${numeroLimpio}&text=${mensajeCodificado}`;
}
