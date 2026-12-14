// Ajustes razonables (PIAR) por niño: registra únicamente la barrera para el aprendizaje en una
// frase y el apoyo aplicado en el aula (máximo 140 caracteres por campo), sin diagnósticos ni
// nombres de condiciones. Usa el mismo mecanismo de la cortina de proyección (`proyectando.ts`)
// para ocultarse al proyectar y lleva protección de impresión para no salir nunca en papel ni en
// el informe de familia.
import { useEffect, useState, type FormEvent } from 'react';
import './registro.css';
import './apoyoEscolar.css';
import { minutosDesdeProyeccion } from '../proyectando';
import { Boton } from './base';
import { fechaCorta } from './docenteComun';
import { Icono } from './Icono';
import {
  actualizarAjustePiar,
  guardarAjustePiar,
  MAX_TEXTO_PIAR,
  useEstadoApoyo,
  usePiarNino,
  type AjustePiar,
} from './apoyoEscolar';

/** Detecta si este aparato estuvo proyectando recientemente usando la marca de la cortina. */
function useEnProyeccion(): boolean {
  const leerEstado = () =>
    minutosDesdeProyeccion() !== null ||
    (typeof document !== 'undefined' && document.documentElement.classList.contains('proyectando'));

  const [proyectando, setProyectando] = useState<boolean>(leerEstado);

  useEffect(() => {
    const revisar = () => setProyectando(leerEstado());
    revisar();
    window.addEventListener('storage', revisar);
    window.addEventListener('focus', revisar);
    document.addEventListener('visibilitychange', revisar);
    return () => {
      window.removeEventListener('storage', revisar);
      window.removeEventListener('focus', revisar);
      document.removeEventListener('visibilitychange', revisar);
    };
  }, []);

  return proyectando;
}

