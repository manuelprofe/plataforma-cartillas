// Lo que el docente imprime (regla 9; esqueleto §2.5): las tarjetas de entrada, 8 por hoja carta,
// y la lista del grupo para marcar estrellas. En pantalla es una vista previa; la hoja sale con
// @media print (docente.css). El PIN nunca se pinta en pantalla: sus tres imágenes solo aparecen
// al imprimir, y solo para los niños cuyo PIN se generó en esta sesión (la base no lo guarda legible).
import { useEffect, useState } from 'react';
import { DibujoPin } from '../entrada/pin';
import { Boton, Encabezado, Panel, Vacio } from './base';
import { Confirmar, textoAccion, useTitulo } from './comun';
import { cambiarPin, codigoDe, darCodigos, pinDe, renovarTarjeta, traerCodigos, URL_PUBLICA, type GrupoDoc, type Nino, type Paquete } from './docente';
import { Cara } from './docenteComun';
import { crearQr, trazoQr } from './qr';
import { FirmaHoja } from '../marca/FirmaHoja';

const rutaGrupo = (id: string, sub = '') => `/docente/grupos/${encodeURIComponent(id)}${sub}`;

/** Recuerda en memoria (solo en esta visita, sin guardar ningún PIN) qué niños ya se mandaron a imprimir. */
const tarjetasImpresas = new Set<string>();

export const tarjetaImpresa = (id: string) => tarjetasImpresas.has(id);
export const marcarTarjetasImpresas = (ids: readonly string[]) => {
  for (const id of ids) tarjetasImpresas.add(id);
};
export const desmarcarTarjetaImpresa = (id: string) => {
  tarjetasImpresas.delete(id);
};

function Qr({ texto }: { texto: string }) {
  const { trazo, lado } = trazoQr(crearQr(texto));
  return (
    <svg className="qr" viewBox={`0 0 ${lado} ${lado}`} role="img" aria-label={`Código QR de ${texto}`} shapeRendering="crispEdges">
      <rect width={lado} height={lado} fill="#fff" />
      <path d={trazo} fill="#000" />
    </svg>
  );
}

