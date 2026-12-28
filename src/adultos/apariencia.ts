// Colores y modo noche de las pantallas de adultos. De dos colores (los del colegio o una de las opciones)
// salen el ícono, el borde, el círculo y los botones, aclarados u oscurecidos hasta que se lean bien.
// Todo va dentro de `@media screen`: lo que se imprime sigue saliendo en papel blanco.
import { useLayoutEffect, useSyncExternalStore } from 'react';
import { identidadColegio } from './docente';

export type Modo = 'dia' | 'noche' | 'auto';
export const OPCIONES = {
  cielo: { nombre: 'Cielo', c1: '#1f4fa3', c2: '#45b4f0' },
  bosque: { nombre: 'Bosque', c1: '#1b6b4c', c2: '#63c98b' },
  atardecer: { nombre: 'Atardecer', c1: '#a3441a', c2: '#ffab4a' },
  neon: { nombre: 'Neón', c1: '#7c4dd6', c2: '#ff5fa2' },
  grafito: { nombre: 'Gris', c1: '#3a4353', c2: '#98a4b8' },
} as const;
export type ClaveColor = 'colegio' | keyof typeof OPCIONES;

interface Gusto {
  modo: Modo;
  color: ClaveColor;
  /** Los dos colores del colegio, guardados para pintar de una vez al abrir. */
  colegio: [string, string] | null;
}

const LLAVE = 'pc_apariencia_v1';
const HEX = /^#[0-9a-f]{6}$/i;

function leerGusto(): Gusto {
  const base: Gusto = { modo: 'dia', color: 'colegio', colegio: null };
  try {
    const g = JSON.parse(localStorage.getItem(LLAVE) ?? '{}') as Partial<Gusto>;
    return {
      modo: g.modo === 'noche' || g.modo === 'auto' ? g.modo : 'dia',
      color: g.color && (g.color === 'colegio' || g.color in OPCIONES) ? g.color : 'colegio',
      colegio: Array.isArray(g.colegio) && g.colegio.length === 2 && g.colegio.every((c) => HEX.test(c)) ? g.colegio : null,
    };
  } catch {
    return base;
  }
}

let gusto = leerGusto();
let puestos = 0;
const oyentes = new Set<() => void>();
const deNoche = matchMedia('(prefers-color-scheme: dark)');

