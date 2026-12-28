// Prueba en pantalla de «Juegos en el aula» (/docente/juegos/aula): entradas desde Clase, Preparar > Juegos
// y Crear > Juego; siete juegos con «Jugar» y «¿Cómo se juega?»; apertura con uno y dos temas; Naves con otras
// cartillas; juegos sin material; sin grupos creados; medidas >= 48 px y sin desborde en 390×844 y 1366×768.
// Uso: `npm run build`, luego `node scripts/pruebas/juegos-lugar.mjs`.
import { chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';

const url = (ruta) => new URL(ruta, URL_APP).href;
const hoyCo = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(new Date());

const fallos = [];
const comprobar = (ok, texto) => {
  console.log(ok ? 'bien ' : 'FALLA', texto);
  if (!ok) fallos.push(texto);
};

const foto = (pagina, nombre) => pagina.screenshot({ path: `${CAPTURAS}/${nombre}.png` });
const minuscula = (t) => String(t ?? '').replace(/\s+/g, ' ').trim().toLowerCase();
const limpiar = (t) => String(t ?? '').replace(/\s+/g, ' ').trim();

const GRADOS_ETIQUETA = {
  '0': 'Transición',
  '1': '1.°',
  '2': '2.°',
  '3': '3.°',
  '4': '4.°',
  '5': '5.°',
};

const MATERIAS_NOMBRE = {
  matematicas: 'Matemáticas',
  espanol: 'Español',
  ingles: 'Inglés',
  artistica: 'Artística',
};

const JUEGOS_ESPERADOS = [
  { id: 'ruleta', nombre: 'Ruleta de retos', selectorJuego: '.jp--ruleta .jp__rueda' },
  { id: 'bingo', nombre: 'Bingo del salón', selectorJuego: '.jp--bingo .jp__bola' },
  { id: 'memoria', nombre: 'Memoria gigante', selectorJuego: '.jp--memoria .jp__carta' },
  { id: 'naves', nombre: 'Naves por equipos', selectorJuego: '.nv--jugar .nv__tarjeta-pregunta' },
  { id: 'intruso', nombre: 'El intruso', selectorJuego: '.jp--intruso .jp__cuadro' },
  { id: 'semaforo', nombre: 'Semáforo express', selectorJuego: '.jp--semaforo .jp__vf-boton' },
  { id: 'secuencia', nombre: '¿Qué falta en la secuencia?', selectorJuego: '.jp--secuencia .jp__opcion' },
];

const ESTRATEGIAS_RULETA = new Set([
  'simon-dice',
  'mimica-del-tema',
  'escalera-de-palabras',
  'dialogo-en-parejas',
  'lectura-compartida',
  'relevos-de-tarjetas',
  'cuaderno-de-evidencias',
  'ordena-la-fila',
]);

/** Replica la conversión de comillas de src/comillas.ts para comparar textos con lo que pinta la app. */
function comillas(t) {
  if (!t.includes('"') || t.includes('<') || t.includes('="')) return t;
  return t.replace(/"([^"]+)"/g, (_, dentro) => `«${dentro.replace(/«/g, '“').replace(/»/g, '”')}»`);
}

async function fetchJson(ruta) {
  const r = await fetch(url(ruta));
  if (!r.ok) throw new Error(`HTTP ${r.status} al pedir ${ruta}`);
  return JSON.parse(await r.text(), (_, v) => (typeof v === 'string' ? comillas(v) : v));
}

function partirCartilla(id) {
  const [materia, grado] = id.split('-');
  return {
    materia,
    grado,
    materiaNombre: MATERIAS_NOMBRE[materia] ?? materia,
    gradoEtiqueta: GRADOS_ETIQUETA[grado] ?? `${grado}.°`,
  };
}

function gradosDe(texto) {
  const partes = String(texto ?? '').split(' a ').map((p) => (/Transici/i.test(p) ? 0 : parseInt(p, 10)));
  const a = Number.isFinite(partes[0]) ? partes[0] : 0;
  return [a, Number.isFinite(partes[1]) ? partes[1] : a];
}

function esComparativaSinReferencia(pregunta, frase) {
  if (frase && /[,;·]/.test(frase)) return false;
  const p = minuscula(pregunta);
  if (/\b(?:mayor|menor|más|mas|menos)\s+(?:de\s+\d|que\b)/.test(p)) return false;
  if (/\b(?:más|mas|menos)\s+[a-záéíóúüñ]+\s+que\b/.test(p)) return false;
  if (/\b(?:antes|después|despues)\s+de(?:l)?\b/.test(p)) return false;
  return (
    /\b(?:el|la|los|las)\s+(?:mayor|menor|más|mas|menos|primer[oa]?|últim[oa]|ultim[oa])\b/.test(p) ||
    /\b(?:es|son|está|esta|están|estan)\s+(?:mayor|menor|mayores|menores|más|mas|menos)\b/.test(p) ||
    /\b(?:hay|tiene|tienen|pesa|pesan|mide|miden|dura|duran|vale|valen|cuesta|cuestan)\s+(?:más|mas|menos)\b/.test(p) ||
    /\b(?:va|viene|ocurre|pasa|sucede|sigue|queda)\s+(?:primero|primera|antes|después|despues|al\s+final|últim[oa]|ultim[oa])\b/.test(p) ||
    /\b(?:mayor|menor)\s+de\s+tod[ao]s\b/.test(p) ||
    /\bde\s+est[ao]s\b.*\b(?:más|mas|menos|mayor|menor)\b/.test(p)
  );
}

function huecoPosible(piezas, k) {
  if (k < 1 || piezas.length - k < 3) return false;
  return new Set(piezas.slice(k + 1).map((p) => p.clave).filter((c) => c !== piezas[k].clave)).size >= 2;
}

function proximoHueco(piezas, desde) {
  for (let k = Math.max(1, desde); piezas.length - k >= 3; k++) {
    if (huecoPosible(piezas, k)) return k;
  }
  return -1;
}

/** Firma estable de una pregunta de Naves para identificar de qué tema viene y cuál es su opción correcta. */
function firmaPreguntaNave(pregunta, frase, opcionesTexto) {
  const ops = opcionesTexto.map(minuscula).sort().join('||');
  return `${minuscula(pregunta)}@@${minuscula(frase ?? '')}@@${ops}`;
}

/** Extrae las preguntas válidas de Naves de un repaso, replicando src/proyectar/juegos/preguntasNaves.ts. */
function extraerPreguntasNaves(repaso) {
  if (!repaso) return [];
  const res = [];
  for (const ej of repaso.ejercicios ?? []) {
    if (ej.tipo === 'escoger' || ej.tipo === 'completar') {
      if ((ej.opciones?.length ?? 0) !== 3 || ej.correcta < 0 || ej.correcta >= 3) continue;
      if (ej.opciones.some((o) => o.tam)) continue;
      const opciones = ej.opciones.map((o) => limpiar(o.texto ?? o.voz ?? ''));
      res.push({
        pregunta: limpiar(ej.pregunta ?? ''),
        frase: ej.frase !== undefined ? limpiar(ej.frase) : '',
        opciones,
        correctaTexto: opciones[ej.correcta],
        firma: firmaPreguntaNave(ej.pregunta ?? '', ej.frase ?? '', opciones),
      });
    } else if (ej.tipo === 'unir') {
      if (ej.oir || (ej.parejas?.length ?? 0) < 3) continue;
      const bs = ej.parejas.map((p) => minuscula(p.b));
      if (new Set(bs).size < ej.parejas.length) continue;
      for (const par of ej.parejas) {
        res.push({
          esUnir: true,
          pregunta: '¿Cuál corresponde?',
          frase: limpiar(par.a),
          opciones: [],
          correctaTexto: limpiar(par.b),
          firma: `unir@@${minuscula(par.a)}@@${minuscula(par.b)}`,
        });
      }
    }
  }
  return res;
}

