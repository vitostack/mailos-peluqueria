/* ==========================================================================
   MOTIVOS GRÁFICOS DE MARCA - MAILO'S (BRANDMOTIFS.TSX)
   --------------------------------------------------------------------------
   Pequeños elementos vectoriales decorativos inspirados directamente en las
   piezas gráficas reales de Mailo's:
   - Silueta sutil de orejitas y nariz de Mailo (marca de agua editorial).
   - Trazo orgánico hecho a mano en tono coral/celeste.
   - Íconos ilustrados limpios para los 3 servicios principales.
   Todos llevan `aria-hidden="true"` para no generar ruido en lectores de pantalla.
   ========================================================================== */

interface MotifProps {
  className?: string;
}

/**
 * Marca de agua inspirada en el isotipo de orejitas de Mailo.
 */
export function MailoSilhouette({ className = "h-32 w-32" }: MotifProps) {
  return (
    <svg
      viewBox="0 0 160 150"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M36 126C33 95 28 57 38 32C42 22 52 28 69 49C77 48 86 48 94 50C111 26 124 16 130 24C139 36 132 82 128 113C126 125 131 129 136 128"
        stroke="currentColor"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M44 68C44 54 51 47 61 44C65 51 69 58 71 63"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M97 62C102 52 111 42 119 38C119 52 117 65 113 75"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M72 112C75 108 85 108 88 112C89 114 86 116 83 115V122C83 124 77 124 77 122V115C74 116 71 114 72 112Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Cinta curva orgánica con bucle (como el trazo coral/celeste de los afiches de Mailo's).
 */
export function OrganicRibbon({ className = "h-24 w-48" }: MotifProps) {
  return (
    <svg
      viewBox="0 0 240 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8 106C46 82 88 52 142 58C184 62 204 88 184 102C165 115 138 92 152 60C165 30 202 16 234 24"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Separador de onda suave para dar ritmo orgánico entre secciones sin cortes rígidos.
 */
export function SoftWaveDivider({ className = "h-8 w-full text-surface-bg" }: MotifProps) {
  return (
    <svg
      viewBox="0 0 1440 64"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M0 24C240 62 480 62 720 32C960 2 1200 4 1440 36V64H0V24Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Ícono ilustrado a medida según el identificador del servicio de Mailo's.
 */
export function ServiceBadgeIcon({
  servicioId,
  className = "h-5 w-5",
}: {
  servicioId: string;
  className?: string;
}) {
  if (servicioId.includes("bano")) {
    // Burbujas suaves de baño
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
        <circle cx="9.5" cy="13.5" r="5.5" stroke="currentColor" strokeWidth="1.9" />
        <circle cx="16.5" cy="7.5" r="3.2" stroke="currentColor" strokeWidth="1.9" />
        <circle cx="17.5" cy="16.5" r="2.2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M7.5 11.2C8.1 10.4 9 10 10 10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  if (servicioId.includes("retoque")) {
    // Tijera delicada + destello de mantención
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
        <circle cx="6.5" cy="6.5" r="2.6" stroke="currentColor" strokeWidth="1.9" />
        <circle cx="6.5" cy="17.5" r="2.6" stroke="currentColor" strokeWidth="1.9" />
        <path d="M8.8 8.1L19 17.5M8.8 15.9L19 6.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        <path d="M18.5 11V13M17.5 12H19.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  // Glow Up / Spa completo (corazón + destellos)
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 19.5C12 19.5 5 14.9 5 9.8C5 7.4 6.9 5.5 9.2 5.5C10.6 5.5 11.5 6.2 12 7.1C12.5 6.2 13.4 5.5 14.8 5.5C17.1 5.5 19 7.4 19 9.8C19 14.9 12 19.5 12 19.5Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M18.5 3.5V6.5M17 5H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
