// Almacenamiento local (solo en el navegador del docente) del encabezado institucional.
// Nunca se envía a servidores ni se guarda en archivos del proyecto.
import type { EncabezadoInstitucional } from './tipos';

const CLAVE_ENCABEZADO = 'fichas:encabezado-institucional:v1';

export const ENCABEZADO_VACIO: EncabezadoInstitucional = {
  institucion: '',
  gradoGrupo: '',
  periodo: '',
  logoDataUrl: undefined,
};

/** Lee el encabezado institucional guardado en el navegador del docente. */
export function cargarEncabezadoInstitucional(): EncabezadoInstitucional {
  if (typeof window === 'undefined') return { ...ENCABEZADO_VACIO };
  try {
    const raw = window.localStorage.getItem(CLAVE_ENCABEZADO);
    if (!raw) return { ...ENCABEZADO_VACIO };
    const parsed = JSON.parse(raw) as Partial<EncabezadoInstitucional>;
    return {
      institucion: typeof parsed.institucion === 'string' ? parsed.institucion : '',
      gradoGrupo: typeof parsed.gradoGrupo === 'string' ? parsed.gradoGrupo : '',
      periodo: typeof parsed.periodo === 'string' ? parsed.periodo : '',
      logoDataUrl:
        typeof parsed.logoDataUrl === 'string' && parsed.logoDataUrl.startsWith('data:image/')
          ? parsed.logoDataUrl
          : undefined,
    };
  } catch {
    return { ...ENCABEZADO_VACIO };
  }
}

/** Guarda el encabezado institucional solo en el navegador del docente. */
export function guardarEncabezadoInstitucional(enc: EncabezadoInstitucional): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CLAVE_ENCABEZADO, JSON.stringify(enc));
  } catch {
    // Si el almacenamiento local está lleno o restringido, mantiene el estado en memoria.
  }
}

/** Reduce una imagen subida por el docente a un data URL liviano (máx. 240 px) para usarla como logo. */
export function procesarLogoArchivo(archivo: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const lector = new FileReader();
    lector.onerror = () => reject(new Error('No se pudo leer la imagen elegida.'));
    lector.onload = () => {
      const resultado = typeof lector.result === 'string' ? lector.result : '';
      if (!resultado.startsWith('data:image/')) {
        reject(new Error('El archivo elegido no es una imagen válida.'));
        return;
      }
      const img = new Image();
      img.onerror = () => reject(new Error('No se pudo cargar la imagen del logo.'));
      img.onload = () => {
        const maxLado = 240;
        const escala = Math.min(1, maxLado / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
        const w = Math.max(1, Math.round((img.naturalWidth || 1) * escala));
        const h = Math.max(1, Math.round((img.naturalHeight || 1) * escala));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(resultado);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/png'));
      };
      img.src = resultado;
    };
    lector.readAsDataURL(archivo);
  });
}

/** Parsea una lista de nombres pegada por el docente (por líneas o comas), solo en memoria. */
export function parsearListaNombres(texto: string): string[] {
  return texto
    .split(/[\r\n,;]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0)
    .slice(0, 60);
}