function contarSemaforo(repaso) {
  if (!repaso) return 0;
  let total = 0;
  for (const e of repaso.ejercicios ?? []) {
    if (e.tipo !== 'escoger' && e.tipo !== 'completar') continue;
    if (e.oye || e.opciones?.some((o) => o.tam)) continue;
    if (e.tipo === 'escoger' && esComparativaSinReferencia(e.pregunta, e.frase)) continue;
    const completar = e.tipo === 'completar';
    const buena = e.opciones?.[e.correcta];
    const mostrable = (o) => Boolean(o?.texto?.trim() || o?.dibujos?.length);
    const claveOp = (o) => `${minuscula(o?.texto ?? '')}|${(o?.dibujos ?? []).join(',')}`;
    if (!buena || !mostrable(buena) || (completar && (!buena.texto?.trim() || !e.frase?.includes('___')))) continue;
    const malas = e.opciones.filter(
      (o, k) => k !== e.correcta && mostrable(o) && claveOp(o) !== claveOp(buena) && (!completar || Boolean(o.texto?.trim())),
    );
    if (malas.length > 0) total++;
  }
  return total;
}

const CONECTOR_COORD = /^(?:y|e|o|u|con|and|or|with)$/i;

function esCoordinadaAmbigua(pregunta, piezas, junto) {
  if (junto || piezas.length < 5 || String(pregunta ?? '').includes('«')) return false;
  for (let c = 2; c <= piezas.length - 2; c++) {
    const txt = piezas[c].texto?.trim();
    if (txt && CONECTOR_COORD.test(txt) && piezas[c - 1].texto && piezas[c + 1].texto) return true;
  }
  return false;
}

function contarSecuencias(repaso) {
  if (!repaso) return 0;
  let total = 0;
  for (const e of repaso.ejercicios ?? []) {
    if (e.tipo !== 'ordenar' || e.oye || (e.piezas?.length ?? 0) < 4) continue;
    const piezas = e.piezas.map((p, i) => {
      const cara = e.caras?.[i];
      const texto = cara?.texto ?? (cara?.dibujo ? undefined : p);
      const dibujo = cara?.dibujo;
      return { clave: texto ? `t:${minuscula(texto)}` : `d:${dibujo ?? p}`, texto };
    });
    if (esCoordinadaAmbigua(e.pregunta, piezas, Boolean(e.junto))) continue;
    if (proximoHueco(piezas, 1) >= 0) total++;
  }
  return total;
}

function agruparPorPeriodo(indice, pensum) {
  const conArchivo = (indice?.temas ?? []).filter((t) => t.archivo);
  const baseTemas = conArchivo.length > 0 ? conArchivo : (indice?.temas ?? []);
  if (baseTemas.length === 0) return [];
  if (!pensum) return [{ numero: 1, temas: baseTemas }];
  const mapaUnidad = new Map();
  for (const u of pensum.unidades ?? []) mapaUnidad.set(u.id, u.periodo?.['4'] ?? 1);
  const grupos = new Map();
  for (const t of baseTemas) {
    const num = (t.unidad ? mapaUnidad.get(t.unidad) : undefined) ?? 1;
    const lista = grupos.get(num) ?? [];
    lista.push(t);
    grupos.set(num, lista);
  }
  return [...grupos.entries()]
    .sort(([a], [b]) => a - b)
    .map(([numero, temas]) => ({ numero, temas }));
}

function palabrasUnicasDe(docs) {
  const vistos = new Set();
  const res = [];
  for (const d of docs) {
    for (const p of d?.palabras ?? []) {
      if (!p.en || !p.imagen) continue;
      const k = minuscula(p.en);
      if (vistos.has(k)) continue;
      vistos.add(k);
      res.push({ clave: k, texto: p.en.trim(), es: (p.es ?? '').trim(), imagen: p.imagen, tema: d.id });
    }
  }
  return res;
}

const cacheCartillas = new Map();

async function cargarInfoCartilla(cartillaId, repasosCatalogo, estrategias) {
  if (cacheCartillas.has(cartillaId)) return cacheCartillas.get(cartillaId);
  const promesa = (async () => {
    const [indice, pensum] = await Promise.all([
      fetchJson(`/cartillas/${cartillaId}/materiales/indice.json`).catch(() => null),
      fetchJson(`/cartillas/${cartillaId}/pensum.json`).catch(() => null),
    ]);
    if (!indice) return null;
    const periodos = agruparPorPeriodo(indice, pensum);
    const conRepaso = new Set(repasosCatalogo[cartillaId] ?? []);
    const docs = new Map();
    const repasos = new Map();
    const temasConArchivo = indice.temas.filter((t) => t.archivo);
    await Promise.all([
      ...temasConArchivo.map(async (t) => {
        const d = await fetchJson(`/cartillas/${cartillaId}/${t.archivo}`).catch(() => null);
        if (d) docs.set(t.id, d);
      }),
      ...temasConArchivo
        .filter((t) => conRepaso.has(t.id))
        .map(async (t) => {
          const r = await fetchJson(`/cartillas/${cartillaId}/repasos/${t.id}.json`).catch(() => null);
          if (r) repasos.set(t.id, r);
        }),
    ]);

    const { materiaNombre, grado } = partirCartilla(cartillaId);
    const gradoNum = Number(grado);
    const retosDisp = estrategias.filter(
      (e) =>
        ESTRATEGIAS_RULETA.has(e.id) &&
        e.materias?.includes(materiaNombre) &&
        gradoNum >= gradosDe(e.grados)[0] &&
        gradoNum <= gradosDe(e.grados)[1],
    ).length;

    const evaluarTemas = (listaTemas) => {
      const listaDocs = listaTemas.map((t) => docs.get(t.id)).filter(Boolean);
      const items = palabrasUnicasDe(listaDocs);
      const imagenesUnicas = new Set(items.map((i) => i.imagen)).size;
      const naves = listaTemas.reduce((acc, t) => acc + extraerPreguntasNaves(repasos.get(t.id)).length, 0);
      const semaforo = listaTemas.reduce((acc, t) => acc + contarSemaforo(repasos.get(t.id)), 0);
      const secuencia = listaTemas.reduce((acc, t) => acc + contarSecuencias(repasos.get(t.id)), 0);
      const intruso =
        docs.size >= 2 &&
        listaTemas.some((t) => {
          const propios = palabrasUnicasDe([docs.get(t.id)].filter(Boolean));
          return new Set(propios.map((p) => p.imagen)).size >= 3;
        });
      return {
        ruleta: items.length >= 3 && retosDisp >= 3,
        bingo: items.length >= 9,
        memoria: imagenesUnicas >= 6,
        naves: naves > 0,
        intruso,
        semaforo: semaforo >= 5,
        secuencia: secuencia > 0,
      };
    };

    const porTema = new Map();
    const porPeriodoEval = new Map();
    for (const per of periodos) {
      porPeriodoEval.set(per.numero, evaluarTemas(per.temas));
      for (const t of per.temas) {
        porTema.set(t.id, {
          periodo: per.numero,
          tema: t,
          disponible: evaluarTemas([t]),
          palabras: palabrasUnicasDe([docs.get(t.id)].filter(Boolean)),
          preguntasNaves: extraerPreguntasNaves(repasos.get(t.id)),
        });
      }
    }
    return { cartilla: cartillaId, periodos, docs, repasos, porTema, porPeriodoEval };
  })();
  cacheCartillas.set(cartillaId, promesa);
  return promesa;
}

