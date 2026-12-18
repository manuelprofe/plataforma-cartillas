// Conteo de uso sin identificar a nadie (migración 031, ficha docs/fichas/indicadores-anonimos.md).
//
//   contarUso('lamina_uso', { opcion: 'sin_internet' });
//
// Qué hace: suma uno en una cola local y, con internet y sesión de docente, envía lotes pequeños de
// conteos sumados. Qué no hace: no guarda ni envía usuario, colegio, grupo, niño, aparato, hora ni texto
// libre; no se llama desde el área del niño ni de la familia; nunca lanza error ni frena la pantalla.
// Mientras `USO_ANONIMO_ACTIVO` sea falso, o si la 031 no está en la base, no hace nada.
import { USO_ANONIMO_ACTIVO } from './config';
import { conteoDe, leerCola, restar, sumar, type Cola } from './cola';
import { conteoValido, type DatosUso, type EventoUso } from './tipos';

export { USO_ANONIMO_ACTIVO } from './config';
export type { DatosUso, EventoUso } from './tipos';

const LLAVE_NO_HAY = 'pc_uso_031_no';
const DIA_MS = 86_400_000;
const POR_LOTE = 20;
const ESPERA_MS = 5000;

let escuchando = false;
let enCurso = false;
let temporizador: ReturnType<typeof setTimeout> | undefined;

/** ¿La base respondió que no existe la función (031 sin aplicar)? Se vuelve a probar a las 24 horas. */
function baseSinFuncion(): boolean {
  try {
    const desde = Number(localStorage.getItem(LLAVE_NO_HAY));
    return desde > 0 && Date.now() - desde < DIA_MS;
  } catch {
    return false;
  }
}

/** Cuenta una acción del docente en sus herramientas. Silenciosa: nunca interrumpe ni lanza error. */
export function contarUso<E extends EventoUso>(evento: E, datos: DatosUso[E]): void {
  try {
    if (!USO_ANONIMO_ACTIVO) return;
    const conteo = conteoValido(evento, datos);
    if (!conteo) return;
    sumar(conteo);
    escuchar();
    programar();
  } catch {
    /* contar nunca debe romper nada */
  }
}

function escuchar() {
  if (escuchando || typeof window === 'undefined') return;
  escuchando = true;
  window.addEventListener('online', programar);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') void vaciar();
  });
}

function programar() {
  if (temporizador) clearTimeout(temporizador);
  temporizador = setTimeout(() => void vaciar(), ESPERA_MS);
}

/** Envía lo que haya en la cola, de a 20 conteos. Si falla, deja todo para otro momento (o descarta si la base lo rechaza). */
export async function vaciar(): Promise<void> {
  if (!USO_ANONIMO_ACTIVO || enCurso || baseSinFuncion()) return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
  enCurso = true;
  try {
    for (let vuelta = 0; vuelta < 5; vuelta++) {
      const cola = leerCola();
      const claves = Object.keys(cola).slice(0, POR_LOTE);
      if (!claves.length) return;
      const enviado: Cola = {};
      const lote = claves.flatMap((k) => {
        const c = conteoDe(k);
        if (!c || !conteoValido(c.evento, c)) {
          enviado[k] = cola[k];
          return [];
        }
        const n = Math.min(cola[k], 50);
        enviado[k] = n;
        return [{ evento: c.evento, cartilla: c.cartilla, tema: c.tema, opcion: c.opcion, n }];
      });
      if (!lote.length) {
        restar(enviado);
        continue;
      }
      const { rpc } = await import('../adultos/cuenta');
      try {
        await rpc('registrar_uso', { p_lote: lote });
        restar(enviado);
      } catch (e) {
        const status = (e as { status?: number }).status ?? 0;
        if (status === 404) localStorage.setItem(LLAVE_NO_HAY, String(Date.now()));
        // Rechazo de la base (400 o 403, por ejemplo un perfil que no es docente): se descarta ese lote para no insistir.
        else if (status === 400 || status === 403) restar(enviado);
        return;
      }
    }
  } catch {
    /* sin red, sin sesión o sin permiso: queda en la cola */
  } finally {
    enCurso = false;
  }
}

