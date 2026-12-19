/* ==========================================================================
   ISLA REACT: GALERÍA "ANTES Y DESPUÉS" ULTRA LIMPIA (ESTÉTICA STITCH)
   --------------------------------------------------------------------------
   - Franja celeste pastel suave (`bg-brand-secondary-soft/75`).
   - Tarjetas fotográficas redondeadas con sombra suave azulada, sin flechas,
     sin etiquetas sobre la foto y sin textos inferiores.
   - Deslizamiento táctil libre + avance automático cada 3 segundos.
   ========================================================================== */

import { useCallback, useEffect, useRef, useState } from "react";
import type { CasoAntesDespuesOptimizado } from "../types/business";

interface Props {
  titulo: string;
  subtitulo: string;
  casos: CasoAntesDespuesOptimizado[];
}

const SIZES_MITAD_CARRUSEL =
  "(max-width: 639px) 42vw, (max-width: 767px) 280px, 330px";

function obtenerIndiceMasCercano(pista: HTMLDivElement): number {
  const hijos = Array.from(pista.children) as HTMLElement[];
  if (hijos.length === 0) return 0;

  const centroVista = pista.scrollLeft + pista.clientWidth / 2;
  let mejorIndice = 0;
  let menorDistancia = Number.POSITIVE_INFINITY;

  hijos.forEach((elemento, idx) => {
    const centroElemento = elemento.offsetLeft + elemento.offsetWidth / 2;
    const distancia = Math.abs(centroElemento - centroVista);
    if (distancia < menorDistancia) {
      menorDistancia = distancia;
      mejorIndice = idx;
    }
  });

  return mejorIndice;
}

