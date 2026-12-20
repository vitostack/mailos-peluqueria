/* ==========================================================================
   ISLA REACT: CONFIGURADOR BOUTIQUE POR WHATSAPP (ESTÉTICA STITCH)
   --------------------------------------------------------------------------
   - Revelado progresivo paso a paso: todos los títulos de los 5 pasos son
     visibles de inicio, pero solo las opciones del Paso 1 están desplegadas
     (todas desmarcadas y con el resumen en $0). Al seleccionar una opción en
     un paso, se despliegan las opciones del paso siguiente.
   - Píldoras completamente redondeadas (`rounded-full`) para tramos de peso,
     jornadas, campos de texto y botón verde de conversión.
   - Etiqueta flotante coral "★ Favorito" en el servicio destacado.
   - Tarjeta blanca limpia de "Resumen de tu solicitud" + contenedor celeste
     con burbuja simulada de WhatsApp (`#DCF8C6`) y doble check celeste.
   ========================================================================== */

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type SyntheticEvent,
} from "react";
import {
  AlertCircle,
  CalendarDays,
  CheckCheck,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  MessageCircle,
  Star,
  Sun,
  Sunrise,
  Zap,
} from "lucide-react";
import type { OpcionSelector, ServicioPeluqueria } from "../types/business";
import {
  construirEnlaceWhatsApp,
  construirTextoMensajeWhatsApp,
} from "../utils/whatsapp";

interface Props {
  nombreNegocio: string;
  telefonoWhatsApp: string;
  titulo: string;
  subtitulo: string;
  servicios: ServicioPeluqueria[];
  notaPrecios: string;
  resumenHorario?: string;
  preferenciasHorario: OpcionSelector[];
  requisitosProtocolo: string[];
  notaExtrasPresencial: string;
  textoBotonWhatsApp: string;
}

const MSG_ERROR_SERVICIO =
  "Selecciona un servicio en el paso 1 para continuar.";
const MSG_ERROR_PESO =
  "Selecciona el tramo de peso aproximado de tu perrito/a.";
const MSG_ERROR_HORARIO =
  "Selecciona tu jornada de preferencia para continuar.";
const MSG_ERROR_TUTOR =
  "Ingresa tu nombre para identificar tu reserva en WhatsApp.";
const MSG_ERROR_MASCOTA =
  "Ingresa el nombre de tu perrito/a para preparar su atención.";
const MSG_ERROR_PROTOCOLO =
  "Confirma por favor que tu mascota cuenta con sus vacunas y desparasitación al día antes de enviar.";

function IconoJornada({ id, activo }: { id: string; activo: boolean }) {
  const claseColor = activo ? "text-white" : "text-text-muted";
  if (id === "manana") {
    return (
      <Sunrise
        className={`h-4 w-4 shrink-0 ${claseColor}`}
        aria-hidden="true"
      />
    );
  }
  if (id === "tarde") {
    return (
      <Sun className={`h-4 w-4 shrink-0 ${claseColor}`} aria-hidden="true" />
    );
  }
  if (id === "sabado" || id === "fin-de-semana") {
    return (
      <CalendarDays
        className={`h-4 w-4 shrink-0 ${claseColor}`}
        aria-hidden="true"
      />
    );
  }
  return (
    <Zap className={`h-4 w-4 shrink-0 ${claseColor}`} aria-hidden="true" />
  );
}