type Rgb = [number, number, number];
const aRgb = (h: string): Rgb => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as Rgb;
const aHex = (c: Rgb) => `#${c.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('')}`;
const mezclar = (a: string, b: string, cuantoB: number) => {
  const [x, y] = [aRgb(a), aRgb(b)];
  return aHex(x.map((v, i) => v + (y[i] - v) * cuantoB) as Rgb);
};
function luz(h: string) {
  const [r, g, b] = aRgb(h).map((v) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contraste(a: string, b: string) {
  const [x, y] = [luz(a), luz(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
/** El mismo tono con otra claridad; de noche se aviva para que brille y no quede lavado. */
function conClaridad(h: string, claridad: number, vivo: boolean) {
  const [r, g, b] = aRgb(h).map((v) => v / 255);
  const [alto, bajo] = [Math.max(r, g, b), Math.min(r, g, b)];
  const d = alto - bajo;
  const l = (alto + bajo) / 2;
  let s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  if (vivo && s > 0.2) s = Math.max(s, 0.85);
  const tono = d === 0 ? 0 : alto === r ? ((g - b) / d + 6) % 6 : alto === g ? (b - r) / d + 2 : (r - g) / d + 4;
  const c = (1 - Math.abs(2 * claridad - 1)) * s;
  const canal = (n: number) => {
    const k = (n + tono * 2) % 12;
    return (claridad - (c / 2) * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255;
  };
  return { color: aHex([canal(0), canal(8), canal(4)]), l };
}

/** Aclara u oscurece un color, sin cambiar cuál es, hasta que se lea sobre ese fondo. */
export function legible(color: string, fondo: string, minimo: number) {
  if (contraste(color, fondo) >= minimo) return color;
  const oscuro = luz(fondo) < 0.4;
  const { l } = conClaridad(color, 0.5, false);
  for (let k = 0; k <= 1; k += 0.03) {
    const c = conClaridad(color, oscuro ? l + (1 - l) * k : l * (1 - k), oscuro).color;
    if (contraste(c, fondo) >= minimo) return c;
  }
  return oscuro ? '#ffffff' : '#000000';
}

const DIA = { hoja: '#ffffff', fondo: '#eef1f5' };
const NOCHE = { hoja: '#1a1f2e', fondo: '#10131c' };

/** Todos los tonos de la pantalla a partir de dos colores. */
export function tonos(c1: string, c2: string, noche: boolean): Record<string, string> {
  const { hoja, fondo } = noche ? NOCHE : DIA;
  // El más oscuro dibuja y escribe; el más vivo hace el borde. Si el colegio usa blanco, ese borde no se vería.
  let [trazo, vivo] = luz(c1) <= luz(c2) ? [c1, c2] : [c2, c1];
  if (luz(vivo) > 0.85) vivo = mezclar(trazo, '#ffffff', 0.45);
  if (luz(trazo) < 0.004) trazo = '#2b3040';
  const tinta = legible(trazo, noche ? hoja : fondo, noche ? 6.5 : 6);
  const borde = legible(vivo, hoja, noche ? 4 : 1.7);
  return {
    '--a-tinta': tinta,
    '--a-tinta-activa': mezclar(tinta, noche ? '#ffffff' : '#000000', 0.18),
    '--a-tinta-suave': mezclar(trazo, hoja, noche ? 0.72 : 0.9),
    '--a-tinta-borde': mezclar(trazo, hoja, noche ? 0.4 : 0.68),
    '--a-foco': tinta,
    '--c-trazo': legible(trazo, hoja, noche ? 6.5 : 4.5),
    '--c-borde': borde,
    '--c-disco': mezclar(vivo, hoja, noche ? 0.84 : 0.82),
    '--c-suave': mezclar(vivo, hoja, noche ? 0.9 : 0.92),
    '--c-fuerte': legible(vivo, hoja, noche ? 6 : 3.2),
    '--c-texto': legible(vivo, noche ? hoja : fondo, noche ? 7 : 5),
    // De noche el trazo del ícono brilla un poco: es lo único con luz en la pantalla.
    '--c-relleno': noche ? '0.62' : '0.42',
    '--c-brillo': noche ? `drop-shadow(0 0 7px ${legible(trazo, hoja, 6.5)}59)` : 'none',
  };
}

const esNoche = () => gusto.modo === 'noche' || (gusto.modo === 'auto' && deNoche.matches);
const colores = (): [string, string] => {
  const o = gusto.color === 'colegio' ? null : OPCIONES[gusto.color];
  if (o) return [o.c1, o.c2];
  return gusto.colegio ?? [OPCIONES.cielo.c1, OPCIONES.cielo.c2];
};

function pintar() {
  const raiz = document.documentElement;
  let hoja = document.getElementById('apariencia');
  if (puestos === 0) {
    hoja?.remove();
    delete raiz.dataset.modo;
    return;
  }
  const noche = esNoche();
  raiz.dataset.modo = noche ? 'noche' : 'dia';
  if (!hoja) {
    hoja = document.createElement('style');
    hoja.id = 'apariencia';
    document.head.append(hoja);
  }
  const t = Object.entries(tonos(...colores(), noche)).map(([k, v]) => `${k}:${v}`).join(';');
  const zonas = ['profe', 'mas', 'colegio'].map((z) => `--z-${z}:var(--a-tinta);--z-${z}-act:var(--a-tinta-activa);--z-${z}-suave:var(--a-tinta-suave);--z-${z}-borde:var(--a-tinta-borde)`).join(';');
  hoja.textContent = `@media screen{:root[data-modo]:not(.papel),:root[data-modo] .cascaron{${t};${zonas}}}`;
}

function cambiar(g: Partial<Gusto>) {
  gusto = { ...gusto, ...g };
  try {
    localStorage.setItem(LLAVE, JSON.stringify(gusto));
  } catch {
    // Sin almacenamiento vale hasta cerrar la página.
  }
  pintar();
  oyentes.forEach((f) => f());
}

deNoche.addEventListener('change', () => {
  if (gusto.modo === 'auto') cambiar({});
});

export const ponerModo = (modo: Modo) => cambiar({ modo });
export const ponerColor = (color: ClaveColor) => cambiar({ color });

export function useGusto() {
  const g = useSyncExternalStore(
    (f) => {
      oyentes.add(f);
      return () => oyentes.delete(f);
    },
    () => gusto,
  );
  return { ...g, noche: g.modo === 'noche' || (g.modo === 'auto' && deNoche.matches) };
}

/** Pinta mientras haya una pantalla de adultos abierta; la del niño y el telón no cambian. */
export function useApariencia() {
  useLayoutEffect(() => {
    puestos += 1;
    pintar();
    return () => {
      puestos -= 1;
      pintar();
    };
  }, []);
}

/** Trae los colores del colegio de quien entró; sin señal quedan los últimos. */
export function traerColores(colegioId: string | null) {
  if (!colegioId) {
    if (gusto.colegio) cambiar({ colegio: null });
    return;
  }
  identidadColegio(colegioId)
    .then((d) => {
      if (!d) return;
      const [a, b] = [d.color_1, d.color_2];
      const nuevos: Gusto['colegio'] = a && HEX.test(a) ? [a, b && HEX.test(b) ? b : a] : null;
      if (JSON.stringify(nuevos) !== JSON.stringify(gusto.colegio)) cambiar({ colegio: nuevos });
    })
    .catch(() => {});
}
