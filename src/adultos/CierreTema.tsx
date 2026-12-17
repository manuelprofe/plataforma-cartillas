// "¿Cómo quedó?": cierre de un toque en Hoy. Solo aparece cuando la última clase de un tema ya pasó
// y no se ha cerrado; pregunta por un solo tema a la vez y no muestra nada de los estudiantes.
import { useState } from 'react';
import { ahoraColombia } from '../horarioEscolar';
import { cargarIndice } from '../materiales/datos';
import { cargarPensum } from '../pensum/datos';
import { Boton, claveMateria } from './base';
import { temasDelPensum } from './calendario/datos';
import { cerrar, mover, siguienteEspacio, temaPorCerrar, type PorCerrar } from './reglasCierre';
import { textoAccion, useCarga } from './comun';
import { cartillaDeGrupo, hoyCo, type GrupoDoc } from './docente';
import type { BloqueClase } from './horarioClases';
import { cargarPlan, diaDeClase, guardarPlanConCola, type ComoQuedo, type PlanTema } from './planGrupo';

type Paso =
  | { tipo: 'mover'; antes: PlanTema; fila: PlanTema; nombre: string; como: ComoQuedo; fecha: string }
  | { tipo: 'hecho'; antes: PlanTema; texto: string }
  | null;

async function cargar(cartilla: string, grupo: string) {
  const [plan, pensum, indice] = await Promise.all([
    cargarPlan(grupo, cartilla),
    cargarPensum(cartilla).catch(() => null),
    cargarIndice(cartilla).catch(() => null),
  ]);
  const nombres = new Map<string, string>();
  for (const t of indice?.temas ?? []) nombres.set(t.id, t.nombre);
  if (pensum) for (const t of temasDelPensum(pensum)) nombres.set(t.id, t.nombre);
  return { plan, nombres };
}

const enFrase = (dia: string) => dia.charAt(0).toLowerCase() + dia.slice(1);
const elDia = (iso: string) => (diaDeClase(iso) === 'Mañana' ? 'mañana' : `el ${enFrase(diaDeClase(iso))}`);
const alDia = (iso: string) => (diaDeClase(iso) === 'Mañana' ? 'a mañana' : `al ${enFrase(diaDeClase(iso))}`);

export function CierreTema({ grupo, horario, version, alCambiar }: { grupo: GrupoDoc; horario: BloqueClase[]; version: unknown; alCambiar: () => void }) {
  const cartilla = cartillaDeGrupo(grupo);
  // `version` cambia cuando Hoy vuelve a leer el plan (por ejemplo, al marcar la clase como dada).
  const [vista, setVista] = useState(version);
  const carga = useCarga(() => cargar(cartilla, grupo.id), `cierre-${grupo.id}-${cartilla}`);
  const [paso, setPaso] = useState<Paso>(null);
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState<string>();
  if (vista !== version) {
    setVista(version);
    if (vista) carga.recargar();
  }

  const datos = carga.datos;
  if (!datos) return null;
  const hoy = hoyCo();
  const pendiente = temaPorCerrar(datos.plan, horario, hoy, ahoraColombia());
  if (!paso && !pendiente) return null;

  const guardar = async (fila: PlanTema, siguiente: (enNube: boolean) => Paso) => {
    setOcupado(true);
    setError(undefined);
    try {
      const { enNube } = await guardarPlanConCola(fila);
      setPaso(siguiente(enNube));
      carga.recargar();
      alCambiar();
    } catch (e) {
      setError(textoAccion(e));
    } finally {
      setOcupado(false);
    }
  };
  const conSenal = (texto: string, enNube: boolean) => (enNube ? texto : `${texto} Sube cuando vuelva la señal.`);

  const responder = (p: PorCerrar, como: ComoQuedo) => {
    const fila = cerrar(p, como);
    const nombre = datos.nombres.get(p.fila.tema_id) ?? 'este tema';
    const fecha = como === 'listo' ? null : siguienteEspacio(datos.plan, p.fila, horario, hoy);
    void guardar(fila, (enNube) =>
      fecha
        ? { tipo: 'mover', antes: p.fila, fila, nombre, como, fecha }
        : { tipo: 'hecho', antes: p.fila, texto: conSenal(como === 'listo' ? `«${nombre}» quedó visto.` : 'Anotado.', enNube) },
    );
  };

  return (
    <section className="hoy-cierre" data-materia={claveMateria(cartilla)} aria-label="Cierre del tema">
      {paso?.tipo === 'mover' ? (
        <>
          <p className="hoy-cierre__pregunta" role="status">
            {paso.como === 'a-medias' ? '¿Lo terminamos' : '¿Lo damos'} {elDia(paso.fecha)}?
          </p>
          <p className="hoy-cierre__tema">{paso.nombre}</p>
          <div className="hoy-cierre__botones hoy-cierre__botones--dos">
            <Boton
              variante="primario"
              icono="calendario"
              disabled={ocupado}
              onClick={() =>
                void guardar(mover(paso.fila, paso.como, paso.fecha), (enNube) => ({
                  tipo: 'hecho',
                  antes: paso.antes,
                  texto: conSenal(`«${paso.nombre}» pasó ${alDia(paso.fecha)}.`, enNube),
                }))
              }
            >
              Mover
            </Boton>
            <Boton disabled={ocupado} onClick={() => setPaso({ tipo: 'hecho', antes: paso.antes, texto: 'Anotado, sin mover.' })}>
              Ahora no
            </Boton>
          </div>
        </>
      ) : paso?.tipo === 'hecho' ? (
        <p className="mensaje mensaje--ok hoy-cierre__listo" role="status">
          <span>{paso.texto}</span>
          <Boton
            variante="texto"
            disabled={ocupado}
            onClick={() => void guardar({ ...paso.antes, ajustes: paso.antes.ajustes ?? {} }, () => null)}
          >
            Deshacer
          </Boton>
          <Boton variante="texto" disabled={ocupado} onClick={() => setPaso(null)}>
            Cerrar
          </Boton>
        </p>
      ) : (
        pendiente && (
          <>
            <p className="hoy-cierre__pregunta">¿Cómo quedó este tema?</p>
            <p className="hoy-cierre__tema">{datos.nombres.get(pendiente.fila.tema_id) ?? 'Tema de la última clase'}</p>
            <div className="hoy-cierre__botones">
              <Boton variante="primario" disabled={ocupado} onClick={() => responder(pendiente, 'listo')}>Listo</Boton>
              <Boton disabled={ocupado} onClick={() => responder(pendiente, 'a-medias')}>A medias</Boton>
              <Boton disabled={ocupado} onClick={() => responder(pendiente, 'no-se-dio')}>No se dio</Boton>
            </div>
          </>
        )
      )}
      {error && <p className="mensaje mensaje--error" role="alert">{error}</p>}
    </section>
  );
}
