/* ==========================================================================
   CONFIGURACIÓN ÚNICA DEL NEGOCIO - MAILO'S PELUQUERÍA Y ESTÉTICA CANINA
   --------------------------------------------------------------------------
   ¿Para qué sirve este archivo?
   Aquí vive el 100% de los textos, precios, fotos y enlaces reales de Mailo's.
   Ningún componente React tiene información escrita a mano ("hardcodeada").
   ========================================================================== */

import type { BusinessConfig } from "../types/business";

/* --- Importación de imágenes reales desde src/assets/Recursos_peluqueria ---
   Al importarlas con `import`, Vite optimiza las rutas automáticamente cuando
   compilas el sitio estático para subirlo a Cloudflare Pages o Vercel. */
import logoMailos from "../assets/Recursos_peluqueria/Logo.jpg";
import logoIsotipoMailos from "../assets/Recursos_peluqueria/Logo_Mailo_s_Isotipo.png";
import fondoStoryGris from "../assets/Recursos_peluqueria/Fondo_Story_Gris.jpg";

import perro1Antes from "../assets/Recursos_peluqueria/Perro1_antes.jpg";
import perro1Despues from "../assets/Recursos_peluqueria/Perro1_despues.jpg";

import perro2Antes from "../assets/Recursos_peluqueria/Perro2_antes.jpg";
import perro2Despues from "../assets/Recursos_peluqueria/Perro2_despues.jpg";

import perro5Nuevo from "../assets/Recursos_peluqueria/Perro5_nuevo.jpg";
import perro5Despues from "../assets/Recursos_peluqueria/Perro5_despues.jpg";

import perro4Antes from "../assets/Recursos_peluqueria/Perro4_antes.jpg";
import perro4Despues from "../assets/Recursos_peluqueria/Perro4_despues.jpg";

import historiaCatalina from "../assets/Recursos_peluqueria/Historia_catalina.jpg";
import historiaMailo from "../assets/Recursos_peluqueria/Historia_mailo.jpg";
import historiaFreyja from "../assets/Recursos_peluqueria/Historia_freyja_actualizada.jpg";
import mapaHualpen from "../assets/Recursos_peluqueria/Mapa_hualpen.jpg";

