// Registro de docentes por enlace (migración 029): la pantalla pública /adultos/registro y la tarjeta
// «Enlace de registro» del coordinador y del dueño. El servidor decide todo: el rol es siempre docente
// y el colegio es el del enlace; lo que escribe quien se registra solo trae el código y su nombre.
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Boton, Panel } from './base';
import './registroEnlace.css';
import { Campo, CampoOpciones, Confirmar, correoValido, fecha, textoAccion, useCarga } from './comun';
import { consultarEnlaceRegistro, direccionRegistro, ErrorCuenta, registrarseConEnlace, verCodigoRegistro, type EstadoEnlaceRegistro } from './cuenta';
import { crearEnlaceRegistro, desactivarEnlaceRegistro, listarEnlacesRegistro, type EnlaceRegistro } from './datos';
import { Icono } from './Icono';

// ---------------------------------------------------------------- Pantalla pública

export type Fase = { tipo: 'pidiendo-codigo' } | { tipo: 'consultando' } | { tipo: 'listo'; colegio: string } | { tipo: 'no-sirve' } | { tipo: 'sin-migracion' } | { tipo: 'sin-red' } | { tipo: 'enviado'; correo: string };

/** Quien abre el enlace: el código viene en la dirección (?codigo=) o se escribe a mano. */
export function useFaseRegistro() {
  const inicial = new URLSearchParams(location.search).get('codigo') ?? '';
  const [codigo, setCodigo] = useState(inicial);
  const [fase, setFase] = useState<Fase>(inicial ? { tipo: 'consultando' } : { tipo: 'pidiendo-codigo' });

  const consultar = async (texto: string) => {
    setFase({ tipo: 'consultando' });
    try {
      const r: EstadoEnlaceRegistro = await consultarEnlaceRegistro(texto);
      setFase(r.tipo === 'sirve' ? { tipo: 'listo', colegio: r.colegio } : r.tipo === 'sin-migracion' ? { tipo: 'sin-migracion' } : { tipo: 'no-sirve' });
    } catch (e) {
      setFase(e instanceof ErrorCuenta && e.falla === 'red' ? { tipo: 'sin-red' } : { tipo: 'no-sirve' });
    }
  };
  const primera = useRef(true);
  useEffect(() => {
    if (primera.current && inicial) void consultar(inicial);
    primera.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return { codigo, setCodigo, fase, setFase, consultar };
}

/** Texto para quien se registra, según lo que falló. */
function textoRegistro(e: unknown): string {
  if (e instanceof ErrorCuenta) {
    if (e.falla === 'red') return 'No hay conexión, así que intente de nuevo cuando vuelva la señal.';
    if (e.falla === 'clave-corta') return 'Use una contraseña de al menos 8 caracteres.';
    if (e.falla === 'enlace') return 'Este enlace ya no sirve, así que pida uno nuevo a la coordinación de su colegio.';
    if (e.message === 'demasiados') return 'Se pidieron muchos correos seguidos, así que espere unos minutos e intente de nuevo.';
    if (e.falla === 'sin-config') return 'El registro no está disponible en esta copia de la plataforma.';
  }
  return 'No se pudo completar, así que intente de nuevo en un momento.';
}

/** Formulario de registro del docente: nombre, correo, contraseña y la política de privacidad. */
export function FormRegistro({ codigo, colegio, alEnviar }: { codigo: string; colegio: string; alEnviar: (correo: string) => void }) {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [clave, setClave] = useState('');
  const [ver, setVer] = useState(false);
  const [acepto, setAcepto] = useState(false);
  const [errores, setErrores] = useState<{ nombre?: string; correo?: string; clave?: string; acepto?: string; general?: string }>({});
  const [enviando, setEnviando] = useState(false);

  const enviar = async (e: FormEvent) => {
    e.preventDefault();
    const nuevos = {
      nombre: nombre.trim() ? undefined : 'Escriba su nombre.',
      correo: !correo.trim() ? 'Escriba su correo.' : !correoValido(correo) ? 'Revise el correo: debe ser como nombre@colegio.edu.co.' : undefined,
      clave: clave.length < 8 ? 'Use una contraseña de al menos 8 caracteres.' : undefined,
      acepto: acepto ? undefined : 'Para crear la cuenta hay que aceptar la política de privacidad.',
    };
    setErrores(nuevos);
    if (nuevos.nombre || nuevos.correo || nuevos.clave || nuevos.acepto) return;
    setEnviando(true);
    try {
      await registrarseConEnlace({ codigo, nombre, correo, clave });
      alEnviar(correo.trim());
    } catch (falla) {
      setErrores({ general: textoRegistro(falla) });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form className="formulario" onSubmit={enviar} noValidate aria-label={`Registro de docentes de ${colegio}`}>
      <Campo id="reg-nombre" etiqueta="Su nombre" nombre autoComplete="name" valor={nombre} alCambiar={setNombre} error={errores.nombre} maximo={80} />
      <Campo id="reg-correo" etiqueta="Correo" tipo="email" autoComplete="username" valor={correo} alCambiar={setCorreo} error={errores.correo} />
      <Campo id="reg-clave" etiqueta="Contraseña (8 o más caracteres)" autoComplete="new-password" valor={clave} alCambiar={setClave} error={errores.clave} ver={{ activo: ver, alternar: () => setVer(!ver) }} />
      <label className="recordar-correo">
        <span className="casilla">
          <input type="checkbox" id="reg-acepto" checked={acepto} onChange={(e) => setAcepto(e.target.checked)} aria-invalid={errores.acepto ? true : undefined} aria-describedby={errores.acepto ? 'reg-acepto-error' : undefined} />
          <span className="casilla__caja" aria-hidden="true">
            <Icono nombre="marca" />
          </span>
        </span>
        <span className="recordar-correo__texto">
          <strong>Acepto la política de privacidad</strong>
          <span className="meta">
            <a className="entrada__privacidad" href="/privacidad/" target="_blank" rel="noreferrer">
              Leer la política
            </a>
          </span>
        </span>
      </label>
      <p id="reg-acepto-error" className="mensaje mensaje--error">
        {errores.acepto}
      </p>
      <Boton variante="primario" ancho tipo="submit" disabled={enviando}>
        {enviando ? 'Creando…' : 'Crear mi cuenta'}
      </Boton>
      <p className="mensaje mensaje--error" role="alert">
        {errores.general}
      </p>
    </form>
  );
}

// ---------------------------------------------------------------- Tarjeta del coordinador y del dueño

const DIAS = [7, 14, 30, 60, 90].map((d) => ({ valor: String(d), etiqueta: `${d} días` }));
const CUPOS = [5, 10, 30, 50, 100, 200].map((c) => ({ valor: String(c), etiqueta: `${c} docentes` }));

function estadoEnlace(e: EnlaceRegistro): { texto: string; clase: string } {
  if (!e.activo) return { texto: 'Desactivado', clase: '' };
  if (new Date(e.vence).getTime() <= Date.now()) return { texto: 'Vencido', clase: '' };
  if (e.usados >= e.cupo) return { texto: 'Lleno', clase: '' };
  return e.vigente ? { texto: 'Vigente', clase: 'etiqueta--ok' } : { texto: 'No sirve', clase: '' };
}

/** Copia texto al portapapeles; sin permiso, deja el texto seleccionado para copiarlo a mano. */
async function copiar(texto: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    return false;
  }
}

/**
 * Tarjeta «Enlace de registro»: crear, copiar, ver cupo y vencimiento, y desactivar. Si la base aún no
 * tiene la migración 029 no se muestra nada. El dueño pasa `colegioId`; el coordinador no (es el suyo).
 */
export function TarjetaEnlaceRegistro({ colegioId, sinRed }: { colegioId?: string; sinRed: boolean }) {
  const carga = useCarga(() => listarEnlacesRegistro(colegioId), `enlaces-${colegioId ?? 'propio'}`);
  const [dias, setDias] = useState('30');
  const [cupo, setCupo] = useState('30');
  const [creando, setCreando] = useState(false);
  const [aviso, setAviso] = useState<{ ok: boolean; texto: string }>();
  const [ocupado, setOcupado] = useState<string>();

  // La base no tiene la 029 (o todavía no cargó): la tarjeta no se muestra.
  if (!carga.datos) return null;
  const enlaces = carga.datos;

  const crear = async () => {
    setCreando(true);
    setAviso(undefined);
    try {
      await crearEnlaceRegistro({ colegio: colegioId, dias: Number(dias), cupo: Number(cupo) });
      carga.recargar();
      setAviso({ ok: true, texto: 'Enlace creado: cópielo y compártalo con los docentes.' });
    } catch (e) {
      setAviso({ ok: false, texto: textoAccion(e) });
    } finally {
      setCreando(false);
    }
  };
  const copiarEnlace = async (e: EnlaceRegistro) => {
    const ok = await copiar(direccionRegistro(e.codigo));
    setAviso(ok ? { ok: true, texto: 'Enlace copiado.' } : { ok: false, texto: 'No se pudo copiar, así que seleccione el código y cópielo a mano.' });
  };
  const desactivar = async (e: EnlaceRegistro) => {
    setOcupado(e.id);
    setAviso(undefined);
    try {
      await desactivarEnlaceRegistro(e.id);
      carga.recargar();
      setAviso({ ok: true, texto: 'Enlace desactivado: ya no deja registrarse.' });
    } catch (falla) {
      setAviso({ ok: false, texto: textoAccion(falla) });
    } finally {
      setOcupado(undefined);
    }
  };

  const visibles = enlaces.slice(0, 5);
  return (
    <Panel titulo="Enlace de registro">
      <div className="registro-enlace">
      <p className="sec">Los docentes crean su propia cuenta con este enlace, y entran como docentes del colegio.</p>
      {visibles.length > 0 && (
        <ul className="lista" aria-label="Enlaces de registro">
          {visibles.map((e) => {
            const estado = estadoEnlace(e);
            return (
              <li key={e.id} className="item">
                <div className="item__texto">
                  <span className="item__nombre">
                    <span className="codigo-registro">{verCodigoRegistro(e.codigo)}</span>
                    <span className={`etiqueta ${estado.clase}`}>{estado.texto}</span>
                  </span>
                  <span className="meta">
                    Usado por {e.usados} de {e.cupo} · vence el {fecha(e.vence)}
                  </span>
                </div>
                <div className="item__acciones">
                  {e.vigente && (
                    <Boton variante="primario" icono="copiar" onClick={() => void copiarEnlace(e)}>
                      Copiar enlace
                    </Boton>
                  )}
                  {e.activo && <Confirmar etiqueta="Desactivar" pregunta="¿Desactivar el enlace?" si="Sí, desactivar" disabled={sinRed || ocupado === e.id} alConfirmar={() => void desactivar(e)} />}
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <div className="formulario">
        <CampoOpciones id="enlace-dias" etiqueta="Dura" valor={dias} alCambiar={setDias} opciones={DIAS} />
        <CampoOpciones id="enlace-cupo" etiqueta="Cupo" valor={cupo} alCambiar={setCupo} opciones={CUPOS} />
        <Boton variante={visibles.length ? 'secundario' : 'primario'} onClick={() => void crear()} disabled={creando || sinRed}>
          {creando ? 'Creando…' : 'Crear enlace'}
        </Boton>
      </div>
      <p className={`mensaje ${aviso?.ok ? 'mensaje--ok' : 'mensaje--error'}`} role={aviso?.ok ? 'status' : 'alert'}>
        {aviso?.texto}
      </p>
      {carga.error && <p className="mensaje mensaje--error" role="alert">{carga.error}</p>}
      </div>
    </Panel>
  );
}