/** Inspecciona las cartillas reales servidas por vite preview para escoger casos exactos y deterministas. */
async function descubrirCasos() {
  const [catalogoRaw, repasosCatalogo, estrategiasRaw] = await Promise.all([
    fetchJson('/cartillas/catalogo.json'),
    fetchJson('/cartillas/repasos.json'),
    fetchJson('/biblioteca/estrategias.json').catch(() => ({ estrategias: [] })),
  ]);
  const todasIds = (catalogoRaw.cartillas ?? catalogoRaw).map((c) => c.id);
  const estrategias = estrategiasRaw.estrategias ?? [];
  const priorizadas = (preferidas) => [
    ...preferidas.filter((id) => todasIds.includes(id)),
    ...todasIds.filter((id) => !preferidas.includes(id)),
  ];

  // 1. Un solo tema con los 7 juegos encendidos (preferir ingles-3/escuela si cumple).
  let casoSiete = null;
  let mejorSiete = null;
  for (const id of priorizadas(['ingles-3', 'ingles-5', 'matematicas-2', 'espanol-5', 'matematicas-3', 'espanol-3'])) {
    const info = await cargarInfoCartilla(id, repasosCatalogo, estrategias);
    if (!info) continue;
    for (const per of info.periodos) {
      for (const t of per.temas) {
        const reg = info.porTema.get(t.id);
        const encendidos = JUEGOS_ESPERADOS.filter((j) => reg.disponible[j.id]).length;
        const candidato = { cartilla: id, periodo: per.numero, tema: t, encendidos };
        if (!mejorSiete || encendidos > mejorSiete.encendidos) mejorSiete = candidato;
        if (encendidos === 7) {
          casoSiete = candidato;
          break;
        }
      }
      if (casoSiete) break;
    }
    if (casoSiete) break;
  }
  casoSiete ??= mejorSiete;

  // 2. Dos temas del mismo periodo donde Bingo (<=16 palabras) y Naves usen material exclusivo de ambos.
  let casoDosTemas = null;
  for (const id of priorizadas(['ingles-3', 'ingles-5', 'matematicas-2', 'matematicas-3', 'espanol-3', 'matematicas-1'])) {
    const info = await cargarInfoCartilla(id, repasosCatalogo, estrategias);
    if (!info) continue;
    for (const per of info.periodos) {
      if (per.temas.length < 2) continue;
      for (let i = 0; i < per.temas.length; i++) {
        for (let j = i + 1; j < per.temas.length; j++) {
          const t1 = per.temas[i];
          const t2 = per.temas[j];
          const r1 = info.porTema.get(t1.id);
          const r2 = info.porTema.get(t2.id);
          if (r1.palabras.length === 0 || r2.palabras.length === 0) continue;
          if (r1.palabras.length >= 16) continue;
          const set1 = new Set(r1.palabras.map((p) => p.clave));
          const set2 = new Set(r2.palabras.map((p) => p.clave));
          const combinadas = palabrasUnicasDe([info.docs.get(t1.id), info.docs.get(t2.id)].filter(Boolean)).slice(0, 16);
          if (combinadas.length < 9) continue;
          const solo1 = combinadas.filter((p) => set1.has(p.clave) && !set2.has(p.clave));
          const solo2 = combinadas.filter((p) => set2.has(p.clave) && !set1.has(p.clave));
          if (solo1.length === 0 || solo2.length === 0) continue;

          const p1 = r1.preguntasNaves;
          const p2 = r2.preguntasNaves;
          if (p1.length < 2 || p2.length < 2) continue;
          const firmas1 = new Set(p1.map((x) => x.firma));
          const firmas2 = new Set(p2.map((x) => x.firma));
          const exc1 = p1.filter((x) => !firmas2.has(x.firma));
          const exc2 = p2.filter((x) => !firmas1.has(x.firma));
          if (exc1.length === 0 || exc2.length === 0) continue;

          const candidato = {
            cartilla: id,
            periodo: per.numero,
            todoElPeriodo: per.temas.length === 2,
            tema1: t1,
            tema2: t2,
            soloPalabras1: new Set(solo1.map((p) => p.clave)),
            soloPalabras2: new Set(solo2.map((p) => p.clave)),
            preguntas1: p1,
            preguntas2: p2,
          };
          if (!casoDosTemas || Math.min(exc1.length, exc2.length) >= 3) {
            casoDosTemas = candidato;
            if (Math.min(exc1.length, exc2.length) >= 3) break;
          }
        }
        if (casoDosTemas && Math.min(casoDosTemas.preguntas1.length, casoDosTemas.preguntas2.length) >= 3) break;
      }
      if (casoDosTemas && Math.min(casoDosTemas.preguntas1.length, casoDosTemas.preguntas2.length) >= 3) break;
    }
    if (casoDosTemas && Math.min(casoDosTemas.preguntas1.length, casoDosTemas.preguntas2.length) >= 3) break;
  }

  // 3. Naves en ingles-5 y matematicas-1 (dos cartillas que no son matematicas-3 ni espanol-3).
  const buscarTemaNaves = async (cartillaId) => {
    const info = await cargarInfoCartilla(cartillaId, repasosCatalogo, estrategias);
    if (!info) return null;
    for (const per of info.periodos) {
      for (const t of per.temas) {
        const reg = info.porTema.get(t.id);
        if (reg.preguntasNaves.length > 0) return { cartilla: cartillaId, periodo: per.numero, tema: t };
      }
    }
    return null;
  };
  const casoNavesIngles5 = await buscarTemaNaves('ingles-5');
  const casoNavesMatematicas1 = await buscarTemaNaves('matematicas-1');

  // 4. Un tema con al menos un juego sin material en el tema NI en el periodo (!disponible && !alcanzaPeriodo).
  let casoSinMaterial = null;
  const ordenSinMat = ['secuencia', 'semaforo', 'bingo', 'memoria', 'naves', 'intruso', 'ruleta'];
  for (const id of priorizadas(['artistica-2', 'artistica-0', 'artistica-3', 'matematicas-0', 'espanol-0', 'ingles-0'])) {
    const info = await cargarInfoCartilla(id, repasosCatalogo, estrategias);
    if (!info) continue;
    for (const per of info.periodos) {
      const dispPeriodo = info.porPeriodoEval.get(per.numero);
      for (const t of per.temas) {
        const reg = info.porTema.get(t.id);
        for (const juegoId of ordenSinMat) {
          const faltaTema = !reg.disponible[juegoId];
          const faltaPeriodo = per.temas.length <= 1 || !dispPeriodo[juegoId];
          if (faltaTema && faltaPeriodo) {
            casoSinMaterial = {
              cartilla: id,
              periodo: per.numero,
              tema: t,
              juego: JUEGOS_ESPERADOS.find((j) => j.id === juegoId),
            };
            break;
          }
        }
        if (casoSinMaterial) break;
      }
      if (casoSinMaterial) break;
    }
    if (casoSinMaterial) break;
  }

  return { casoSiete, casoDosTemas, casoNavesIngles5, casoNavesMatematicas1, casoSinMaterial };
}

// ---------------------------------------------------------------- Supabase simulado y sesión docente

function baseDatos({ conGrupos }) {
  const grupos = conGrupos
    ? [
        { id: 'g1', nombre: 'Tercero A', grado: '3°', colegio_id: 'c1', codigo: 'PAT34', cartilla_id: 'ingles-3' },
        { id: 'g2', nombre: 'Tercero B', grado: '3°', colegio_id: 'c1', codigo: 'SOL56', cartilla_id: 'matematicas-3' },
      ]
    : [];
  const ninos = conGrupos
    ? [
        { id: 's1', grupo_id: 'g1', apodo: 'Andrés', avatar: 'tavi', autorizacion: '2026-11-01', archivado_en: null, pelota: 'futbol' },
        { id: 's2', grupo_id: 'g1', apodo: 'Camila', avatar: 'mika', autorizacion: '2026-11-01', archivado_en: null, pelota: 'colores' },
        { id: 's3', grupo_id: 'g2', apodo: 'Isabela', avatar: 'bruno', autorizacion: '2026-11-01', archivado_en: null, pelota: 'voleibol' },
        { id: 's4', grupo_id: 'g2', apodo: 'Samuel', avatar: 'tavi', autorizacion: '2026-11-01', archivado_en: null, pelota: 'basquet' },
      ]
    : [];
  const planes = conGrupos
    ? [{ grupo_id: 'g1', cartilla_id: 'ingles-3', tema_id: 'escuela', clase1: hoyCo, clase2: null, estado: 'en-curso' }]
    : [];
  return { grupos, ninos, planes };
}

function atenderSupabase(base) {
  return async (u, q) => {
    const p = u.pathname;
    const m = q.method();
    if (p === '/rest/v1/rpc/mi_perfil') {
      return { json: { rol: 'docente', nombre: 'Profe Laura', colegio_id: 'c1', activo: true } };
    }
    if (p === '/rest/v1/rpc/mis_codigos') {
      return { json: base.grupos.map((g) => ({ grupo_id: g.id, codigo: g.codigo })) };
    }
    if (p === '/rest/v1/grupos' && m === 'GET') {
      const filtroId = u.searchParams.get('id');
      if (filtroId?.startsWith('eq.')) {
        const id = filtroId.slice(3);
        return { json: base.grupos.filter((g) => g.id === id) };
      }
      return { json: base.grupos };
    }
    if (p === '/rest/v1/colegios' && m === 'GET') {
      return { json: [{ nombre: 'I.E. Jorge Barco Mora', escudo: null, color_1: null, color_2: null }] };
    }
    if (p === '/rest/v1/estudiantes' && m === 'GET') {
      const sel = u.searchParams.get('select') ?? '';
      const filtroGrupo = u.searchParams.get('grupo_id');
      let lista = base.ninos;
      if (filtroGrupo?.startsWith('eq.')) {
        const gid = filtroGrupo.slice(3);
        lista = lista.filter((n) => n.grupo_id === gid);
      }
      if (sel.startsWith('grupo_id')) {
        return { json: lista.map((n) => ({ grupo_id: n.grupo_id, archivado_en: n.archivado_en })) };
      }
      return { json: lista };
    }
    if (p === '/rest/v1/planes_tema' && m === 'GET') {
      const filtroGrupo = u.searchParams.get('grupo_id');
      if (filtroGrupo?.startsWith('eq.')) {
        const gid = filtroGrupo.slice(3);
        return { json: base.planes.filter((x) => x.grupo_id === gid) };
      }
      return { json: base.planes };
    }
    return null;
  };
}