export const BUSINESS_CONFIG: BusinessConfig = {
  /* ============== 1. IDENTIDAD DE MARCA ============== */
  identidad: {
    nombre: "Mailo's",
    subtitulo: "Peluquería y estética canina",
    esloganCorto: "Bienestar físico y emocional con respeto, calma y amor.",
    profesionalNombre: "Catalina Astudillo González",
    profesionalRol: "Técnico Veterinaria y Peluquera Canina",
    logoImagen: logoMailos,
    logoHeaderImagen: logoIsotipoMailos,
    logoAlt: "Logo de Mailo's Peluquería y estética canina",
    fondoPaginaImagen: fondoStoryGris,
  },

  /* ============== 2. CONTACTO WHATSAPP ============== */
  /* IMPORTANTE: Reemplaza este número de ejemplo por el WhatsApp real de Catalina
     (sin signo "+" ni espacios, código de Chile 569 + 8 dígitos). */
  contacto: {
    telefonoWhatsApp: "56998409174",
    telefonoVisible: "+56 9 9840 9174",
  },

  /* ============== 3. UBICACIÓN REAL (HUALPÉN) ============== */
  ubicacion: {
    direccion: "Rafael #449, Hualpén",
    localidad: "Hualpén",
    region: "Región del Biobío",
    codigoPais: "CL",
    codigoPostal: "4600000",
    coordenadas: {
      latitud: -36.7991,
      longitud: -73.1009,
    },
    comunaCiudad: "Hualpén, Región del Biobío",
    referencias: [
      "Cerca del Anfiteatro de Hualpén",
      "Sector residencial Biobío",
      "A la altura del humedal Hualpén",
    ],
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Rafael+449,+Hualpen,+Biobio,+Chile",
    mapaImagen: mapaHualpen,
    mapaImagenAlt:
      "Mapa referencial de ubicación en calle Rafael #449, cerca del Anfiteatro de Hualpén",
  },

  /* ============== 4. HORARIOS DE ATENCIÓN ============== */
  horarios: {
    resumenCorto: "Lunes a Sábado de 10:00 a 18:00 hrs · Domingo cerrado",
    detalleDias: [
      "Lunes a Sábado: 10:00 a 18:00 hrs",
      "Domingo: Cerrado",
    ],
    modalidad: "Atención personalizada solo con hora agendada",
    aperturaSchema: {
      diasIngles: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      abre: "10:00",
      cierra: "18:00",
    },
  },

  /* ============== 5. SEO LOCAL ESTRUCTURADO (JSON-LD) ============== */
  seoLocal: {
    descripcionNegocio:
      "Peluquería y estética canina en Hualpén enfocada en el bienestar físico y emocional de cada mascota, atendida por Técnico Veterinaria.",
    rangoPrecios: "$17.000 - $65.000 CLP",
    moneda: "CLP",
    imagenDestacada: perro1Despues,
  },

  /* ============== 6. ANALÍTICA WEB (CLOUDFLARE WEB ANALYTICS — SIN COOKIES) ============== */
  /* Pega aquí el token de Cloudflare Web Analytics (o define `PUBLIC_CF_ANALYTICS_TOKEN`
     en las variables de entorno). Mientras esté vacío, no se carga ningún script. */
  analitica: {
    cloudflareBeaconToken: "",
  },

  /* ============== 5. SERVICIOS Y PRECIOS REALES POR PESO ============== */
  servicios: [
    {
      id: "bano-freyja",
      nombre: "El baño de Freyja",
      resumenCorto: "Baño completo",
      descripcion:
        "Sesión llena de espuma, amor y cariños. Incluye baño con productos premium (según necesidad de cada mascota), secado, limpieza de oídos y corte de uñas.",
      precioDesde: "$17.000",
      preciosPorPeso: [
        { id: "0-5", etiqueta: "0 - 5 kg", precio: "$17.000" },
        { id: "6-10", etiqueta: "6 - 10 kg", precio: "$20.000" },
        { id: "11-15", etiqueta: "11 - 15 kg", precio: "$24.000" },
        { id: "16-20", etiqueta: "16 - 20 kg", precio: "$29.000" },
        { id: "21-25", etiqueta: "21 - 25 kg", precio: "$34.000" },
        { id: "26-30", etiqueta: "26 - 30 kg", precio: "$39.000" },
        { id: "31-35", etiqueta: "31 - 35 kg", precio: "$44.000" },
        { id: "36-40", etiqueta: "36 - 40 kg", precio: "$49.000" },
        { id: "41-mas", etiqueta: "Desde 41 kg", precio: "$1.200 x kg" },
      ],
    },
    {
      id: "retoque-mailo",
      nombre: "El retoque de Mailo",
      resumenCorto: "Baño + retoque higiénico",
      descripcion:
        "Incluye todo lo de “El baño de Freyja” más retoques estratégicos en patitas y zona íntima.",
      precioDesde: "$22.000",
      preciosPorPeso: [
        { id: "0-5", etiqueta: "0 - 5 kg", precio: "$22.000" },
        { id: "6-10", etiqueta: "6 - 10 kg", precio: "$25.000" },
        { id: "11-15", etiqueta: "11 - 15 kg", precio: "$28.000" },
        { id: "16-20", etiqueta: "16 - 20 kg", precio: "$31.000" },
        { id: "21-25", etiqueta: "21 - 25 kg", precio: "$36.000" },
        { id: "26-30", etiqueta: "26 - 30 kg", precio: "$42.000" },
        { id: "31-35", etiqueta: "31 - 35 kg", precio: "$47.000" },
        { id: "36-40", etiqueta: "36 - 40 kg", precio: "$52.000" },
        { id: "41-45", etiqueta: "41 - 45 kg", precio: "$60.000" },
        { id: "46-mas", etiqueta: "46 kg o más", precio: "$65.000" },
      ],
    },
    {
      id: "glow-up-peludo",
      nombre: "El Glow Up peludo",
      resumenCorto: "Spa + corte completo",
      descripcion:
        "¡Cambio extremo! Sesión completa de spa, baño premium y corte personalizado adaptado a tu mascota.",
      precioDesde: "$25.000",
      destacado: true,
      preciosPorPeso: [
        { id: "0-5", etiqueta: "0 - 5 kg", precio: "$25.000" },
        { id: "6-10", etiqueta: "6 - 10 kg", precio: "$28.000" },
        { id: "11-15", etiqueta: "11 - 15 kg", precio: "$30.000" },
        { id: "16-20", etiqueta: "16 - 20 kg", precio: "$35.000" },
        { id: "21-25", etiqueta: "21 - 25 kg", precio: "$40.000" },
        { id: "26-30", etiqueta: "26 - 30 kg", precio: "$45.000" },
        { id: "31-35", etiqueta: "31 - 35 kg", precio: "$50.000" },
        { id: "36-40", etiqueta: "36 - 40 kg", precio: "$55.000" },
        { id: "41-45", etiqueta: "41 - 45 kg", precio: "$60.000" },
        { id: "46-mas", etiqueta: "46 kg o más", precio: "$65.000" },
      ],
    },
  ],

  notaPrecios:
    "*Precios DESDE. El valor final está sujeto a evaluación presencial según estado del pelaje, comportamiento o servicios extras.",

  /* ============== 6. CARRUSEL ANTES Y DESPUÉS ============== */
  carruselAntesDespues: {
    titulo: "Cambios con Amor en Mailo's",
    subtitulo: "Desliza para ver el antes y después de nuestros pacientes",
    casos: [
      {
        id: "caso-1",
        nombreMascota: "Paciente #1 · Corte y Spa",
        imagenAntes: perro1Antes,
        imagenDespues: perro1Despues,
      },
      {
        id: "caso-2",
        nombreMascota: "Paciente #2 · Mantención y Deslanado",
        imagenAntes: perro2Antes,
        imagenDespues: perro2Despues,
      },
      {
        id: "caso-3",
        nombreMascota: "Paciente #3 · Baño y Corte",
        imagenAntes: perro5Nuevo,
        imagenDespues: perro5Despues,
      },
      {
        id: "caso-4",
        nombreMascota: "Paciente #4 · Manto Esponjoso",
        imagenAntes: perro4Antes,
        imagenDespues: perro4Despues,
      },
    ],
  },

  /* ============== 7. CONFIGURACIÓN DE LA SECCIÓN AGENDAR ============== */
  agendar: {
    titulo: "Agenda tu Hora por WhatsApp",
    subtitulo:
      "Selecciona las opciones de tu peludito y te abriremos el chat con el mensaje listo para coordinar tu cupo.",
    preferenciasHorario: [
      { id: "manana", etiqueta: "Por la mañana" },
      { id: "tarde", etiqueta: "Por la tarde" },
      { id: "fin-de-semana", etiqueta: "Fin de semana" },
    ],
    requisitosProtocolo: [
      "Desparasitación interna y externa al día.",
      "Carnet de vacunas al día.",
      "Informar enfermedades cardíacas, neurológicas o respiratorias.",
    ],
    notaExtrasPresencial:
      "Nota: Servicios extras (nudos, manto apelmazado, deslanado o dificultad de manejo) son evaluados presencialmente por la peluquera al ingreso.",
    textoBotonWhatsApp: "Enviar Solicitud por WhatsApp",
  },

  /* ============== 8. CONTENIDO DE LA PÁGINA "/SOBRE-NOSOTROS" ============== */
  sobreNosotros: {
    tituloPagina: "Conoce la Historia de Mailo's",
    introduccion:
      "Más que estética, un espacio pensado desde la salud veterinaria y el respeto emocional y físico hacia cada mascota.",
    bloquesHistoria: [
      {
        id: "hist-catalina",
        etiqueta: "Quién te atiende",
        titulo: "Catalina Astudillo González",
        parrafos: [
          "Soy Técnico Veterinaria y Peluquera Canina. Mi enfoque laboral está orientado al bienestar físico y emocional de las mascotas, donde no sea solo lo estético o «bonito», sino también compatible con las necesidades reales de cada paciente y sus tutores.",
          "Por eso nuestro trato va siempre de la mano con el respeto, la educación, la compasión y el amor hacia toda nuestra clientela.",
        ],
        imagen: historiaCatalina,
        imagenAlt: "Catalina junto a Mailo y pacientes caninos atendidos con cariño",
        temaImagen: "navy",
      },
      {
        id: "hist-mailo",
        etiqueta: "Nuestro Origen",
        titulo: "¿Cómo nació Mailo's?",
        parrafos: [
          "Mailo's nació en inspiración de mi gato Mailo, quien me acompañó por 12 años y me enseñó el verdadero significado de amor y lealtad.",
          "Tras una larga batalla contra el cáncer, priorizamos su descanso y decidí partir con este emprendimiento para seguir ayudando a otros animales y mejorar su calidad de vida, honrando su memoria con su nombre, colores y energía.",
        ],
        imagen: historiaMailo,
        imagenAlt: "Retratos de Mailo, el gatito que inspiró el nombre y alma de la peluquería",
        temaImagen: "lavender",
      },
      {
        id: "hist-freyja",
        etiqueta: "Nuestra Compañera",
        titulo: "Freyja, otra fuente de inspiración",
        parrafos: [
          "Freyja es una pequeña gigante que adoptamos y que nos acompaña en este hermoso proceso.",
          "Juguetona, regalona, intensa y curiosa, nos brinda el cuidado y la energía diaria de esta aventura en constante crecimiento.",
        ],
        imagen: historiaFreyja,
        imagenAlt: "Fotos de Freyja, compañera perruna adoptada por Catalina",
        temaImagen: "navy",
      },
    ],
    pilaresTrabajo: [
      "Equipos aptos, higienizados y de calidad profesional para un trabajo seguro.",
      "Tiempos personalizados según el ritmo y tranquilidad de cada mascota (sin apuros ni estrés).",
      "Formación continua en dermatología, manejo respetuoso y estética canina.",
    ],
  },

  /* ============== 9. REDES SOCIALES Y FOOTER ============== */
  redesSociales: [
    {
      id: "red-ig",
      nombre: "Instagram",
      usuario: "@mailos_ccp",
      url: "https://www.instagram.com/mailos_ccp/",
      tipo: "instagram",
    },
    {
      id: "red-wa",
      nombre: "WhatsApp Directo",
      usuario: "+56 9 9840 9174",
      url: "https://wa.me/56998409174",
      tipo: "whatsapp",
    },
  ],

  footer: {
    fraseCierre: "¡Es importante que nos cuidemos entre todos!",
    anio: 2026,
    derechosTexto: "Mailo's Peluquería y Estética Canina · Hualpén, Biobío.",
  },
};
