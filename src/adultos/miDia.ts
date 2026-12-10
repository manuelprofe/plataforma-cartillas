// Datos de "Mi día y buzón de familias" para el docente (migración 021, ficha docs/fichas/mi-dia-y-buzon.md).
// Si la migración 021 todavía no está aplicada en Supabase, devuelve `null` para avisar con
// amabilidad sin mostrar errores técnicos.
import { leer, rpc } from './cuenta';
import {
  esFaltaMigracion,
  type DiaHorario,
  type LecturaNovedad,
  type MensajeBuzon,
  type NovedadMuro,
} from '../horarioEscolar';

export interface NovedadConLecturas extends NovedadMuro {
  lecturas: LecturaNovedad[];
}

export interface DatosPanelMiDia {
  calendario: DiaHorario[];
  novedades: NovedadConLecturas[];
  mensajes: MensajeBuzon[];
}

const hhmm = (h: string) => (h.length >= 5 ? h.slice(0, 5) : h);

/** Carga horario, novedades con confirmaciones de lectura y buzón privado del grupo. `null` si falta la 021. */
export async function cargarPanelMiDia(grupo: string): Promise<DatosPanelMiDia | null> {
  const g = encodeURIComponent(grupo);
  let calendario: DiaHorario[];
  try {
    const filas = await leer<DiaHorario>(
      'calendario_escolar',
      `select=dia_semana,hora_entrada,hora_salida,uniforme&grupo_id=eq.${g}&order=dia_semana.asc`,
    );
    calendario = filas.map((f) => ({
      ...f,
      hora_entrada: hhmm(f.hora_entrada),
      hora_salida: hhmm(f.hora_salida),
    }));
  } catch (e) {
    if (esFaltaMigracion(e)) return null;
    throw e;
  }

  let novedadesRaw: NovedadMuro[];
  let mensajes: MensajeBuzon[];
  try {
    [novedadesRaw, mensajes] = await Promise.all([
      leer<NovedadMuro>(
        'novedades_muro',
        `select=id,grupo_id,texto,es_cambio,fecha,creada,archivada_en&grupo_id=eq.${g}&archivada_en=is.null&order=fecha.desc,creada.desc&limit=30`,
      ),
      leer<MensajeBuzon>(
        'mensajes_buzon',
        `select=id,grupo_id,estudiante_id,mensaje,estado,fuera_horario,respuesta_automatica,respuesta,creado,respondido_en&grupo_id=eq.${g}&estado=neq.archivado&order=creado.desc&limit=40`,
      ),
    ]);
  } catch (e) {
    if (esFaltaMigracion(e)) return null;
    throw e;
  }

  let lecturas: LecturaNovedad[] = [];
  if (novedadesRaw.length > 0) {
    const ids = novedadesRaw.map((n) => n.id).join(',');
    try {
      lecturas = await leer<LecturaNovedad>(
        'novedades_lecturas',
        `select=novedad_id,estudiante_id,leida_en&novedad_id=in.(${ids})&order=leida_en.asc`,
      );
    } catch (e) {
      if (esFaltaMigracion(e)) return null;
      throw e;
    }
  }

  const novedades: NovedadConLecturas[] = novedadesRaw.map((n) => ({
    ...n,
    lecturas: lecturas.filter((l) => l.novedad_id === n.id),
  }));

  return { calendario, novedades, mensajes };
}

export const guardarCalendario = (grupo: string, dias: DiaHorario[]) =>
  rpc<void>('guardar_calendario_escolar', { p_grupo: grupo, p_dias: dias });

export const publicarNovedad = (grupo: string, texto: string, esCambio: boolean, fecha?: string) =>
  rpc<string>('publicar_novedad', {
    p_grupo: grupo,
    p_texto: texto.trim(),
    p_es_cambio: esCambio,
    p_fecha: fecha || null,
  });

export const archivarNovedad = (id: string) =>
  rpc<void>('archivar_novedad', { p_novedad: id });

export const responderMensaje = (id: string, respuesta: string) =>
  rpc<void>('responder_mensaje_buzon', { p_mensaje: id, p_respuesta: respuesta.trim() });