const SIN_HTTPS = URL_PUBLICA.replace(/^https?:\/\//, '');

function TarjetaEntrada({ nino, grupo, paquete, pin, codigo }: { nino: Nino; grupo: GrupoDoc; paquete: Paquete; pin: string; codigo?: string }) {
  return (
    <article className="tarjeta-caja">
      <div className="tarjeta">
        <div className="tarjeta__quien">
          <Cara paquete={paquete} avatar={nino.avatar} className="tarjeta__cara" />
          <p>
            <strong>{nino.apodo}</strong>
            <span>Grupo {grupo.nombre}</span>
          </p>
        </div>
        <div className="tarjeta__qr">
          {/* Con código propio, el cuadro lleva al niño directo a su clave; sin él, al código del grupo. */}
          <Qr texto={`${URL_PUBLICA}/t/${codigo ?? grupo.codigo}`} />
          <p className={`tarjeta__codigo${codigo ? ' tarjeta__codigo--nino' : ''}`}>{codigo ?? grupo.codigo}</p>
        </div>
        {codigo ? (
          <ol className="tarjeta__pasos">
            <li>Escanee el cuadro, o escriba el código en {SIN_HTTPS}</li>
            <li>Toque sus tres imágenes en orden.</li>
          </ol>
        ) : (
          <ol className="tarjeta__pasos">
            <li>Escanee el cuadro, o escriba el código en {SIN_HTTPS}</li>
            <li>Toque la cara del niño.</li>
            <li>Toque sus tres imágenes en orden.</li>
          </ol>
        )}
        <div className="tarjeta__pin">
          <span className="tarjeta__pin-titulo">Su clave</span>
          {/* En pantalla, tres recuadros vacíos; las imágenes solo salen en la hoja impresa. */}
          {[0, 1, 2].map((i) => (
            <span key={i} className="tarjeta__imagen">
              <span className="solo-pantalla" />
              <span className="solo-impresion">
                <DibujoPin cifra={Number(pin[i])} tam={64} />
              </span>
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function Tarjetas({ grupo, ninos, paquete, solo, sinRed }: { grupo: GrupoDoc; ninos: Nino[]; paquete: Paquete; solo?: string; sinRed: boolean }) {
  useTitulo(`Tarjetas · ${grupo.nombre}`);
  const [, repintar] = useState(0);
  const [preguntar, setPreguntar] = useState(false);
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState<string>();
  // Códigos propios de los niños (migraciones 030 y 032): si no se pueden leer, la tarjeta sale con el código del grupo.
  useEffect(() => {
    if (sinRed) return;
    let vivo = true;
    traerCodigos(grupo.id)
      .catch(() => undefined)
      .then(() => vivo && repintar((v) => v + 1));
    return () => {
      vivo = false;
    };
  }, [grupo.id, sinRed]);
  const elegidos = solo ? ninos.filter((n) => n.id === solo) : ninos;
  const listos = elegidos.filter((n) => pinDe(n.id));
  const sinPin = elegidos.filter((n) => !pinDe(n.id));
  const sinAutorizar = elegidos.filter((n) => !n.autorizacion);
  const sinCodigo = elegidos.filter((n) => !codigoDe(n.id));
  const listosSinImprimir = listos.filter((n) => !tarjetaImpresa(n.id));

  const darCodigosAlGrupo = async () => {
    setOcupado(true);
    setError(undefined);
    try {
      await darCodigos(grupo.id);
    } catch (e) {
      setError(textoAccion(e));
    } finally {
      setOcupado(false);
      repintar((v) => v + 1);
    }
  };

  const renovar = async (id: string) => {
    setOcupado(true);
    setError(undefined);
    try {
      await renovarTarjeta(id);
      desmarcarTarjetaImpresa(id);
    } catch (e) {
      setError(textoAccion(e));
    } finally {
      setOcupado(false);
      repintar((v) => v + 1);
    }
  };

  const generar = async () => {
    setOcupado(true);
    setError(undefined);
    try {
      for (const n of sinPin) {
        await cambiarPin(n.id);
        desmarcarTarjetaImpresa(n.id);
      }
    } catch (e) {
      setError(textoAccion(e));
    } finally {
      setOcupado(false);
      repintar((v) => v + 1);
    }
  };

  const imprimir = () => {
    window.print();
    // El navegador no dice si se canceló la impresión: el aviso del PIN solo se quita cuando el docente lo confirma.
    if (listosSinImprimir.length > 0) setPreguntar(true);
  };
  const confirmarImpresas = () => {
    marcarTarjetasImpresas(listos.map((n) => n.id));
    setPreguntar(false);
  };

  return (
    <>
      <div className="no-imprimir">
        <Encabezado titulo={solo && elegidos[0] ? `Tarjeta de ${elegidos[0].apodo}` : 'Tarjetas de entrada'} meta="Ocho por hoja carta, con línea de corte." volver={{ ruta: rutaGrupo(grupo.id), etiqueta: `Grupo ${grupo.nombre}` }} />
      </div>
      {elegidos.length === 0 ? (
        <Panel>
          <Vacio
            titulo="Todavía no hay tarjetas para imprimir"
            texto="Todavía no hay niños en este grupo, así que puede agregarlos con sus nombres o apodos y volver aquí para sacar sus tarjetas."
          >
            <Boton variante="primario" icono="crear" ruta={rutaGrupo(grupo.id)}>
              Agregar niños
            </Boton>
          </Vacio>
        </Panel>
      ) : (
        <>
          <div className="no-imprimir imprimir-cabeza">
            <Panel>
              {listosSinImprimir.length > 0 &&
                (preguntar ? (
                  <div className="nota" role="status">
                    <p>¿Se imprimieron las tarjetas?</p>
                    <div className="acciones">
                      <Boton onClick={confirmarImpresas}>Sí</Boton>
                      <Boton onClick={() => setPreguntar(false)}>Todavía no</Boton>
                    </div>
                  </div>
                ) : (
                  <p className="nota" role="status">
                    Imprima hoy las tarjetas: el PIN no se vuelve a mostrar.
                  </p>
                ))}
              <p className="sec">El PIN de cada niño no se ve en pantalla porque sus tres imágenes aparecen solo en la hoja impresa.</p>
              {sinPin.length > 0 && (
                <div className="nota" role="status">
                  <p>
                    {listos.length === 0
                      ? 'Al recargar o cerrar la página, los PIN anteriores ya no se pueden volver a mostrar por seguridad.'
                      : `${sinPin.length === 1 ? '1 niño no tiene' : `${sinPin.length} niños no tienen`} el PIN disponible en esta visita porque ya se recargó o cerró la página.`}
                  </p>
                  <p>
                    Para poner {sinPin.length === 1 ? 'un PIN nuevo' : 'PIN nuevos'}, toque «{sinPin.length === 1 ? 'Generar un PIN nuevo' : `Generar PIN nuevos para ${sinPin.length} niños`}» abajo e imprima la hoja en esa misma visita. Si solo lo necesita para un niño, también puede abrir sus opciones en el grupo y tocar «Cambiar PIN».
                  </p>
                </div>
              )}
              {sinAutorizar.length > 0 && (
                <p className="nota" role="status">
                  {sinAutorizar.length === 1
                    ? `${sinAutorizar[0].apodo} no puede entrar todavía: falta la autorización. Marque su autorización en el grupo cuando la familia la firme.`
                    : `${sinAutorizar.length} niños no pueden entrar todavía: falta la autorización (${sinAutorizar.map((n) => n.apodo).join(', ')}). Marque su autorización en el grupo cuando la familia la firme.`}
                </p>
              )}
              {sinPin.length > 0 && (
                <div className="item__acciones">
                  <Confirmar
                    principal={listos.length === 0}
                    etiqueta={sinPin.length === 1 ? 'Generar un PIN nuevo' : `Generar PIN nuevos para ${sinPin.length} niños`}
                    pregunta="¿Generar PIN nuevos? Las tarjetas anteriores de estos niños dejan de servir."
                    si="Sí, generar"
                    disabled={sinRed || ocupado}
                    alConfirmar={() => void generar()}
                  />
                  {sinRed && <span className="meta">Necesita internet</span>}
                </div>
              )}
              {sinCodigo.length > 0 && !sinRed && (
                <>
                  <p className="meta">Para la clase basta el código del grupo. El código propio es para entrar directo.</p>
                  <div className="item__acciones">
                    <Boton variante="secundario" icono="crear" disabled={ocupado} onClick={() => void darCodigosAlGrupo()}>
                      {sinCodigo.length === 1 ? 'Dar su código al niño' : `Dar código a ${sinCodigo.length} niños`}
                    </Boton>
                    <span className="meta">Con su código propio, el QR de la tarjeta lleva al niño directo a su clave.</span>
                  </div>
                </>
              )}
              {solo && elegidos[0] && codigoDe(elegidos[0].id) && (
                <div className="item__acciones">
                  <Confirmar
                    etiqueta="Renovar la tarjeta"
                    pregunta="¿Renovar la tarjeta? El código y el PIN cambian, la tarjeta anterior deja de servir y el niño sale de los otros celulares donde había entrado."
                    si="Sí, renovar"
                    disabled={sinRed || ocupado}
                    alConfirmar={() => void renovar(elegidos[0].id)}
                  />
                </div>
              )}
              <p className="mensaje mensaje--error" role="alert">
                {error}
              </p>
              <div className="acciones">
                {listos.length > 0 && (
                  <Boton variante="primario" icono="imprimir" onClick={imprimir}>
                    Imprimir {listos.length === 1 ? 'la tarjeta' : `${listos.length} tarjetas`}
                  </Boton>
                )}
                {!solo && (
                  <Boton variante="secundario" icono="imprimir" ruta={rutaGrupo(grupo.id, '/lista')}>
                    Imprimir lista en papel
                  </Boton>
                )}
              </div>
            </Panel>
          </div>
          <div className="tarjetas imprimible papel">
            {listos.map((n) => (
              <TarjetaEntrada key={n.id} nino={n} grupo={grupo} paquete={paquete} pin={pinDe(n.id)!} codigo={codigoDe(n.id)} />
            ))}
          </div>
          <FirmaHoja />
        </>
      )}
    </>
  );
}

/** Cuántas fechas lleva la lista: ocho clases bastan para un período. */
const FECHAS = 8;

export function ListaEstrellas({ grupo, ninos, soloLectura = false }: { grupo: GrupoDoc; ninos: Nino[]; soloLectura?: boolean }) {
  useTitulo(`Lista · ${grupo.nombre}`);
  const volver = soloLectura
    ? { ruta: '/docente/grupos', etiqueta: 'Mis grupos' }
    : { ruta: rutaGrupo(grupo.id), etiqueta: `Grupo ${grupo.nombre}` };
  return (
    <>
      <div className="no-imprimir">
        <Encabezado titulo="Lista para calcomanías" meta="En orden alfabético, con casillas para participar y colaborar por fecha." volver={volver} />
        {ninos.length > 0 && (
          <div className="imprimir-cabeza">
            <Boton variante="primario" icono="imprimir" onClick={() => window.print()}>
              Imprimir lista
            </Boton>
          </div>
        )}
      </div>
      {ninos.length === 0 ? (
        <Panel>
          <Vacio
            titulo="Todavía no hay niños en esta lista"
            texto={
              soloLectura
                ? 'Este grupo archivado no tiene niños registrados para imprimir la lista.'
                : 'Todavía no hay niños en este grupo, así que puede agregarlos con sus nombres o apodos para imprimir la lista de calcomanías.'
            }
          >
            {!soloLectura && (
              <Boton variante="primario" icono="crear" ruta={rutaGrupo(grupo.id)}>
                Agregar niños
              </Boton>
            )}
          </Vacio>
        </Panel>
      ) : (
        <div className="imprimible lista-hoja">
          <h2 className="solo-impresion">Lista del grupo {grupo.nombre} · Calcomanías</h2>
          <p className="meta lista-hoja__ayuda">P: participar (mano levantada) y C: colaborar (dos manos); como cada casilla es una calcomanía, marque la casilla en la fecha de la clase y páselas a la plataforma después.</p>
          <div className="lista-hoja__tabla">
            <table>
              <thead>
                <tr>
                  <th scope="col" rowSpan={2}>
                    Apodo
                  </th>
                  {Array.from({ length: FECHAS }, (_, i) => (
                    <th key={i} scope="colgroup" colSpan={2} className="fecha-celda">
                      <span className="solo-impresion">Fecha</span>
                      <span className="solo-pantalla">Fecha {i + 1}</span>
                    </th>
                  ))}
                </tr>
                <tr>
                  {Array.from({ length: FECHAS }, (_, i) => (
                    <FragmentoPC key={i} />
                  ))}
                </tr>
              </thead>
              <tbody>
                {ninos.map((n) => (
                  <tr key={n.id}>
                    <th scope="row">{n.apodo}</th>
                    {Array.from({ length: FECHAS * 2 }, (_, i) => (
                      <td key={i}>
                        <span className="caja-marca" />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <FirmaHoja />
        </div>
      )}
    </>
  );
}

function FragmentoPC() {
  return (
    <>
      <th scope="col" className="pc">
        P
      </th>
      <th scope="col" className="pc">
        C
      </th>
    </>
  );
}