function CarouselBeforeAfter({ titulo, subtitulo, casos }: Props) {
  const pistaRef = useRef<HTMLDivElement | null>(null);
  const destinoPendienteRef = useRef<number | null>(null);
  const origenAutoRef = useRef<boolean>(false);
  const ultimoAsentadoRef = useRef<number>(0);

  const [indiceActivo, setIndiceActivo] = useState(0);
  const [anuncioAccesible, setAnuncioAccesible] = useState("");
  const [tocando, setTocando] = useState(false);

  const irADiapositiva = useCallback(
    (indiceSolicitado: number, esAutomatico = false) => {
      const pista = pistaRef.current;
      if (!pista || casos.length === 0) return;

      const indiceCircular =
        ((indiceSolicitado % casos.length) + casos.length) % casos.length;
      const elementoDestino = pista.children[indiceCircular] as
        | HTMLElement
        | undefined;
      if (!elementoDestino) return;

      const reducir = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      origenAutoRef.current = esAutomatico;
      destinoPendienteRef.current = indiceCircular;
      setIndiceActivo(indiceCircular);

      const scrollObjetivo =
        elementoDestino.offsetLeft -
        (pista.clientWidth - elementoDestino.offsetWidth) / 2;

      pista.scrollTo({
        left: Math.max(0, scrollObjetivo),
        behavior: reducir ? "auto" : "smooth",
      });

      if (reducir) {
        destinoPendienteRef.current = null;
        if (!esAutomatico && ultimoAsentadoRef.current !== indiceCircular) {
          ultimoAsentadoRef.current = indiceCircular;
          setAnuncioAccesible(
            `Imagen ${indiceCircular + 1} de ${casos.length}`,
          );
        }
      }
    },
    [casos.length],
  );

  useEffect(() => {
    const pista = pistaRef.current;
    if (!pista) return;

    let idAnimacion = 0;
    let temporizadorFinScroll: ReturnType<typeof setTimeout> | undefined;
    const soportaScrollEnd = "onscrollend" in window;

    const alAsentarScroll = () => {
      const fueAuto = origenAutoRef.current;
      origenAutoRef.current = false;
      destinoPendienteRef.current = null;

      const indiceFinal = obtenerIndiceMasCercano(pista);
      setIndiceActivo(indiceFinal);

      if (ultimoAsentadoRef.current !== indiceFinal) {
        ultimoAsentadoRef.current = indiceFinal;
        if (!fueAuto) {
          setAnuncioAccesible(`Imagen ${indiceFinal + 1} de ${casos.length}`);
        }
      }
    };

    const alDeslizar = () => {
      if (destinoPendienteRef.current === null) {
        cancelAnimationFrame(idAnimacion);
        idAnimacion = requestAnimationFrame(() => {
          const nuevoIndice = obtenerIndiceMasCercano(pista);
          setIndiceActivo((anterior) =>
            anterior === nuevoIndice ? anterior : nuevoIndice,
          );
        });
      }

      if (!soportaScrollEnd) {
        clearTimeout(temporizadorFinScroll);
        temporizadorFinScroll = setTimeout(alAsentarScroll, 150);
      }
    };

    pista.addEventListener("scroll", alDeslizar, { passive: true });
    if (soportaScrollEnd) {
      pista.addEventListener("scrollend", alAsentarScroll);
    }

    return () => {
      cancelAnimationFrame(idAnimacion);
      clearTimeout(temporizadorFinScroll);
      pista.removeEventListener("scroll", alDeslizar);
      if (soportaScrollEnd) {
        pista.removeEventListener("scrollend", alAsentarScroll);
      }
    };
  }, [casos.length]);

  useEffect(() => {
    if (casos.length <= 1 || tocando) {
      return;
    }

    const intervalo = window.setInterval(() => {
      if (document.hidden) return;
      const pista = pistaRef.current;
      const actual = pista ? obtenerIndiceMasCercano(pista) : indiceActivo;
      irADiapositiva(actual + 1, true);
    }, 3000);

    return () => window.clearInterval(intervalo);
  }, [casos.length, indiceActivo, irADiapositiva, tocando]);

  if (casos.length === 0) {
    return null;
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label={titulo}
      onTouchStart={() => setTocando(true)}
      onTouchEnd={() => setTocando(false)}
      onTouchCancel={() => setTocando(false)}
      className="w-full py-8 sm:py-12"
    >
      <div className="mx-auto max-w-5xl">
        {/* Encabezado centrado estilo Stitch */}
        <div className="mb-4 px-4 text-center sm:mb-6 sm:px-6">
          <h2 className="font-display heading-section font-extrabold tracking-tight text-brand-primary">
            {titulo}
          </h2>
          <p className="font-subtitle mt-1.5 text-sm font-semibold text-text-muted sm:text-base">
            {subtitulo}
          </p>
        </div>

        {/* Carrusel Horizontal Libre de Textos y Botones */}
        <div
          ref={pistaRef}
          role="region"
          tabIndex={0}
          aria-label="Galería deslizable de pacientes antes y después"
          className="carousel-track flex touch-manipulation gap-4 overflow-x-auto px-4 py-3 [scrollbar-width:none] sm:gap-6 sm:px-8 [&::-webkit-scrollbar]:hidden"
        >
          {casos.map((caso, indice) => (
            <div
              key={caso.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${indice + 1} de ${casos.length}`}
              className="w-[84vw] max-w-[420px] shrink-0 snap-center overflow-hidden rounded-3xl bg-surface-card shadow-soft sm:max-w-[560px] md:max-w-[660px]"
            >
              <div className="grid aspect-8/5 w-full grid-cols-2 gap-0 bg-brand-secondary-soft">
                <div className="relative h-full w-full overflow-hidden">
                  <picture className="block h-full w-full">
                    <source
                      type="image/avif"
                      srcSet={caso.antes.avifSrcSet}
                      sizes={SIZES_MITAD_CARRUSEL}
                    />
                    <source
                      type="image/webp"
                      srcSet={caso.antes.webpSrcSet}
                      sizes={SIZES_MITAD_CARRUSEL}
                    />
                    <img
                      src={caso.antes.src}
                      alt={`Antes: ${caso.nombreMascota}`}
                      width={caso.antes.width}
                      height={caso.antes.height}
                      loading={indice === 0 ? undefined : "lazy"}
                      fetchPriority={indice === 0 ? "high" : "low"}
                      decoding={indice === 0 ? "sync" : "async"}
                      className="h-full w-full object-cover object-right select-none"
                    />
                  </picture>
                </div>
                <div className="relative h-full w-full overflow-hidden">
                  <picture className="block h-full w-full">
                    <source
                      type="image/avif"
                      srcSet={caso.despues.avifSrcSet}
                      sizes={SIZES_MITAD_CARRUSEL}
                    />
                    <source
                      type="image/webp"
                      srcSet={caso.despues.webpSrcSet}
                      sizes={SIZES_MITAD_CARRUSEL}
                    />
                    <img
                      src={caso.despues.src}
                      alt={`Después: ${caso.nombreMascota}`}
                      width={caso.despues.width}
                      height={caso.despues.height}
                      loading={indice === 0 ? undefined : "lazy"}
                      fetchPriority={indice === 0 ? "high" : "low"}
                      decoding={indice === 0 ? "sync" : "async"}
                      className="h-full w-full object-cover object-left select-none"
                    />
                  </picture>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {anuncioAccesible}
        </p>

        {/* Puntos indicadores discretos estilo Stitch */}
        <div className="mt-2 flex items-center justify-center">
          <nav
            aria-label="Elegir imagen de la galería"
            className="flex items-center"
          >
            {casos.map((caso, indice) => {
              const esActivo = indice === indiceActivo;
              return (
                <button
                  key={caso.id}
                  type="button"
                  onClick={() => irADiapositiva(indice, false)}
                  aria-label={`Ver imagen ${indice + 1} de ${casos.length}`}
                  aria-current={esActivo ? "true" : undefined}
                  className="inline-flex min-h-11 min-w-11 cursor-pointer touch-manipulation items-center justify-center p-1"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-200 ${
                      esActivo
                        ? "w-6 bg-brand-primary"
                        : "w-1.5 bg-brand-secondary hover:bg-brand-primary/50"
                    }`}
                  />
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </section>
  );
}

export default CarouselBeforeAfter;