export function PiarNino({
  estudianteId,
  apodo,
}: {
  estudianteId: string;
  apodo: string;
}) {
  const enProyeccion = useEnProyeccion();
  const ajustes = usePiarNino(estudianteId);
  const estadoSync = useEstadoApoyo();

  const [mostrarForm, setMostrarForm] = useState(false);
  const [editandoId, setEditandoId] = useState<string | null>(null);
  const [barrera, setBarrera] = useState('');
  const [apoyo, setApoyo] = useState('');
  const [aviso, setAviso] = useState<{ ok: boolean; texto: string } | null>(null);

  const prefijoId = `piar-${estudianteId}`;

  // Mientras el aparato está en modo de proyección no se pinta ningún contenido de PIAR.
  if (enProyeccion) {
    return (
      <section
        className="apoyo-bloque piar-bloque piar-bloque--oculto no-imprimir"
        aria-label={`Ajustes razonables (PIAR) de ${apodo}`}
      >
        <div className="apoyo-bloque__cabeza">
          <span className="apoyo-bloque__titulo">
            <Icono nombre="ojoTachado" tam={18} />
            Ajustes razonables (PIAR) ocultos
          </span>
        </div>
        <p className="meta">
          Los ajustes razonables se ocultan mientras este aparato esté en modo de proyección, y volverán a mostrarse cuando termine la clase.
        </p>
      </section>
    );
  }

  const abrirNuevo = () => {
    setEditandoId(null);
    setBarrera('');
    setApoyo('');
    setMostrarForm(true);
    setAviso(null);
  };

  const abrirEdicion = (item: AjustePiar) => {
    setEditandoId(item.id);
    setBarrera(item.barrera);
    setApoyo(item.apoyo);
    setMostrarForm(true);
    setAviso(null);
  };

  const cancelar = () => {
    setMostrarForm(false);
    setEditandoId(null);
    setBarrera('');
    setApoyo('');
  };

  const alGuardar = (e: FormEvent) => {
    e.preventDefault();
    try {
      if (editandoId) {
        actualizarAjustePiar(editandoId, { barrera, apoyo });
        setAviso({
          ok: true,
          texto:
            estadoSync.modoPiar === 'local'
              ? `Ajuste razonable actualizado para ${apodo} en este aparato porque el respaldo en la nube no responde en este momento.`
              : estadoSync.modoPiar === 'sin-red'
                ? `Ajuste razonable actualizado para ${apodo} en este aparato, y subirá solo a la nube cuando vuelva la señal.`
                : `Ajuste razonable actualizado para ${apodo}, y se está respaldando en su cuenta docente.`,
        });
      } else {
        guardarAjustePiar({ estudiante_id: estudianteId, barrera, apoyo });
        setAviso({
          ok: true,
          texto:
            estadoSync.modoPiar === 'local'
              ? `Ajuste razonable guardado para ${apodo} en este aparato porque el respaldo en la nube no responde en este momento.`
              : estadoSync.modoPiar === 'sin-red'
                ? `Ajuste razonable guardado para ${apodo} en este aparato, y subirá solo a la nube cuando vuelva la señal.`
                : `Ajuste razonable guardado para ${apodo}, y se está respaldando en su cuenta docente.`,
        });
      }
      cancelar();
    } catch (err) {
      setAviso({
        ok: false,
        texto: err instanceof Error ? err.message : 'No se pudo guardar el ajuste, así que revise los campos e intente de nuevo.',
      });
    }
  };

  return (
    <section
      className="apoyo-bloque piar-bloque no-imprimir"
      aria-label={`Ajustes razonables (PIAR) de ${apodo}`}
    >
      <div className="apoyo-bloque__cabeza">
        <span className="apoyo-bloque__titulo">
          <Icono nombre="escudo" tam={18} />
          Ajustes razonables (PIAR)
        </span>
        <span className="bitacora__privado">
          <Icono nombre="ojoTachado" tam={16} />
          Solo usted los ve
        </span>
      </div>

      <div className="piar-bloque__contenido">
        <p className="meta">
          {estadoSync.modoPiar === 'local'
            ? 'La tabla en la nube no responde en este momento, así que estos ajustes quedan respaldados únicamente en este aparato bajo su cuenta docente; además se ocultan al proyectar y nunca salen en el informe de familia ni en hojas imprimibles.'
            : estadoSync.modoPiar === 'sin-red' || estadoSync.piarPorSubir > 0
              ? 'Estos ajustes son estrictamente privados de su cuenta docente en la nube y lo que anote sin señal subirá solo al volver internet; además se ocultan al proyectar y nunca salen en el informe de familia ni en hojas imprimibles.'
              : 'Estos ajustes son estrictamente privados de su cuenta docente en la nube, funcionan también sin señal, se ocultan al proyectar y nunca salen en el informe de familia ni en hojas imprimibles.'}
        </p>

        {!mostrarForm && (
          <div>
            <Boton variante="secundario" icono="crear" onClick={abrirNuevo}>
              {ajustes.length > 0 ? 'Agregar otro ajuste' : 'Registrar ajuste razonable'}
            </Boton>
          </div>
        )}

        {mostrarForm && (
          <form className="apoyo-form" onSubmit={alGuardar} noValidate>
            <p className="piar-ayuda" id={`${prefijoId}-ayuda`}>
              Anote únicamente la barrera para el aprendizaje en una frase y el apoyo aplicado en el aula, nunca diagnósticos ni nombres de condiciones, con un límite de {MAX_TEXTO_PIAR} caracteres por campo.
            </p>

            <div className="campo">
              <label htmlFor={`${prefijoId}-barrera`}>Barrera para el aprendizaje</label>
              <textarea
                id={`${prefijoId}-barrera`}
                className="apoyo-textarea"
                rows={2}
                maxLength={MAX_TEXTO_PIAR}
                value={barrera}
                aria-describedby={`${prefijoId}-ayuda`}
                placeholder="Describa en una frase qué dificulta el acceso o la participación en clase"
                onChange={(e) => setBarrera(e.target.value)}
              />
              <span className="meta apoyo-contador">
                {barrera.length} / {MAX_TEXTO_PIAR} caracteres
              </span>
            </div>

            <div className="campo">
              <label htmlFor={`${prefijoId}-apoyo`}>Apoyo aplicado</label>
              <textarea
                id={`${prefijoId}-apoyo`}
                className="apoyo-textarea"
                rows={2}
                maxLength={MAX_TEXTO_PIAR}
                value={apoyo}
                aria-describedby={`${prefijoId}-ayuda`}
                placeholder="Describa en una frase el ajuste o apoyo concreto que aplica en el aula"
                onChange={(e) => setApoyo(e.target.value)}
              />
              <span className="meta apoyo-contador">
                {apoyo.length} / {MAX_TEXTO_PIAR} caracteres
              </span>
            </div>

            <div className="apoyo-acciones">
              <Boton variante="primario" tipo="submit" icono="marca">
                {editandoId ? 'Guardar cambios' : 'Guardar ajuste'}
              </Boton>
              <Boton variante="texto" onClick={cancelar}>
                Cancelar
              </Boton>
            </div>
          </form>
        )}

        {aviso && (
          <p
            className={`mensaje ${aviso.ok ? 'mensaje--ok' : 'mensaje--error'}`}
            role={aviso.ok ? 'status' : 'alert'}
          >
            {aviso.texto}
          </p>
        )}

        {ajustes.length > 0 ? (
          <ul className="apoyo-lista">
            {ajustes.map((item) => (
              <li key={item.id} className="apoyo-item">
                <div className="apoyo-item__cabeza">
                  <span className="meta">
                    Actualizado el {fechaCorta(item.actualizado_en.slice(0, 10))}
                  </span>
                </div>
                <p className="apoyo-item__texto">
                  <strong>Barrera:</strong> {item.barrera}
                </p>
                <p className="apoyo-item__texto">
                  <strong>Apoyo aplicado:</strong> {item.apoyo}
                </p>
                <div className="apoyo-acciones">
                  <Boton variante="secundario" onClick={() => abrirEdicion(item)}>
                    Editar ajuste
                  </Boton>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          !mostrarForm && (
            <p className="meta">
              Todavía no hay ajustes razonables registrados para {apodo}, así que puede anotar aquí solo la barrera y el apoyo cuando los necesite.
            </p>
          )
        )}
      </div>
    </section>
  );
}
