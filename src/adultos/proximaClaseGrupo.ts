// La próxima clase planeada de un grupo (o el primer tema listo): la usan Hoy, Dar clase y Preparar.
import { personajeDeMateria, type Personaje } from '../marca';
import { cargarIndice, cargarTema, type EntradaTema } from '../materiales/datos';
import { claveMateria, type ClaveMateria } from './base';
import { cartillaDeGrupo, type GrupoDoc } from './docente';
import { cargarPlan, proximaClase, type PlanTema } from './planGrupo';

export interface InfoClaseHoy {
  id: string;
  cartilla: string;
  unidad?: string;
  nombre: string;
  titulo: string;
  materia: string;
  materiaClave: ClaveMateria;
  proxima: ReturnType<typeof proximaClase>;
  fila: PlanTema | undefined;
  clases: string[];
  juego: { id: string; titulo: string } | null;
  ficha: { id: string; titulo: string } | null;
  tema: EntradaTema;
  personaje: Personaje;
}

export async function proximaDelGrupo(g: GrupoDoc): Promise<InfoClaseHoy | null> {
  const cartilla = cartillaDeGrupo(g);
  const [indice, plan] = await Promise.all([
    cargarIndice(cartilla),
    cargarPlan(g.id, cartilla).catch(() => [] as PlanTema[]),
  ]);
  const proxima = proximaClase(plan);
  const e = (proxima && indice.temas.find((t) => t.id === proxima.tema)) || indice.temas.find((t) => t.estado === 'listo');
  if (!e) return null;
  const doc = e.estado === 'listo' ? await cargarTema(e, cartilla).catch(() => undefined) : undefined;
  const clases = doc?.materiales.filter((m) => m.tipo === 'planeador').map((m) => m.titulo) ?? [];
  const materia = indice.cartilla.startsWith('matematicas')
    ? 'Matemáticas'
    : indice.cartilla.startsWith('espanol')
      ? 'Español'
      : 'Inglés';
  const materiaClave = claveMateria(materia) ?? 'matematicas';
  const juego = e.misiones?.[0]
    ? { id: e.misiones[0].id, titulo: e.misiones[0].titulo }
    : doc?.juegos?.[0]
      ? { id: doc.juegos[0], titulo: doc.juegos[0].replace(/[-_]+/g, ' ') }
      : null;
  const fichaMat = doc?.materiales.find((m) => m.tipo === 'ficha');
  const ficha = fichaMat ? { id: fichaMat.id, titulo: fichaMat.titulo } : null;
  return {
    id: e.id,
    cartilla,
    unidad: e.unidad,
    nombre: e.nombre,
    titulo: e.titulo,
    materia,
    materiaClave,
    proxima: proxima && proxima.tema === e.id ? proxima : null,
    fila: plan.find((p) => p.tema_id === e.id),
    clases,
    juego,
    ficha,
    tema: e,
    personaje: personajeDeMateria(materia),
  };
}
