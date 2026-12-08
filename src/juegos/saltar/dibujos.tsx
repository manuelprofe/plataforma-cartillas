// Dibujos SVG temporales para "Saltar a la respuesta" (objetos colombianos y paisaje cafetero).
// Viven en este archivo aparte para cambiarlos luego por los renders de Blender sin tocar el juego.
import type { ObjetoSaltar } from '../../tipos';

interface PropsObjeto {
  tipo: ObjetoSaltar;
  tachado?: boolean;
  tam?: number;
}

/** Dibujo SVG sencillo de un objeto colombiano (mango, arepa, panela, café, naranja o guayaba). */
export function DibujoObjeto({ tipo, tachado = false, tam = 36 }: PropsObjeto) {
  return (
    <span className={`saltar__objeto${tachado ? ' saltar__objeto--tachado' : ''}`} style={{ width: tam, height: tam }} aria-hidden="true">
      <svg width={tam} height={tam} viewBox="0 0 64 64" fill="none">
        {tipo === 'mango' && (
          <>
            <path d="M36 12 C42 7, 50 10, 48 16 C43 17, 38 15, 36 12 Z" fill="#4A8529" stroke="#2D521E" strokeWidth="2" />
            <path d="M34 11 C34 15, 34 17, 34 19" stroke="#6E4427" strokeWidth="2.8" strokeLinecap="round" />
            <path
              d="M34 17 C48 17, 53 31, 47 45 C42 54, 27 57, 20 50 C13 43, 16 25, 25 20 C28 18, 31 17, 34 17 Z"
              fill="#E0B828"
              stroke="#9C570A"
              strokeWidth="2.6"
            />
            <path d="M25 22 C19 29, 18 41, 24 47" stroke="#DF5A23" strokeWidth="5" strokeLinecap="round" opacity="0.5" />
            <ellipse cx="38" cy="27" rx="4" ry="7" transform="rotate(14 38 27)" fill="#FFF2B8" opacity="0.72" />
          </>
        )}

        {tipo === 'arepa' && (
          <>
            <circle cx="32" cy="34" r="22" fill="#F4CF7B" stroke="#9B6E24" strokeWidth="2.8" />
            <circle cx="32" cy="34" r="17" fill="#F9DE99" />
            <ellipse cx="24" cy="27" rx="3.5" ry="2.2" transform="rotate(-18 24 27)" fill="#B5732A" opacity="0.65" />
            <ellipse cx="39" cy="30" rx="4" ry="2.3" transform="rotate(14 39 30)" fill="#B5732A" opacity="0.65" />
            <ellipse cx="30" cy="41" rx="4.5" ry="2.5" transform="rotate(-8 30 41)" fill="#B5732A" opacity="0.65" />
            <ellipse cx="42" cy="40" rx="2.6" ry="1.8" fill="#B5732A" opacity="0.55" />
          </>
        )}

        {tipo === 'panela' && (
          <>
            <rect x="11" y="21" width="42" height="27" rx="6" fill="#B66B2B" stroke="#6E3B10" strokeWidth="2.8" />
            <path d="M15 26 H49" stroke="#DDA05B" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />
            <rect x="24" y="20" width="16" height="29" fill="#F3E5C8" stroke="#8C6B3B" strokeWidth="2" />
            <path d="M28 34 H36" stroke="#9C570A" strokeWidth="2.4" strokeLinecap="round" />
          </>
        )}

        {tipo === 'cafe' && (
          <>
            <path
              d="M23 18 L19 12 H45 L41 18 C49 23, 52 37, 49 49 C47 54, 17 54, 15 49 C12 37, 15 23, 23 18 Z"
              fill="#D4B07A"
              stroke="#7A5628"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <line x1="22" y1="19" x2="42" y2="19" stroke="#A63C24" strokeWidth="3.2" strokeLinecap="round" />
            <ellipse cx="32" cy="36" rx="7.5" ry="9.5" fill="#6F3B1F" />
            <path d="M32 27 C29 33, 35 39, 32 45" stroke="#D4B07A" strokeWidth="2" strokeLinecap="round" />
          </>
        )}

        {tipo === 'naranja' && (
          <>
            <circle cx="32" cy="36" r="19" fill="#F2821E" stroke="#9E450A" strokeWidth="2.8" />
            <path d="M32 17 C33 11, 41 9, 45 14 C40 18, 35 19, 32 17 Z" fill="#467A2E" stroke="#2D521E" strokeWidth="2" />
            <ellipse cx="25" cy="29" rx="4" ry="6" transform="rotate(-24 25 29)" fill="#FFD39B" opacity="0.65" />
            <circle cx="38" cy="40" r="1.4" fill="#B64E0C" opacity="0.5" />
            <circle cx="42" cy="34" r="1.4" fill="#B64E0C" opacity="0.5" />
            <circle cx="33" cy="45" r="1.4" fill="#B64E0C" opacity="0.5" />
          </>
        )}

        {tipo === 'guayaba' && (
          <>
            <path d="M32 15 C36 9, 44 10, 44 16 C39 18, 34 17, 32 15 Z" fill="#467A2E" stroke="#2D521E" strokeWidth="2" />
            <circle cx="32" cy="36" r="19" fill="#78BD41" stroke="#2D6A2E" strokeWidth="2.8" />
            <circle cx="34" cy="37" r="12" fill="#F28593" />
            <circle cx="31" cy="34" r="1.5" fill="#FFF1C2" />
            <circle cx="37" cy="35" r="1.5" fill="#FFF1C2" />
            <circle cx="34" cy="41" r="1.5" fill="#FFF1C2" />
          </>
        )}

        {tachado && <line x1="12" y1="52" x2="52" y2="12" stroke="#BA421A" strokeWidth="5.5" strokeLinecap="round" />}
      </svg>
    </span>
  );
}