async function abrirDocente(navegador, base, { ancho, alto }) {
  const c = await navegador.newContext({
    viewport: { width: ancho, height: alto },
    reducedMotion: 'reduce',
    serviceWorkers: 'block',
    locale: 'es-CO',
  });
  await c.addInitScript(
    ([llave, valor]) => {
      if (!sessionStorage.sembrado) {
        localStorage.setItem(llave, valor);
        sessionStorage.sembrado = '1';
      }
    },
    [
      LLAVE_ADULTO,
      JSON.stringify(
        sesionAdulto('docente', {
          vence: Date.parse('2099-01-01'),
          correo: 'profe.laura@jorgebarcomora.edu.co',
          perfil: { rol: 'docente', nombre: 'Profe Laura', colegio_id: 'c1' },
        }),
      ),
    ],
  );
  await simularSupabase(c, atenderSupabase(base));
  const p = await c.newPage();
  const errores = [];
  p.on('pageerror', (e) => errores.push(`pageerror: ${e}`));
  return { c, p, errores };
}

// ---------------------------------------------------------------- Ayudas de pantalla y medidas

async function esperarAulaLista(p, timeout = 15000) {
  await p.waitForSelector('h1:has-text("Juegos en el aula")', { timeout });
  await p.waitForFunction(
    () => {
      const cargando = [...document.querySelectorAll('[aria-busy="true"]')].some((el) => el.offsetParent !== null);
      if (cargando) return false;
      return document.querySelectorAll('.aula-rejilla .aula-tarjeta').length === 7;
    },
    null,
    { timeout },
  );
}

async function esperarImagenes(p, selectorContenedor) {
  await p.evaluate(async () => {
    await document.fonts?.ready;
  });
  await p.waitForFunction(
    (sel) => [...document.querySelectorAll(`${sel} img`)].every((img) => img.complete),
    selectorContenedor,
    { timeout: 10000 },
  );
  await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
}