function BookingBuilder({
  nombreNegocio,
  telefonoWhatsApp,
  titulo,
  subtitulo,
  servicios,
  notaPrecios,
  resumenHorario,
  preferenciasHorario,
  requisitosProtocolo,
  notaExtrasPresencial,
  textoBotonWhatsApp,
}: Props) {
  const [servicioIdActivo, setServicioIdActivo] = useState<string>("");
  const [tramoPesoId, setTramoPesoId] = useState<string>("");
  const [horarioId, setHorarioId] = useState<string>("");
  const [nombreTutor, setNombreTutor] = useState<string>("");
  const [nombreMascota, setNombreMascota] = useState<string>("");
  const [condicionSalud, setCondicionSalud] = useState<string>("");
  const [confirmaProtocolo, setConfirmaProtocolo] = useState<boolean>(false);
  const [paso5Desbloqueado, setPaso5Desbloqueado] = useState<boolean>(false);

  const [tutorEditado, setTutorEditado] = useState<boolean>(false);
  const [mascotaEditada, setMascotaEditada] = useState<boolean>(false);
  const [errorServicio, setErrorServicio] = useState<string>("");
  const [errorPeso, setErrorPeso] = useState<string>("");
  const [errorHorario, setErrorHorario] = useState<string>("");
  const [errorTutor, setErrorTutor] = useState<string>("");
  const [errorMascota, setErrorMascota] = useState<string>("");
  const [errorProtocolo, setErrorProtocolo] = useState<string>("");
  const [anuncioAccesible, setAnuncioAccesible] = useState<string>("");
  const [enlaceConfirmacion, setEnlaceConfirmacion] = useState<string>("");

  const primerServicioRef = useRef<HTMLInputElement | null>(null);
  const primerPesoRef = useRef<HTMLInputElement | null>(null);
  const primerHorarioRef = useRef<HTMLInputElement | null>(null);
  const campoTutorRef = useRef<HTMLInputElement | null>(null);
  const campoMascotaRef = useRef<HTMLInputElement | null>(null);
  const campoSaludRef = useRef<HTMLTextAreaElement | null>(null);
  const checkboxProtocoloRef = useRef<HTMLInputElement | null>(null);
  const ultimoFinComposicionRef = useRef<number | null>(null);
  const temporizadorAnuncioRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  useEffect(() => {
    return () => {
      if (temporizadorAnuncioRef.current) {
        clearTimeout(temporizadorAnuncioRef.current);
      }
    };
  }, []);

  const anunciarConRetraso = (mensaje: string) => {
    if (temporizadorAnuncioRef.current) {
      clearTimeout(temporizadorAnuncioRef.current);
    }
    setAnuncioAccesible("");
    temporizadorAnuncioRef.current = setTimeout(() => {
      setAnuncioAccesible(mensaje);
    }, 450);
  };

  const manejarEnterSiguiente = (
    evento: KeyboardEvent<HTMLInputElement>,
    valorActual: string,
    marcarEditado: (valor: boolean) => void,
    establecerError: (mensaje: string) => void,
    etiquetaCampo: string,
    mensajeError: string,
    siguienteElemento: HTMLElement | null,
  ) => {
    if (evento.key !== "Enter") return;
    if (
      evento.nativeEvent.isComposing ||
      (ultimoFinComposicionRef.current !== null &&
        Math.abs(evento.timeStamp - ultimoFinComposicionRef.current) < 50)
    ) {
      return;
    }

    evento.preventDefault();
    if (valorActual.trim().length === 0) {
      marcarEditado(true);
      establecerError(mensajeError);
      anunciarConRetraso(`${etiquetaCampo}: ${mensajeError}`);
      return;
    }

    siguienteElemento?.focus();
  };

  const servicioActual = servicios.find((s) => s.id === servicioIdActivo);
  const totalTramosPeso = servicioActual?.preciosPorPeso.length ?? 0;
  const tramoPesoActual = servicioActual?.preciosPorPeso.find(
    (t) => t.id === tramoPesoId,
  );
  const horarioActual = preferenciasHorario.find((h) => h.id === horarioId);

  const paso2Visible = Boolean(servicioActual);
  const paso3Visible = paso2Visible && Boolean(tramoPesoActual);
  const paso4Visible = paso3Visible && Boolean(horarioActual);
  const paso5Visible =
    paso4Visible &&
    (paso5Desbloqueado ||
      (nombreTutor.trim().length > 0 && nombreMascota.trim().length > 0));

  const textoJornadaCompleta = horarioActual
    ? `${horarioActual.etiqueta}${horarioActual.detalle ? ` (${horarioActual.detalle})` : ""}`
    : "";

  const precioReferencialActual =
    tramoPesoActual?.precio ?? servicioActual?.precioDesde ?? "$0";

  const textoValorEstimado = tramoPesoActual
    ? `Desde ${tramoPesoActual.precio}`
    : servicioActual
      ? `Desde ${servicioActual.precioDesde}`
      : "$0";

  const datosReserva = {
    nombreNegocio,
    nombreTutor,
    nombreMascota,
    servicioNombre: servicioActual?.nombre ?? "",
    tramoPesoEtiqueta: tramoPesoActual?.etiqueta ?? "",
    precioReferencial: precioReferencialActual,
    preferenciaHorario: textoJornadaCompleta,
    condicionSalud,
  };

  const vistaPreviaMensaje = construirTextoMensajeWhatsApp(datosReserva);

  const manejarEnvioFormulario = (evento: SyntheticEvent<HTMLFormElement>) => {
    evento.preventDefault();

    if (!servicioActual) {
      setErrorServicio(MSG_ERROR_SERVICIO);
      setEnlaceConfirmacion("");
      anunciarConRetraso(MSG_ERROR_SERVICIO);
      primerServicioRef.current?.focus();
      return;
    }

    if (!tramoPesoActual) {
      setErrorPeso(MSG_ERROR_PESO);
      setEnlaceConfirmacion("");
      anunciarConRetraso(MSG_ERROR_PESO);
      primerPesoRef.current?.focus();
      return;
    }

    if (!horarioActual) {
      setErrorHorario(MSG_ERROR_HORARIO);
      setEnlaceConfirmacion("");
      anunciarConRetraso(MSG_ERROR_HORARIO);
      primerHorarioRef.current?.focus();
      return;
    }

    const tutorInvalido = nombreTutor.trim().length === 0;
    const mascotaInvalida = nombreMascota.trim().length === 0;
    const protocoloInvalido = !confirmaProtocolo;

    setErrorTutor(tutorInvalido ? MSG_ERROR_TUTOR : "");
    setErrorMascota(mascotaInvalida ? MSG_ERROR_MASCOTA : "");
    setErrorProtocolo(
      !tutorInvalido && !mascotaInvalida && protocoloInvalido
        ? MSG_ERROR_PROTOCOLO
        : "",
    );

    if (tutorInvalido) {
      setEnlaceConfirmacion("");
      anunciarConRetraso(`Tu nombre: ${MSG_ERROR_TUTOR}`);
      campoTutorRef.current?.focus();
      return;
    }

    if (mascotaInvalida) {
      setEnlaceConfirmacion("");
      anunciarConRetraso(`Nombre de tu mascota: ${MSG_ERROR_MASCOTA}`);
      campoMascotaRef.current?.focus();
      return;
    }

    if (protocoloInvalido) {
      setEnlaceConfirmacion("");
      anunciarConRetraso(MSG_ERROR_PROTOCOLO);
      checkboxProtocoloRef.current?.focus();
      return;
    }

    const urlWhatsApp = construirEnlaceWhatsApp(telefonoWhatsApp, datosReserva);
    setEnlaceConfirmacion(urlWhatsApp);

    const esDispositivoTactil = window.matchMedia("(pointer: coarse)").matches;
    if (esDispositivoTactil) {
      window.location.assign(urlWhatsApp);
      return;
    }

    // Con `noopener`, el estándar HTML exige retornar `null` aunque la pestaña se
    // haya abierto con éxito; el bloque `enlaceConfirmacion` cubre bloqueadores de popups.
    window.open(urlWhatsApp, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="agendar" className="py-10 sm:py-16">
      <div className="mx-auto max-w-lg px-4 sm:px-6 lg:max-w-5xl">
        {/* Encabezado centrado estilo Stitch */}
        <div className="mx-auto mb-8 max-w-xl text-center sm:mb-10">
          <h2 className="font-display heading-section font-extrabold tracking-tight text-brand-primary">
            {titulo}
          </h2>
          <p className="font-subtitle mt-1.5 text-sm font-semibold text-text-muted sm:text-base">
            {subtitulo}
          </p>
        </div>

        <form
          onSubmit={manejarEnvioFormulario}
          noValidate
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10"
        >
          {/* ==============================================================
              COLUMNA IZQUIERDA: LOS 5 PASOS PROGRESIVOS DEL CONFIGURADOR
              ============================================================== */}
          <div className="space-y-6 lg:col-span-7">
            {/* PASO 1: SELECCIONA EL SERVICIO */}
            <fieldset className="space-y-3">
              <legend className="font-label flex items-center gap-2.5 text-base font-bold text-brand-primary">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-primary text-xs font-bold text-white">
                  1
                </span>
                <span>Selecciona el servicio</span>
              </legend>

              <p className="pt-1 text-xs italic leading-relaxed text-text-muted">
                {notaExtrasPresencial}
              </p>

              <div className="flex flex-col gap-3.5">
                {servicios.map((servicio, idx) => {
                  const seleccionado = servicio.id === servicioActual?.id;
                  const inputId = `servicio-${servicio.id}`;

                  return (
                    <label
                      key={servicio.id}
                      htmlFor={inputId}
                      className={`btn-tactile relative flex cursor-pointer items-start gap-3.5 rounded-2xl border bg-surface-card p-4 transition-all ${
                        seleccionado
                          ? "border-brand-primary shadow-card ring-1 ring-brand-primary"
                          : "border-brand-secondary/40 shadow-soft hover:border-brand-secondary"
                      }`}
                    >
                      {servicio.destacado && (
                        <span className="font-label absolute -top-2.5 right-4 inline-flex items-center gap-1 rounded-full bg-brand-accent-strong px-2.5 py-0.5 text-[0.6875rem] font-bold text-white shadow-xs">
                          <Star
                            className="h-3 w-3 fill-current"
                            aria-hidden="true"
                          />
                          <span>Favorito</span>
                        </span>
                      )}

                      <input
                        ref={idx === 0 ? primerServicioRef : undefined}
                        id={inputId}
                        type="radio"
                        name="servicio"
                        value={servicio.id}
                        checked={seleccionado}
                        aria-invalid={errorServicio ? "true" : "false"}
                        aria-describedby={
                          errorServicio ? "error-servicio" : undefined
                        }
                        onChange={() => {
                          setServicioIdActivo(servicio.id);
                          setErrorServicio("");
                          if (enlaceConfirmacion) setEnlaceConfirmacion("");
                        }}
                        className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-brand-primary"
                      />

                      <div className="min-w-0 flex-1">
                        <span className="font-label block text-sm font-extrabold text-brand-primary sm:text-base">
                          {servicio.nombre}
                        </span>
                        <p className="mt-0.5 text-xs leading-relaxed text-text-main/75 sm:text-sm">
                          {servicio.descripcion}
                        </p>
                        <span
                          className={`font-label mt-1.5 inline-block text-xs font-extrabold ${
                            seleccionado
                              ? "text-brand-primary"
                              : "text-text-muted"
                          }`}
                        >
                          Desde {servicio.precioDesde}
                        </span>
                      </div>
                    </label>
                  );
                })}
              </div>

              {errorServicio && (
                <p
                  id="error-servicio"
                  className="flex items-center gap-2 rounded-2xl bg-red-50 px-4 py-3 text-xs font-bold text-red-800 ring-1 ring-red-200"
                >
                  <AlertCircle
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{errorServicio}</span>
                </p>
              )}
            </fieldset>

            {/* PASO 2: PESO APROXIMADO (CHIPS PÍLDORA) */}
            <div className="border-t border-brand-secondary/35 pt-5">
              <fieldset disabled={!paso2Visible} className="space-y-3">
                <legend
                  className={`font-label flex items-center gap-2.5 text-base font-bold transition-colors ${
                    paso2Visible
                      ? "text-brand-primary"
                      : "text-brand-primary/50"
                  }`}
                >
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                      paso2Visible
                        ? "bg-brand-primary text-white"
                        : "bg-brand-secondary/45 text-brand-primary/60"
                    }`}
                  >
                    2
                  </span>
                  <span>Peso aproximado de tu perrito/a</span>
                </legend>

                {paso2Visible && servicioActual && (
                  <div className="step-reveal space-y-3 pt-1">
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {servicioActual.preciosPorPeso.map((tramo, idx) => {
                        const pesoActivo = tramo.id === tramoPesoActual?.id;
                        const pesoInputId = `peso-${tramo.id}`;
                        const esUltimoImparEnMovil =
                          totalTramosPeso % 2 === 1 &&
                          idx === totalTramosPeso - 1;

                        return (
                          <div
                            key={tramo.id}
                            className={
                              esUltimoImparEnMovil
                                ? "col-span-2 sm:col-span-1"
                                : ""
                            }
                          >
                            <input
                              ref={idx === 0 ? primerPesoRef : undefined}
                              type="radio"
                              id={pesoInputId}
                              name="tramoPeso"
                              value={tramo.id}
                              checked={pesoActivo}
                              aria-invalid={errorPeso ? "true" : "false"}
                              aria-describedby={
                                errorPeso ? "error-peso" : undefined
                              }
                              onChange={() => {
                                setTramoPesoId(tramo.id);
                                setErrorPeso("");
                                if (enlaceConfirmacion) {
                                  setEnlaceConfirmacion("");
                                }
                              }}
                              className="peer sr-only"
                            />
                            <label
                              htmlFor={pesoInputId}
                              className={`btn-tactile font-label flex min-h-11 w-full cursor-pointer items-center justify-center rounded-full border px-3.5 py-2 text-center text-xs peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-primary ${
                                pesoActivo
                                  ? "border-brand-primary bg-brand-primary font-bold text-white shadow-md"
                                  : "border-brand-secondary/50 bg-surface-card font-semibold text-brand-primary shadow-2xs hover:bg-brand-secondary-soft"
                              }`}
                            >
                              <span>
                                {tramo.etiqueta} · {tramo.precio}
                              </span>
                            </label>
                          </div>
                        );
                      })}
                    </div>

                    {errorPeso && (
                      <p
                        id="error-peso"
                        className="flex items-center gap-2 rounded-2xl bg-red-50 px-4 py-3 text-xs font-bold text-red-800 ring-1 ring-red-200"
                      >
                        <AlertCircle
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errorPeso}</span>
                      </p>
                    )}
                  </div>
                )}
              </fieldset>
            </div>

            {/* PASO 3: JORNADA DE PREFERENCIA (PÍLDORAS COMPLETAS) */}
            <div className="border-t border-brand-secondary/35 pt-5">
              <fieldset disabled={!paso3Visible} className="space-y-2.5">
                <legend
                  className={`font-label flex items-center gap-2.5 text-base font-bold transition-colors ${
                    paso3Visible
                      ? "text-brand-primary"
                      : "text-brand-primary/50"
                  }`}
                >
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                      paso3Visible
                        ? "bg-brand-primary text-white"
                        : "bg-brand-secondary/45 text-brand-primary/60"
                    }`}
                  >
                    3
                  </span>
                  <span>Jornada de preferencia</span>
                </legend>

                {paso3Visible && (
                  <div className="step-reveal space-y-2.5 pt-1">
                    {resumenHorario && (
                      <p className="text-xs font-semibold text-text-muted sm:text-sm">
                        Horario de atención: {resumenHorario} (Sujeto a
                        disponibilidad confirmar vía WhatsApp)
                      </p>
                    )}

                    <div className="flex flex-col gap-2.5 pt-0.5">
                      {preferenciasHorario.map((opcion, idx) => {
                        const activo = opcion.id === horarioActual?.id;
                        const radioId = `horario-${opcion.id}`;
                        const etiquetaCompleta = `${opcion.etiqueta}${
                          opcion.detalle ? ` (${opcion.detalle})` : ""
                        }`;

                        return (
                          <div key={opcion.id}>
                            <input
                              ref={idx === 0 ? primerHorarioRef : undefined}
                              type="radio"
                              id={radioId}
                              name="preferenciaHorario"
                              value={opcion.id}
                              checked={activo}
                              aria-invalid={errorHorario ? "true" : "false"}
                              aria-describedby={
                                errorHorario ? "error-horario" : undefined
                              }
                              onChange={() => {
                                setHorarioId(opcion.id);
                                setErrorHorario("");
                                if (enlaceConfirmacion) {
                                  setEnlaceConfirmacion("");
                                }
                              }}
                              className="peer sr-only"
                            />
                            <label
                              htmlFor={radioId}
                              className={`btn-tactile font-label flex min-h-11.5 w-full cursor-pointer items-center justify-between gap-2 rounded-full border px-4 py-2.5 text-xs sm:text-sm peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-primary ${
                                activo
                                  ? "border-brand-primary bg-brand-primary font-bold text-white shadow-md"
                                  : "border-brand-secondary/45 bg-surface-card font-semibold text-brand-primary shadow-2xs hover:bg-brand-secondary-soft"
                              }`}
                            >
                              <span>{etiquetaCompleta}</span>
                              <IconoJornada id={opcion.id} activo={activo} />
                            </label>
                          </div>
                        );
                      })}
                    </div>

                    {errorHorario && (
                      <p
                        id="error-horario"
                        className="flex items-center gap-2 rounded-2xl bg-red-50 px-4 py-3 text-xs font-bold text-red-800 ring-1 ring-red-200"
                      >
                        <AlertCircle
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errorHorario}</span>
                      </p>
                    )}
                  </div>
                )}
              </fieldset>
            </div>

            {/* PASO 4: DATOS PARA LA FICHA (INPUTS PÍLDORA) */}
            <div className="border-t border-brand-secondary/35 pt-5">
              <fieldset disabled={!paso4Visible} className="space-y-3.5">
                <legend
                  className={`font-label flex items-center gap-2.5 text-base font-bold transition-colors ${
                    paso4Visible
                      ? "text-brand-primary"
                      : "text-brand-primary/50"
                  }`}
                >
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                      paso4Visible
                        ? "bg-brand-primary text-white"
                        : "bg-brand-secondary/45 text-brand-primary/60"
                    }`}
                  >
                    4
                  </span>
                  <span>Datos para la ficha</span>
                </legend>

                {paso4Visible && (
                  <div className="step-reveal grid grid-cols-1 gap-3.5 pt-1 sm:grid-cols-2">
                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor="campo-tutor"
                        className="font-label ml-1 text-xs font-bold text-brand-primary"
                      >
                        Tu nombre (Tutor/a){" "}
                        <span
                          aria-hidden="true"
                          className="text-brand-accent-strong"
                        >
                          *
                        </span>
                      </label>
                      <input
                        ref={campoTutorRef}
                        id="campo-tutor"
                        name="nombreTutor"
                        type="text"
                        required
                        maxLength={80}
                        autoComplete="name"
                        enterKeyHint="next"
                        aria-invalid={errorTutor ? "true" : "false"}
                        aria-describedby={
                          errorTutor ? "error-tutor" : undefined
                        }
                        value={nombreTutor}
                        onChange={(e) => {
                          const valor = e.target.value;
                          setNombreTutor(valor);
                          setTutorEditado(true);
                          if (
                            valor.trim().length > 0 &&
                            nombreMascota.trim().length > 0
                          ) {
                            setPaso5Desbloqueado(true);
                          }
                          if (enlaceConfirmacion) setEnlaceConfirmacion("");
                          if (errorTutor && valor.trim().length > 0) {
                            setErrorTutor("");
                          }
                        }}
                        onCompositionEnd={(e) => {
                          ultimoFinComposicionRef.current = e.timeStamp;
                        }}
                        onKeyDown={(e) =>
                          manejarEnterSiguiente(
                            e,
                            nombreTutor,
                            setTutorEditado,
                            setErrorTutor,
                            "Tu nombre",
                            MSG_ERROR_TUTOR,
                            campoMascotaRef.current,
                          )
                        }
                        onBlur={() => {
                          if (tutorEditado && nombreTutor.trim().length === 0) {
                            setErrorTutor(MSG_ERROR_TUTOR);
                            anunciarConRetraso(
                              `Tu nombre: ${MSG_ERROR_TUTOR}`,
                            );
                          }
                        }}
                        placeholder="Ej. Valentina Castro"
                        className={`min-h-12 w-full rounded-full border bg-surface-card px-4 py-2.5 text-base text-text-main shadow-2xs placeholder:text-text-muted/85 focus:bg-brand-secondary-soft/40 ${
                          errorTutor
                            ? "border-red-500 bg-red-50/40 focus:border-red-600"
                            : "border-brand-secondary/55 focus:border-brand-primary"
                        }`}
                      />
                      {errorTutor && (
                        <p
                          id="error-tutor"
                          className="mt-0.5 flex items-center gap-1.5 px-2 text-xs font-bold text-red-800"
                        >
                          <AlertCircle
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errorTutor}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor="campo-mascota"
                        className="font-label ml-1 text-xs font-bold text-brand-primary"
                      >
                        Nombre de tu mascota{" "}
                        <span
                          aria-hidden="true"
                          className="text-brand-accent-strong"
                        >
                          *
                        </span>
                      </label>
                      <input
                        ref={campoMascotaRef}
                        id="campo-mascota"
                        name="nombreMascota"
                        type="text"
                        required
                        maxLength={60}
                        enterKeyHint="next"
                        aria-invalid={errorMascota ? "true" : "false"}
                        aria-describedby={
                          errorMascota ? "error-mascota" : undefined
                        }
                        value={nombreMascota}
                        onChange={(e) => {
                          const valor = e.target.value;
                          setNombreMascota(valor);
                          setMascotaEditada(true);
                          if (
                            nombreTutor.trim().length > 0 &&
                            valor.trim().length > 0
                          ) {
                            setPaso5Desbloqueado(true);
                          }
                          if (enlaceConfirmacion) setEnlaceConfirmacion("");
                          if (errorMascota && valor.trim().length > 0) {
                            setErrorMascota("");
                          }
                        }}
                        onCompositionEnd={(e) => {
                          ultimoFinComposicionRef.current = e.timeStamp;
                        }}
                        onKeyDown={(e) =>
                          manejarEnterSiguiente(
                            e,
                            nombreMascota,
                            setMascotaEditada,
                            setErrorMascota,
                            "Nombre de tu mascota",
                            MSG_ERROR_MASCOTA,
                            campoSaludRef.current,
                          )
                        }
                        onBlur={() => {
                          if (
                            mascotaEditada &&
                            nombreMascota.trim().length === 0
                          ) {
                            setErrorMascota(MSG_ERROR_MASCOTA);
                            anunciarConRetraso(
                              `Nombre de tu mascota: ${MSG_ERROR_MASCOTA}`,
                            );
                          }
                        }}
                        placeholder="Ej. Mailo"
                        className={`min-h-12 w-full rounded-full border bg-surface-card px-4 py-2.5 text-base text-text-main shadow-2xs placeholder:text-text-muted/85 focus:bg-brand-secondary-soft/40 ${
                          errorMascota
                            ? "border-red-500 bg-red-50/40 focus:border-red-600"
                            : "border-brand-secondary/55 focus:border-brand-primary"
                        }`}
                      />
                      {errorMascota && (
                        <p
                          id="error-mascota"
                          className="mt-0.5 flex items-center gap-1.5 px-2 text-xs font-bold text-red-800"
                        >
                          <AlertCircle
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errorMascota}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-1 sm:col-span-2">
                      <label
                        htmlFor="campo-salud"
                        className="font-label ml-1 text-xs font-semibold text-text-muted"
                      >
                        ¿Alguna condición cardíaca, neurológica o respiratoria a
                        informar? (Opcional)
                      </label>
                      <textarea
                        ref={campoSaludRef}
                        id="campo-salud"
                        name="condicionSalud"
                        rows={2}
                        maxLength={280}
                        value={condicionSalud}
                        onChange={(e) => {
                          setCondicionSalud(e.target.value);
                          if (enlaceConfirmacion) setEnlaceConfirmacion("");
                        }}
                        placeholder="Déjalo en blanco si está sanito/a, o indícalo aquí."
                        className="w-full resize-y rounded-2xl border border-brand-secondary/55 bg-surface-card px-4 py-3 text-base text-text-main shadow-2xs placeholder:text-text-muted/85 focus:border-brand-primary focus:bg-brand-secondary-soft/40"
                      />
                    </div>
                  </div>
                )}
              </fieldset>
            </div>

            {/* PASO 5: PROTOCOLO DE INGRESO MAILO'S */}
            <div className="border-t border-brand-secondary/35 pt-5">
              <fieldset disabled={!paso5Visible} className="space-y-3">
                <legend
                  className={`font-label flex items-center gap-2.5 text-base font-bold transition-colors ${
                    paso5Visible
                      ? "text-brand-primary"
                      : "text-brand-primary/50"
                  }`}
                >
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                      paso5Visible
                        ? "bg-brand-primary text-white"
                        : "bg-brand-secondary/45 text-brand-primary/60"
                    }`}
                  >
                    5
                  </span>
                  <span>Protocolo de Ingreso Mailo&apos;s</span>
                </legend>

                {paso5Visible && (
                  <div className="step-reveal space-y-3 pt-1">
                    <div className="space-y-2.5 rounded-2xl border border-brand-secondary/35 bg-brand-secondary-soft p-4 shadow-2xs">
                      {requisitosProtocolo.map((requisito) => (
                        <div
                          key={requisito}
                          className="flex items-start gap-2.5"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary"
                            aria-hidden="true"
                          />
                          <span className="text-xs font-semibold text-text-main sm:text-sm">
                            {requisito}
                          </span>
                        </div>
                      ))}
                    </div>

                    <label
                      htmlFor="check-protocolo"
                      className="flex cursor-pointer items-start gap-3 rounded-2xl p-2 select-none"
                    >
                      <input
                        ref={checkboxProtocoloRef}
                        id="check-protocolo"
                        name="confirmaProtocolo"
                        type="checkbox"
                        required
                        aria-invalid={errorProtocolo ? "true" : "false"}
                        aria-describedby={
                          errorProtocolo ? "error-protocolo" : undefined
                        }
                        checked={confirmaProtocolo}
                        onChange={(e) => {
                          setConfirmaProtocolo(e.target.checked);
                          if (e.target.checked) {
                            setErrorProtocolo("");
                          }
                        }}
                        className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded accent-brand-primary"
                      />
                      <span className="font-label text-xs font-bold leading-relaxed text-brand-primary sm:text-sm">
                        Confirmo que mi mascota cuenta con sus vacunas y
                        desparasitación al día{" "}
                        <span
                          aria-hidden="true"
                          className="text-brand-accent-strong"
                        >
                          *
                        </span>
                      </span>
                    </label>

                    {errorProtocolo && (
                      <p
                        id="error-protocolo"
                        className="flex items-center gap-2 rounded-2xl bg-red-50 px-4 py-3 text-xs font-bold text-red-800 ring-1 ring-red-200"
                      >
                        <AlertCircle
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errorProtocolo}</span>
                      </p>
                    )}
                  </div>
                )}
              </fieldset>
            </div>

            <p className="sr-only" role="status" aria-live="polite">
              {anuncioAccesible}
            </p>
          </div>

          {/* ==============================================================
              COLUMNA DERECHA: RESUMEN BOUTIQUE + BURBUJA WHATSAPP + CTA
              ============================================================== */}
          <div className="space-y-4 lg:sticky lg:top-24 lg:col-span-5">
            {/* Tarjeta Resumen Boutique (blanca y limpia, estilo Stitch) */}
            <div className="rounded-3xl border border-brand-primary-light bg-surface-card p-5 shadow-card sm:p-6">
              <div className="flex items-center justify-between border-b border-brand-secondary-soft pb-3">
                <h3 className="font-label text-base font-extrabold text-brand-primary">
                  Resumen de tu solicitud
                </h3>
                <ClipboardList
                  className="h-5 w-5 text-text-muted"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-3.5 space-y-2 text-xs sm:text-sm">
                <div className="flex items-start justify-between gap-3">
                  <span className="text-text-muted">Servicio:</span>
                  <span
                    className={`font-label text-end font-bold ${
                      servicioActual
                        ? "text-brand-primary"
                        : "text-text-muted"
                    }`}
                  >
                    {servicioActual
                      ? `${servicioActual.nombre} (${servicioActual.resumenCorto})`
                      : "Sin seleccionar"}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-text-muted">Tramo:</span>
                  <span
                    className={`font-label font-bold ${
                      tramoPesoActual
                        ? "text-brand-primary"
                        : "text-text-muted"
                    }`}
                  >
                    {tramoPesoActual
                      ? tramoPesoActual.etiqueta
                      : "Sin seleccionar"}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-text-muted">Jornada:</span>
                  <span
                    className={`font-label text-end font-bold ${
                      textoJornadaCompleta
                        ? "text-brand-primary"
                        : "text-text-muted"
                    }`}
                  >
                    {textoJornadaCompleta || "Sin seleccionar"}
                  </span>
                </div>

                <div className="mt-2 flex items-baseline justify-between gap-3 border-t border-brand-secondary-soft pt-3">
                  <span className="font-label text-sm font-bold text-brand-primary">
                    Valor estimado:
                  </span>
                  <span className="font-display text-xl font-extrabold text-brand-primary sm:text-2xl">
                    {textoValorEstimado}
                  </span>
                </div>
              </div>

              <p className="mt-3 text-xs italic leading-relaxed text-text-muted/85">
                {notaExtrasPresencial}
              </p>
            </div>

            {/* Contenedor Celeste con Burbuja Simulada de WhatsApp */}
            <div className="rounded-3xl border border-brand-secondary/35 bg-brand-surface-container p-4 shadow-2xs">
              <div className="mb-2.5 flex items-center gap-2 border-b border-brand-secondary/35 pb-2">
                <MessageCircle
                  className="h-4 w-4 text-whatsapp"
                  aria-hidden="true"
                />
                <span className="font-label text-xs font-extrabold tracking-wider uppercase text-text-muted">
                  Mensaje listo para enviar
                </span>
              </div>

              <div className="ml-auto max-w-[96%] rounded-2xl rounded-tr-none bg-[#dcf8c6] p-3.5 text-[#131c28] shadow-2xs">
                <p className="whitespace-pre-line text-xs leading-relaxed sm:text-sm">
                  {vistaPreviaMensaje}
                </p>
                <div
                  aria-hidden="true"
                  className="mt-1.5 flex items-center justify-end gap-1 text-[0.6875rem] text-[#536471]"
                >
                  <span>Ahora</span>
                  <CheckCheck className="h-3.5 w-3.5 text-[#34b7f1]" />
                </div>
              </div>
            </div>

            {/* Botón Píldora Verde WhatsApp con Halo Esmeralda */}
            <div className="space-y-2.5 pt-1">
              <button
                type="submit"
                className="font-label inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-whatsapp px-6 py-3.5 text-base font-extrabold text-white shadow-whatsapp hover:bg-whatsapp-hover"
              >
                <MessageCircle
                  className="h-5 w-5 shrink-0"
                  aria-hidden="true"
                />
                <span>{textoBotonWhatsApp}</span>
              </button>

              {enlaceConfirmacion && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-2xl border border-brand-secondary/50 bg-brand-primary-light p-3.5 text-center text-xs text-brand-primary shadow-2xs"
                >
                  <p className="font-semibold">
                    ¡Solicitud lista! Si WhatsApp no se abrió automáticamente:
                  </p>
                  <a
                    href={enlaceConfirmacion}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label mt-1.5 inline-flex min-h-9 items-center justify-center gap-1.5 rounded-full bg-brand-primary px-4 py-1.5 text-xs font-bold text-white hover:bg-brand-primary-hover"
                  >
                    <span>Abrir chat de WhatsApp directamente</span>
                    <ExternalLink
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              )}

              <p className="px-2 text-center text-[0.6875rem] leading-snug text-text-muted">
                {notaPrecios}
              </p>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}

export default BookingBuilder;