/**
 * Paisaje cafetero estático en SVG con los colores de referencia (cielo pastel, cordillera,
 * pradera verde y matas de café con cerezas maduras). Sin filtros ni animaciones en bucle.
 */
export function PaisajeCafetero() {
  return (
    <svg className="saltar__paisaje" viewBox="0 0 390 540" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="saltar-cielo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#97D9FF" />
          <stop offset="55%" stopColor="#D7F2EE" />
          <stop offset="100%" stopColor="#E8F6DC" />
        </linearGradient>
        <linearGradient id="saltar-montana-lejos" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A4C9A0" />
          <stop offset="100%" stopColor="#7AA474" />
        </linearGradient>
        <linearGradient id="saltar-pradera" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#93CE56" />
          <stop offset="48%" stopColor="#78BD41" />
          <stop offset="100%" stopColor="#549E2D" />
        </linearGradient>
      </defs>

      <rect width="390" height="540" fill="url(#saltar-cielo)" />

      {/* Nubes suaves */}
      <g fill="#FFFFFF" opacity="0.88">
        <path d="M36 96 H108 C117 96 120 86 112 81 C109 70 94 67 86 75 C79 65 59 67 56 79 C44 78 32 86 36 96 Z" />
        <path d="M244 82 H306 C313 82 316 74 310 70 C307 61 294 59 288 65 C282 57 266 59 264 69 C254 68 242 74 244 82 Z" opacity="0.82" />
      </g>

      {/* Cordillera andina lejana */}
      <path d="M-10 218 Q58 134 134 176 Q216 124 294 170 Q348 138 405 186 L405 320 L-10 320 Z" fill="url(#saltar-montana-lejos)" />

      {/* Lomas cafeteras con surcos suaves */}
      <path d="M-10 248 Q86 184 186 226 Q292 178 405 238 L405 340 L-10 340 Z" fill="#6AA85A" />
      <g stroke="#89C373" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.55">
        <path d="M214 232 Q272 216 336 224" />
        <path d="M226 244 Q282 228 346 236" />
        <path d="M238 256 Q294 242 354 248" />
      </g>

      {/* Pradera principal */}
      <path d="M-10 278 Q195 248 405 278 L405 540 L-10 540 Z" fill="url(#saltar-pradera)" />

      {/* Mata de café izquierda */}
      <g>
        <path d="M-6 242 Q26 248 44 276 Q20 294 -6 296 Z" fill="#2D521E" />
        <path d="M-6 224 Q34 232 54 260 Q28 274 -6 276 Z" fill="#467A2E" />
        <ellipse cx="26" cy="240" rx="14" ry="7" transform="rotate(24 26 240)" fill="#5A963D" />
        <ellipse cx="14" cy="264" rx="15" ry="7" transform="rotate(-14 14 264)" fill="#467A2E" />
        <circle cx="22" cy="252" r="4.2" fill="#D12620" />
        <circle cx="31" cy="258" r="4.2" fill="#D12620" />
        <circle cx="15" cy="272" r="4.2" fill="#D12620" />
        <circle cx="25" cy="276" r="3.8" fill="#D12620" />
      </g>

      {/* Mata de café derecha */}
      <g>
        <path d="M396 242 Q364 248 346 276 Q370 294 396 296 Z" fill="#2D521E" />
        <path d="M396 224 Q356 232 336 260 Q362 274 396 276 Z" fill="#467A2E" />
        <ellipse cx="364" cy="240" rx="14" ry="7" transform="rotate(-24 364 240)" fill="#5A963D" />
        <ellipse cx="376" cy="264" rx="15" ry="7" transform="rotate(14 376 264)" fill="#467A2E" />
        <circle cx="368" cy="252" r="4.2" fill="#D12620" />
        <circle cx="359" cy="258" r="4.2" fill="#D12620" />
        <circle cx="375" cy="272" r="4.2" fill="#D12620" />
        <circle cx="365" cy="276" r="3.8" fill="#D12620" />
      </g>

      {/* Hojas suaves en las esquinas inferiores y florecita amarilla */}
      <path d="M-8 486 Q34 470 68 540 L-8 540 Z" fill="#3B7A28" />
      <path d="M398 486 Q356 470 322 540 L398 540 Z" fill="#3B7A28" />
      <g transform="translate(88 492)">
        <line x1="0" y1="6" x2="0" y2="20" stroke="#3B7A28" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="-4" cy="4" r="3.5" fill="#FFDC85" />
        <circle cx="4" cy="4" r="3.5" fill="#FFDC85" />
        <circle cx="0" cy="0" r="3.5" fill="#FFDC85" />
        <circle cx="0" cy="7" r="3.5" fill="#FFDC85" />
        <circle cx="0" cy="4" r="2.5" fill="#E07A22" />
      </g>
    </svg>
  );
}