/** Mide desborde horizontal (página y diálogo si hay uno abierto) y tamaño mínimo >= 48 px. */
async function medir(p, selector) {
  return p.evaluate((sel) => {
    const desbordeDoc = document.documentElement.scrollWidth > window.innerWidth + 1;
    const dialogos = [...document.querySelectorAll('[role="dialog"]')].filter((el) => el.offsetParent !== null || getComputedStyle(el).position === 'fixed');
    const desbordeDialogo = dialogos.some((d) => d.scrollWidth > d.clientWidth + 1);
    const visibles = [...document.querySelectorAll(sel)].filter((el) => {
      if (el.classList.contains('sr')) return false;
      if (typeof el.checkVisibility === 'function') {
        if (!el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return false;
      } else {
        if (!el.offsetParent && getComputedStyle(el).position !== 'fixed') return false;
        const cs = getComputedStyle(el);
        if (cs.visibility === 'hidden' || cs.display === 'none') return false;
      }
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    });
    const pequenos = [];
    let minimo = Infinity;
    for (const el of visibles) {
      const r = el.getBoundingClientRect();
      const lado = Math.min(r.width, r.height);
      if (lado < minimo) minimo = lado;
      if (r.width < 48 || r.height < 48) {
        const texto = (el.innerText || el.getAttribute('aria-label') || el.className || '').replace(/\s+/g, ' ').trim().slice(0, 28);
        pequenos.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} (${Math.round(r.width)}×${Math.round(r.height)} «${texto}»)`);
      }
    }
    return {
      desborde: desbordeDoc || desbordeDialogo,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      cantidad: visibles.length,
      minimo: visibles.length ? Math.round(minimo) : 0,
      pequenos,
    };
  }, selector);
}

async function comprobarMedidas(p, selector, etiqueta) {
  const m = await medir(p, selector);
  comprobar(
    !m.desborde && m.cantidad > 0 && m.pequenos.length === 0,
    `${etiqueta}: sin desborde y botones >= 48 px (mín ${m.minimo} px${m.desborde ? `, scroll ${m.scrollWidth} > ${m.innerWidth}` : ''}${m.pequenos.length ? `, pequeños: ${m.pequenos.join(', ')}` : ''})`,
  );
}

async function imagenesRotas(p, contenedor) {
  return p.evaluate(
    (sel) =>
      [...document.querySelectorAll(`${sel} img`)]
        .filter((img) => !img.complete || !img.naturalWidth)
        .map((img) => img.getAttribute('src')),
    contenedor,
  );
}

/** Abre la hoja «Cambiar», elige grado, materia, periodo y los temas exactos, y toca «Listo». */
async function seleccionarEnCambiar(p, { cartilla, periodo, temasNombres, capturarComo, medirEtiqueta }) {
  const { gradoEtiqueta, materiaNombre } = partirCartilla(cartilla);
  await p.locator('.aula-resumen button', { hasText: 'Cambiar' }).click();
  await p.waitForSelector('.aula-hoja', { timeout: 8000 });

  const btnGrado = p.locator('.aula-hoja [aria-label="Grado"]').getByRole('button', { name: gradoEtiqueta, exact: true });
  if ((await btnGrado.getAttribute('aria-pressed')) !== 'true') {
    await btnGrado.click();
  }
  const btnMateria = p.locator('.aula-hoja [aria-label="Materia"]').getByRole('button', { name: materiaNombre, exact: true });
  if ((await btnMateria.getAttribute('aria-pressed')) !== 'true') {
    await btnMateria.click();
  }

  // Espera a que cargue la cartilla seleccionada y aparezcan los botones de periodo.
  await p.waitForFunction(
    () =>
      document.querySelectorAll('.aula-hoja [aria-busy="true"]').length === 0 &&
      document.querySelectorAll('.aula-hoja [aria-label="Periodo"] button').length > 0,
    null,
    { timeout: 12000 },
  );

  const btnPeriodo = p.locator('.aula-hoja [aria-label="Periodo"]').getByRole('button', { name: `Periodo ${periodo}`, exact: true });
  if ((await btnPeriodo.getAttribute('aria-pressed')) !== 'true') {
    await btnPeriodo.click();
  }

  // Espera a que el primer tema buscado esté pintado en la lista del periodo (coincidencia exacta).
  await p.waitForFunction(
    (esperado) =>
      [...document.querySelectorAll('.aula-hoja [aria-label="Temas del periodo"] button.aula-tema-check:not(.aula-tema-check--todo) span:last-child')].some(
        (el) => (el.textContent ?? '').replace(/\s+/g, ' ').trim().toLowerCase() === esperado,
      ),
    minuscula(temasNombres[0]),
    { timeout: 10000 },
  );

  const checks = p.locator('.aula-hoja [aria-label="Temas del periodo"] button.aula-tema-check:not(.aula-tema-check--todo)');
  const total = await checks.count();
  const deseados = new Set(temasNombres.map(minuscula));

  // Primero marca los deseados, luego desmarca los sobrantes para mantener al menos uno marcado.
  for (let i = 0; i < total; i++) {
    const btn = checks.nth(i);
    const nombre = minuscula(await btn.locator('span').last().innerText());
    const marcado = (await btn.getAttribute('aria-pressed')) === 'true';
    if (deseados.has(nombre) && !marcado) await btn.click();
  }
  for (let i = 0; i < total; i++) {
    const btn = checks.nth(i);
    const nombre = minuscula(await btn.locator('span').last().innerText());
    const marcado = (await btn.getAttribute('aria-pressed')) === 'true';
    if (!deseados.has(nombre) && marcado) await btn.click();
  }

  if (medirEtiqueta) await comprobarMedidas(p, '.aula-hoja button', medirEtiqueta);
  if (capturarComo) await foto(p, capturarComo);

  const btnListo = p.locator('.aula-hoja__pie button', { hasText: 'Listo' });
  await p.waitForFunction(
    () => {
      const b = document.querySelector('.aula-hoja__pie button');
      return Boolean(b && !b.disabled);
    },
    null,
    { timeout: 5000 },
  );
  await btnListo.click();
  await p.waitForSelector('.aula-hoja', { state: 'detached', timeout: 8000 });
  await esperarAulaLista(p);
  await p.waitForFunction(
    ([g, m, nombres]) => {
      const linea = document.querySelector('.aula-resumen__linea')?.textContent ?? '';
      if (!linea.includes(g) || !linea.includes(m)) return false;
      if (nombres.length === 1) return linea.includes(nombres[0]);
      return linea.includes(`${nombres.length} temas`) || linea.includes('Todo el periodo');
    },
    [gradoEtiqueta, materiaNombre, temasNombres],
    { timeout: 10000 },
  );
}

const tarjetaJuego = (p, nombre) =>
  p.locator('.aula-rejilla .aula-tarjeta', { has: p.locator('.aula-tarjeta__titulo', { hasText: nombre }) }).first();

// ---------------------------------------------------------------- Comprobación 1: tres entradas a Juegos en el aula

async function comprobarEntradas(p, etiqueta, { ancho, tomarFotoClase = false }) {
  // 1a. Desde Clase -> «Juegos en el aula» en un toque.
  await p.goto(url('/docente/clase'));
  await p.waitForSelector('h1:has-text("Clase")', { timeout: 12000 });
  const accesoClase = p.locator('main a[href="/docente/juegos/aula"]').first();
  await accesoClase.waitFor({ timeout: 10000 });
  const visibleClase = await accesoClase.isVisible();
  comprobar(visibleClase, `${etiqueta}: Clase muestra acceso directo a «Juegos en el aula»`);
  await comprobarMedidas(p, '.barra__crear, main a[href="/docente/juegos/aula"], main a[href="/proyectar"]', `${etiqueta} Clase`);
  if (tomarFotoClase) await foto(p, `lugar-clase-${ancho}`);

  await accesoClase.click();
  await esperarAulaLista(p);
  comprobar(
    new URL(p.url()).pathname === '/docente/juegos/aula',
    `${etiqueta}: desde Clase se llega a «Juegos en el aula» en un toque`,
  );

  // 1b. Desde Preparar > Juegos -> pestaña «Para el aula».
  await p.goto(url('/docente/preparar'));
  await p.waitForSelector('h1:has-text("Preparar")', { timeout: 12000 });
  await p.locator('main .cuadro:has(.cuadro__titulo:text-is("Juegos"))').click();
  await p.waitForFunction(() => location.pathname === '/docente/juegos', null, { timeout: 10000 });
  await p.waitForSelector('nav.juegos-tabs a[href="/docente/juegos/aula"]', { timeout: 10000 });
  const tabNinoActiva = await p.locator('nav.juegos-tabs a[href="/docente/juegos"]').getAttribute('aria-current');
  comprobar(tabNinoActiva === 'page', `${etiqueta}: Preparar > Juegos abre en «Para cada niño» con pestañas visibles`);
  await comprobarMedidas(p, 'nav.juegos-tabs a', `${etiqueta} pestañas de Juegos`);

  await p.locator('nav.juegos-tabs a[href="/docente/juegos/aula"]').click();
  await esperarAulaLista(p);
  const tabAulaActiva = await p.locator('nav.juegos-tabs a[href="/docente/juegos/aula"]').getAttribute('aria-current');
  comprobar(
    new URL(p.url()).pathname === '/docente/juegos/aula' && tabAulaActiva === 'page',
    `${etiqueta}: desde Preparar > Juegos se llega a «Juegos en el aula»`,
  );

  // 1c. Desde Crear > Juego -> pregunta «Para el aula» o «Para cada niño».
  await p.goto(url('/docente'));
  await p.waitForSelector('button.barra__crear', { timeout: 12000 });
  await p.locator('button.barra__crear').click();
  await p.waitForSelector('#hoja-crear-docente .cuadro', { timeout: 5000 });
  await p.locator('#hoja-crear-docente .cuadro', { hasText: 'Juego' }).click();
  await p.waitForSelector('#hoja-crear-docente .cuadro:has-text("Para el aula")', { timeout: 5000 });
  const tieneParaNino = (await p.locator('#hoja-crear-docente .cuadro', { hasText: 'Para cada niño' }).count()) === 1;
  comprobar(tieneParaNino, `${etiqueta}: Crear > Juego pregunta «Para el aula» o «Para cada niño»`);
  await comprobarMedidas(p, '#hoja-crear-docente button', `${etiqueta} Crear > Juego`);

  await p.locator('#hoja-crear-docente .cuadro', { hasText: 'Para cada niño' }).click();
  await p.waitForSelector('#hoja-crear-docente', { state: 'detached', timeout: 5000 });
  await p.waitForSelector('h1:has-text("Armar un juego")', { timeout: 10000 });
  comprobar(
    new URL(p.url()).pathname === '/docente/juegos/armar',
    `${etiqueta}: Crear > Juego > Para cada niño abre /docente/juegos/armar`,
  );

  await p.locator('button.barra__crear').click();
  await p.waitForSelector('#hoja-crear-docente .cuadro', { timeout: 5000 });
  await p.locator('#hoja-crear-docente .cuadro', { hasText: 'Juego' }).click();
  await p.waitForSelector('#hoja-crear-docente .cuadro:has-text("Para el aula")', { timeout: 5000 });
  await p.locator('#hoja-crear-docente .cuadro', { hasText: 'Para el aula' }).click();
  await p.waitForSelector('#hoja-crear-docente', { state: 'detached', timeout: 5000 });
  await esperarAulaLista(p);
  comprobar(
    new URL(p.url()).pathname === '/docente/juegos/aula',
    `${etiqueta}: desde Crear > Juego > Para el aula se llega a «Juegos en el aula»`,
  );
}

// ---------------------------------------------------------------- Comprobación 2 y 3: siete juegos, ayuda y primera pantalla

async function comprobarSieteJuegosYPrimeraPantalla(p, casoSiete, etiqueta, ancho) {
  await seleccionarEnCambiar(p, {
    cartilla: casoSiete.cartilla,
    periodo: casoSiete.periodo,
    temasNombres: [casoSiete.tema.nombre],
    capturarComo: `lugar-cambiar-${ancho}`,
    medirEtiqueta: `${etiqueta} hoja Cambiar`,
  });

  await esperarImagenes(p, '.aula-rejilla');
  const rotosAula = await imagenesRotas(p, '.aula-rejilla');
  comprobar(rotosAula.length === 0, `${etiqueta}: portadas de juegos sin imágenes rotas${rotosAula.length ? ` (${rotosAula.join(', ')})` : ''}`);
  await comprobarMedidas(p, '.barra__crear, nav.juegos-tabs a, .aula-resumen button, .aula-tarjeta button', `${etiqueta} Juegos en el aula`);
  await foto(p, `lugar-aula-${ancho}`);

  const titulos = (await p.locator('.aula-rejilla .aula-tarjeta__titulo').allInnerTexts()).map(limpiar);
  const esperadosNombres = JUEGOS_ESPERADOS.map((j) => j.nombre);
  comprobar(
    titulos.length === 7 && esperadosNombres.every((n) => titulos.includes(n)),
    `${etiqueta}: salen los siete juegos (${titulos.join(', ')})`,
  );

  let conJugar = 0;
  let conComo = 0;
  let ayudasOk = 0;

  for (let idx = 0; idx < JUEGOS_ESPERADOS.length; idx++) {
    const juego = JUEGOS_ESPERADOS[idx];
    const card = tarjetaJuego(p, juego.nombre);
    const tieneJugar = (await card.getByRole('button', { name: 'Jugar', exact: true }).count()) === 1;
    const tieneComo = (await card.getByRole('button', { name: '¿Cómo se juega?', exact: true }).count()) === 1;
    if (tieneJugar) conJugar++;
    if (tieneComo) conComo++;

    // Abre «¿Cómo se juega?» y verifica los tres pasos.
    await card.getByRole('button', { name: '¿Cómo se juega?', exact: true }).click();
    await p.waitForSelector('.aula-como .aula-como__pasos li', { timeout: 5000 });
    const pasos = (await p.locator('.aula-como .aula-como__pasos li').allInnerTexts()).map(limpiar);
    const necesita = limpiar(await p.locator('.aula-como__necesita').innerText());
    if (pasos.length === 3 && pasos.every((x) => x.length > 5) && necesita.length > 5) ayudasOk++;

    if (idx === 0) {
      await p.waitForFunction(
        () => {
          const btn = document.querySelector('.aula-como button');
          if (!btn) return false;
          return typeof btn.checkVisibility === 'function'
            ? btn.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })
            : getComputedStyle(btn).opacity !== '0';
        },
        null,
        { timeout: 5000 },
      );
      await comprobarMedidas(p, '.aula-como button', `${etiqueta} hoja ¿Cómo se juega?`);
      await foto(p, `lugar-como-${ancho}`);
      await p.keyboard.press('Escape');
    } else {
      await p.locator('.aula-como button', { hasText: 'Entendido' }).click();
    }
    await p.waitForSelector('.aula-como', { state: 'detached', timeout: 5000 });
  }

  comprobar(
    conJugar === 7 && conComo === 7,
    `${etiqueta}: los siete juegos tienen «Jugar» (${conJugar}/7) y «¿Cómo se juega?» (${conComo}/7)`,
  );
  comprobar(
    ayudasOk === 7,
    `${etiqueta}: la ayuda «¿Cómo se juega?» tiene tres pasos en los siete juegos (${ayudasOk}/7)`,
  );

  // 3. Con un tema se abre cada juego encendido y se ve su primera pantalla sin errores.
  for (const juego of JUEGOS_ESPERADOS) {
    const card = tarjetaJuego(p, juego.nombre);
    const btnJugar = card.getByRole('button', { name: 'Jugar', exact: true });
    if ((await btnJugar.count()) === 0) continue;

    await btnJugar.click();
    if (juego.id === 'naves') {
      await p.waitForSelector('.nv--preparar #nv-paso-equipos', { timeout: 12000 });
      const sinMateriaNiTema =
        (await p.locator('#nv-paso-materia').count()) === 0 &&
        (await p.locator('#nv-paso-tema').count()) === 0;
      comprobar(sinMateriaNiTema, `${etiqueta} · ${juego.nombre}: entra directo a equipos`);
      await comprobarMedidas(p, '.telon__cabeza a, .telon__cabeza button, .nv--preparar button', `${etiqueta} · ${juego.nombre} equipos`);
      await p.locator('.nv__btn-volar').click();
      await p.waitForSelector(juego.selectorJuego, { timeout: 12000 });
      await esperarImagenes(p, '.nv');
      const rotos = await imagenesRotas(p, '.nv');
      const preguntaTxt = limpiar(await p.locator('.nv__pregunta').innerText());
      const opsCount = await p.locator('.nv__opcion').count();
      const selBtns = ancho >= 1024 ? '.telon button, .telon a' : '.telon__cabeza a, .telon__cabeza button, .nv__opcion, .nv__accion';
      const med = await medir(p, selBtns);
      comprobar(
        preguntaTxt.length > 0 && opsCount === 3 && rotos.length === 0 && !med.desborde && med.pequenos.length === 0,
        `${etiqueta} · ${juego.nombre}: primera pantalla sin errores (3 opciones, sin desborde, mín ${med.minimo} px${rotos.length ? `, rotos: ${rotos.join(', ')}` : ''})`,
      );
    } else {
      await p.waitForSelector('.jp--portada', { timeout: 12000 });
      await esperarImagenes(p, '.jp');
      const medPortada = await medir(p, '.telon button, .telon a');
      const rotosPortada = await imagenesRotas(p, '.jp');
      await p.getByRole('button', { name: 'Empezar' }).click();
      await p.waitForSelector(juego.selectorJuego, { timeout: 12000 });
      await esperarImagenes(p, '.jp');
      const medJuego = await medir(p, '.telon button, .telon a');
      const rotosJuego = await imagenesRotas(p, '.jp');
      if (ancho >= 1024 && (juego.id === 'intruso' || juego.id === 'semaforo' || juego.id === 'secuencia')) {
        const fuentes = await p.evaluate((tipo) => {
          const efectivo = (el) => {
            if (!el) return 0;
            const cs = getComputedStyle(el);
            let z = 1;
            for (let cur = el; cur && cur instanceof HTMLElement; cur = cur.parentElement) {
              const zp = parseFloat(getComputedStyle(cur).zoom);
              if (Number.isFinite(zp) && zp > 0) z *= zp;
            }
            return parseFloat(cs.fontSize) * z;
          };
          const pregEl = document.querySelector(tipo === 'intruso' ? '.jp__tema' : '.jp__enunciado');
          const opsEls = [
            ...document.querySelectorAll(
              tipo === 'intruso'
                ? '.jp__cuadro strong'
                : tipo === 'semaforo'
                  ? '.jp__vf-boton'
                  : '.jp__opcion',
            ),
          ];
          const pregPx = Math.round(efectivo(pregEl));
          const minOpPx = opsEls.length ? Math.round(Math.min(...opsEls.map(efectivo))) : 0;
          return { pregPx, minOpPx };
        }, juego.id);
        comprobar(
          fuentes.pregPx >= 44 && fuentes.minOpPx >= 36,
          `${etiqueta} · ${juego.nombre}: letra de proyector pregunta >= 44 px (${fuentes.pregPx} px) y opciones >= 36 px (${fuentes.minOpPx} px)`,
        );
      }
      comprobar(
        !medPortada.desborde &&
          medPortada.pequenos.length === 0 &&
          rotosPortada.length === 0 &&
          !medJuego.desborde &&
          medJuego.pequenos.length === 0 &&
          rotosJuego.length === 0,
        `${etiqueta} · ${juego.nombre}: abre portada y primera pantalla sin errores (mín ${Math.min(medPortada.minimo, medJuego.minimo)} px${medJuego.desborde || medPortada.desborde ? ', DESBORDE' : ''}${rotosJuego.length ? `, rotos: ${rotosJuego.join(', ')}` : ''})`,
      );
    }

    await p.locator('a.telon__atras').click();
    await esperarAulaLista(p);
  }
}

// ---------------------------------------------------------------- Comprobación 4: dos temas marcados (Bingo y Naves)

async function leerPreguntaNavesDom(p) {
  return p.evaluate(() => {
    const preg = (document.querySelector('.nv__pregunta')?.textContent ?? '').replace(/\s+/g, ' ').trim();
    const fraseEl = document.querySelector('.nv__frase');
    let frase = '';
    if (fraseEl) {
      const clon = fraseEl.cloneNode(true);
      for (const hueco of clon.querySelectorAll('.nv__hueco')) hueco.textContent = '___';
      for (const sr of clon.querySelectorAll('.sr')) sr.remove();
      frase = (clon.textContent ?? '').replace(/\s+/g, ' ').trim();
    }
    const opciones = [...document.querySelectorAll('.nv__opcion')].map((b) =>
      (b.getAttribute('aria-label') ?? '').replace(/^(sol|hoja|gota):\s*/i, '').replace(/\s+/g, ' ').trim(),
    );
    const maxPlaneta = Math.max(
      0,
      ...[...document.querySelectorAll('.nv__nave')].map((el) => Number(el.getAttribute('data-planeta') ?? 0)),
    );
    return { preg, frase, opciones, maxPlaneta };
  });
}

function identificarPreguntaNaves(dom, listaPreguntas) {
  const firma = firmaPreguntaNave(dom.preg, dom.frase, dom.opciones);
  const exacta = listaPreguntas.find((q) => !q.esUnir && q.firma === firma);
  if (exacta) {
    const correctaIdx = dom.opciones.findIndex((o) => minuscula(o) === minuscula(exacta.correctaTexto));
    return { coincide: true, correctaIdx };
  }
  if (minuscula(dom.preg) === minuscula('¿Cuál corresponde?')) {
    const unir = listaPreguntas.find(
      (q) =>
        q.esUnir &&
        minuscula(q.frase) === minuscula(dom.frase) &&
        dom.opciones.some((o) => minuscula(o) === minuscula(q.correctaTexto)),
    );
    if (unir) {
      const correctaIdx = dom.opciones.findIndex((o) => minuscula(o) === minuscula(unir.correctaTexto));
      return { coincide: true, correctaIdx };
    }
  }
  return { coincide: false, correctaIdx: -1 };
}

async function comprobarDosTemas(p, casoDos, etiqueta, ancho) {
  if (!casoDos) {
    comprobar(false, `${etiqueta}: no se encontró un par de temas con material para Bingo y Naves`);
    return;
  }

  await seleccionarEnCambiar(p, {
    cartilla: casoDos.cartilla,
    periodo: casoDos.periodo,
    temasNombres: [casoDos.tema1.nombre, casoDos.tema2.nombre],
  });

  const resumenDos = limpiar(await p.locator('.aula-resumen__linea').innerText());
  comprobar(
    resumenDos.includes('2 temas') || (casoDos.todoElPeriodo && resumenDos.includes(`Todo el periodo ${casoDos.periodo}`)),
    `${etiqueta} dos temas: resumen refleja ambos temas («${resumenDos}»)`,
  );

  // 4a. Bingo con dos temas marcados.
  await tarjetaJuego(p, 'Bingo del salón').getByRole('button', { name: 'Jugar', exact: true }).click();
  await p.waitForSelector('.jp--portada', { timeout: 12000 });
  const alcanceBingo = limpiar(await p.locator('.jp__alcance').innerText());
  const urlBingo = new URL(p.url()).pathname;
  comprobar(
    alcanceBingo === 'De 2 temas' && urlBingo.includes('+'),
    `${etiqueta} dos temas · Bingo: abre con alcance «${alcanceBingo}» (${urlBingo})`,
  );
  await p.getByRole('button', { name: 'Empezar' }).click();
  await p.waitForSelector('.jp--bingo .jp__bola', { timeout: 10000 });

  for (let i = 0; i < 20; i++) {
    const btnBola = p.locator('.jp__bola .jp__grande');
    const textoBtn = limpiar(await btnBola.innerText());
    if (textoBtn === 'Terminar el bingo') break;
    await btnBola.click();
    if (i === 2) {
      await esperarImagenes(p, '.jp');
      await foto(p, `lugar-bingo-dos-${ancho}`);
    }
  }
  const bolas = (await p.locator('.jp__salieron ul li span').allInnerTexts()).map(minuscula);
  const deTema1 = bolas.filter((b) => casoDos.soloPalabras1.has(b));
  const deTema2 = bolas.filter((b) => casoDos.soloPalabras2.has(b));
  comprobar(
    deTema1.length > 0 && deTema2.length > 0,
    `${etiqueta} dos temas · Bingo: saca palabras de los dos temas (${deTema1.length} de «${casoDos.tema1.nombre}», ${deTema2.length} de «${casoDos.tema2.nombre}», total ${bolas.length})`,
  );
  await comprobarMedidas(p, '.telon button, .telon a', `${etiqueta} dos temas · Bingo`);

  await p.locator('a.telon__atras').click();
  await esperarAulaLista(p);

  // 4b. Naves con dos temas marcados.
  await tarjetaJuego(p, 'Naves por equipos').getByRole('button', { name: 'Jugar', exact: true }).click();
  await p.waitForSelector('.nv--preparar #nv-paso-equipos', { timeout: 12000 });
  await p.waitForFunction(
    ([n1, n2]) => {
      const txt = document.querySelector('.nv__resumen-directo')?.textContent ?? '';
      return txt.includes(n1) && txt.includes(n2);
    },
    [casoDos.tema1.nombre, casoDos.tema2.nombre],
    { timeout: 10000 },
  ).catch(() => {});
  const resumenNaves = limpiar(await p.locator('.nv__resumen-directo').innerText());
  const sinPasosExtra =
    (await p.locator('#nv-paso-materia').count()) === 0 &&
    (await p.locator('#nv-paso-tema').count()) === 0;
  comprobar(
    sinPasosExtra && resumenNaves.includes(casoDos.tema1.nombre) && resumenNaves.includes(casoDos.tema2.nombre),
    `${etiqueta} dos temas · Naves: entra directo a equipos con ambos temas («${resumenNaves}»)`,
  );

  // Elige 2 equipos para avanzar rápido por el mazo.
  await p.locator('.nv__equipos-grid button.nv__equipo-opt').first().click();
  await p.locator('.nv__btn-volar').click();
  await p.waitForSelector('.nv--jugar .nv__tarjeta-pregunta', { timeout: 12000 });
  await esperarImagenes(p, '.nv');
  await foto(p, `lugar-naves-dos-${ancho}`);

  let visto1 = false;
  let visto2 = false;
  const maxTurnos = Math.min(28, casoDos.preguntas1.length + casoDos.preguntas2.length + 4);

  for (let turno = 0; turno < maxTurnos; turno++) {
    const dom = await leerPreguntaNavesDom(p);
    const m1 = identificarPreguntaNaves(dom, casoDos.preguntas1);
    const m2 = identificarPreguntaNaves(dom, casoDos.preguntas2);
    if (m1.coincide && !m2.coincide) visto1 = true;
    else if (m2.coincide && !m1.coincide) visto2 = true;

    if (visto1 && visto2) break;

    const correctaIdx = m1.coincide ? m1.correctaIdx : m2.coincide ? m2.correctaIdx : -1;
    const acertarRapido = correctaIdx >= 0 && dom.maxPlaneta <= 10;
    const opcionElegida = acertarRapido ? correctaIdx : correctaIdx >= 0 ? (correctaIdx + 1) % 3 : 0;

    // Selecciona opción para los 2 equipos.
    const paneles = p.locator('.nv__panel');
    const nEquipos = await paneles.count();
    for (let eq = 0; eq < nEquipos; eq++) {
      await paneles.nth(eq).locator('.nv__marca-btn').nth(opcionElegida).click();
    }

    // Revisa hasta que aparezca «¡Despegar!».
    for (let paso = 0; paso < 4; paso++) {
      if ((await p.locator('.nv__accion--despegar').count()) > 0) break;
      const ayudaAntes = await p.locator('.nv__mensaje').getAttribute('data-ayuda');
      await p.locator('.nv__accion').click();
      await p.waitForFunction(
        (antes) =>
          Boolean(document.querySelector('.nv__accion--despegar')) ||
          document.querySelector('.nv__mensaje')?.getAttribute('data-ayuda') !== antes,
        ayudaAntes,
        { timeout: 5000 },
      );
    }

    await p.locator('.nv__accion--despegar').click();
    await p.waitForFunction(
      () =>
        Boolean(document.querySelector('.nv--llegada')) ||
        Boolean(
          document.querySelector('.nv__tarjeta-pregunta') &&
            document.querySelector('.nv__accion:not(.nv__accion--despegar)')?.disabled,
        ),
      null,
      { timeout: 8000 },
    );
    if ((await p.locator('.nv--llegada').count()) > 0) break;
  }

  comprobar(
    visto1 && visto2,
    `${etiqueta} dos temas · Naves: salen preguntas de los dos temas («${casoDos.tema1.nombre}»=${visto1 ? 'sí' : 'no'}, «${casoDos.tema2.nombre}»=${visto2 ? 'sí' : 'no'})`,
  );

  await p.locator('a.telon__atras').click();
  await esperarAulaLista(p);
}

// ---------------------------------------------------------------- Comprobación 5: Naves con otras cartillas

async function comprobarNavesOtraCartilla(p, caso, etiqueta, ancho) {
  if (!caso) {
    comprobar(false, `${etiqueta}: no se encontró tema con repaso para Naves`);
    return;
  }
  const { gradoEtiqueta, materiaNombre } = partirCartilla(caso.cartilla);
  await seleccionarEnCambiar(p, {
    cartilla: caso.cartilla,
    periodo: caso.periodo,
    temasNombres: [caso.tema.nombre],
  });

  await tarjetaJuego(p, 'Naves por equipos').getByRole('button', { name: 'Jugar', exact: true }).click();
  await p.waitForSelector('.nv--preparar #nv-paso-equipos', { timeout: 12000 });

  const u = new URL(p.url());
  const sinMateriaNiTema =
    (await p.locator('#nv-paso-materia').count()) === 0 &&
    (await p.locator('#nv-paso-tema').count()) === 0;
  const resumen = limpiar(await p.locator('.nv__resumen-directo').innerText());
  comprobar(
    u.pathname === '/proyectar/carrera-naves' &&
      u.searchParams.get('cartilla') === caso.cartilla &&
      sinMateriaNiTema &&
      resumen.includes(materiaNombre) &&
      resumen.includes(gradoEtiqueta),
    `${etiqueta} · Naves (${caso.cartilla}): entra directo a equipos («${resumen}»)`,
  );
  await comprobarMedidas(p, '.telon__cabeza a, .telon__cabeza button, .nv--preparar button', `${etiqueta} · Naves (${caso.cartilla}) equipos`);

  await p.locator('.nv__btn-volar').click();
  await p.waitForSelector('.nv--jugar .nv__tarjeta-pregunta', { timeout: 12000 });
  await esperarImagenes(p, '.nv');
  const preg = limpiar(await p.locator('.nv__pregunta').innerText());
  const ops = await p.locator('.nv__opcion').count();
  const rotos = await imagenesRotas(p, '.nv');
  const desborde = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  comprobar(
    preg.length > 0 && ops === 3 && rotos.length === 0 && !desborde,
    `${etiqueta} · Naves (${caso.cartilla}): sale la primera pregunta («${preg.slice(0, 48)}», ${ops} opciones${desborde ? ', DESBORDE' : ''}${rotos.length ? `, rotos: ${rotos.join(', ')}` : ''})`,
  );
  await foto(p, `lugar-naves-${caso.cartilla}-${ancho}`);

  await p.locator('a.telon__atras').click();
  await esperarAulaLista(p);
}

// ---------------------------------------------------------------- Comprobación 6: juego sin material

async function comprobarSinMaterial(p, casoSinMat, etiqueta, ancho, { tomarFoto = false } = {}) {
  if (!casoSinMat) {
    comprobar(false, `${etiqueta}: no se encontró un tema con un juego sin material`);
    return;
  }
  await seleccionarEnCambiar(p, {
    cartilla: casoSinMat.cartilla,
    periodo: casoSinMat.periodo,
    temasNombres: [casoSinMat.tema.nombre],
  });

  const card = tarjetaJuego(p, casoSinMat.juego.nombre);
  const apagada = await card.evaluate((el) => el.classList.contains('aula-tarjeta--apagada'));
  const aviso = (await card.locator('.aula-tarjeta__aviso').count())
    ? limpiar(await card.locator('.aula-tarjeta__aviso').innerText())
    : '';
  const btnJugar = await card.getByRole('button', { name: 'Jugar', exact: true }).count();
  const btnPeriodo = await card.getByRole('button', { name: 'Repasar todo el periodo', exact: true }).count();
  const btnComo = await card.getByRole('button', { name: '¿Cómo se juega?', exact: true }).count();
  comprobar(
    apagada && aviso.length > 0 && btnJugar === 0 && btnPeriodo === 0 && btnComo === 1,
    `${etiqueta} · sin material (${casoSinMat.cartilla}/${casoSinMat.tema.id} · ${casoSinMat.juego.nombre}): apagado, sin botón de abrir y explica por qué («${aviso}»)`,
  );
  await comprobarMedidas(p, '.barra__crear, nav.juegos-tabs a, .aula-resumen button, .aula-tarjeta button', `${etiqueta} · pantalla con juego sin material`);
  if (tomarFoto) await foto(p, `lugar-sin-material-${ancho}`);

  // Si es uno de los juegos de JuegoProyectable, abrir su URL directa también explica por qué y no deja jugar.
  if (casoSinMat.juego.id !== 'naves') {
    await p.goto(url(`/proyectar/${casoSinMat.cartilla}/${casoSinMat.tema.id}/juego-${casoSinMat.juego.id}?desde=aula`));
    await p.waitForSelector('.telon .hueco__titulo', { timeout: 10000 });
    const tituloHueco = limpiar(await p.locator('.telon .hueco__titulo').innerText());
    const volverAula = await p.locator('.telon a[href="/docente/juegos/aula"]').count();
    comprobar(
      tituloHueco.length > 0 && (await p.locator('.jp--portada').count()) === 0 && volverAula >= 1,
      `${etiqueta} · sin material (enlace directo): bloquea la apertura y explica («${tituloHueco}»)`,
    );
    await p.locator('.telon a[href="/docente/juegos/aula"]').first().click();
    await esperarAulaLista(p);
  }
}

// ---------------------------------------------------------------- Ejecución

let servidor;
let navegador;

try {
  servidor = await servir();
  const casos = await descubrirCasos();
  navegador = await chromium.launch();

  for (const [ancho, alto] of [
    [390, 844],
    [1366, 768],
  ]) {
    const tam = `${ancho}×${alto}`;

    // ------------------------------------------------------------ A. Con grupos creados
    {
      const { c, p, errores } = await abrirDocente(navegador, baseDatos({ conGrupos: true }), { ancho, alto });
      try {
        const tag = `${tam} con grupos`;
        await comprobarEntradas(p, tag, { ancho, tomarFotoClase: true });
        await comprobarSieteJuegosYPrimeraPantalla(p, casos.casoSiete, tag, ancho);
        await comprobarDosTemas(p, casos.casoDosTemas, tag, ancho);
        await comprobarNavesOtraCartilla(p, casos.casoNavesIngles5, tag, ancho);
        await comprobarNavesOtraCartilla(p, casos.casoNavesMatematicas1, tag, ancho);
        await comprobarSinMaterial(p, casos.casoSinMaterial, tag, ancho, { tomarFoto: true });
        comprobar(errores.length === 0, `${tag}: sin errores de página${errores.length ? ` (${errores.join(' | ')})` : ''}`);
      } finally {
        await c.close();
      }
    }

    // ------------------------------------------------------------ B. Sin grupos creados
    {
      const { c, p, errores } = await abrirDocente(navegador, baseDatos({ conGrupos: false }), { ancho, alto });
      try {
        const tag = `${tam} sin grupos`;
        await comprobarEntradas(p, tag, { ancho });

        // Al llegar sin grupos, salen los 7 juegos sin pedir crear grupo.
        const textoPagina = limpiar(await p.locator('main').innerText());
        const cantTarjetas = await p.locator('.aula-rejilla .aula-tarjeta').count();
        comprobar(
          cantTarjetas === 7 && !textoPagina.includes('Cree un grupo para empezar'),
          `${tag}: «Juegos en el aula» funciona sin grupos creados (${cantTarjetas} juegos)`,
        );
        await comprobarMedidas(p, '.barra__crear, nav.juegos-tabs a, .aula-resumen button, .aula-tarjeta button', `${tag} Juegos en el aula`);
        await foto(p, `lugar-sin-grupo-${ancho}`);

        // Ayuda de tres pasos y apertura de un juego con «Cambiar» también sin grupos.
        await tarjetaJuego(p, 'Ruleta de retos').getByRole('button', { name: '¿Cómo se juega?', exact: true }).click();
        await p.waitForSelector('.aula-como .aula-como__pasos li', { timeout: 5000 });
        const pasosSinGrupo = await p.locator('.aula-como .aula-como__pasos li').count();
        comprobar(pasosSinGrupo === 3, `${tag}: «¿Cómo se juega?» muestra tres pasos (${pasosSinGrupo})`);
        await p.locator('.aula-como button', { hasText: 'Entendido' }).click();
        await p.waitForSelector('.aula-como', { state: 'detached', timeout: 5000 });

        await comprobarNavesOtraCartilla(p, casos.casoNavesMatematicas1, tag, ancho);
        await comprobarSinMaterial(p, casos.casoSinMaterial, tag, ancho);
        comprobar(errores.length === 0, `${tag}: sin errores de página${errores.length ? ` (${errores.join(' | ')})` : ''}`);
      } finally {
        await c.close();
      }
    }
  }
} catch (error) {
  comprobar(false, `error inesperado en la prueba: ${error instanceof Error ? error.stack || error.message : String(error)}`);
} finally {
  await navegador?.close?.();
  servidor?.kill?.();
}

console.log(fallos.length ? `\n${fallos.length} fallo(s):\n- ${fallos.join('\n- ')}` : '\nJuegos en el aula: todo bien.');
process.exit(fallos.length ? 1 : 0);
