// Los juegos cortos de las cartillas (cartilla.json) se juegan con el mismo motor del repaso: una pregunta por
// pantalla, tarjetas grandes y respuesta inmediata, igual en el telón y en el celular (pedido de Manuel, 23 dic 2026).
// Aquí solo cambia la forma: las palabras, los cuentos y las preguntas son los que ya traía cada juego.
import type { Mision, Palabra } from '../tipos';
import { mezclar } from '../juegos/mezclar';
import { rutaDibujo } from '../dibujoColor';
import type { Ejercicio, OpcionRepaso, Repaso } from './datos';

const ES = 'es-CO';
type SinId<T> = T extends unknown ? Omit<T, 'id' | 'habilidad'> : never;
type Suelto = SinId<Ejercicio>;

const PISTA_CONTAR = 'Señala cada dibujo mientras cuentas despacio.';
const PISTA_OIR = 'Escucha otra vez y mira cada dibujo con calma.';
const PISTA_MIRAR = 'Mira los dibujos uno por uno antes de escoger.';
const PISTA_NUMEROS = 'Empieza por el número menor y sigue contando.';
// Segundas ayudas de los juegos que no traen la suya.
const CONTAR_2 = 'Toca uno por uno y cuenta. El último número que digas es cuántos hay.';
const GRUPO_2 = 'Levanta esa cantidad de dedos y dale un dibujo a cada dedo.';
const MIRAR_2 = 'Compara los que quedan: ¿en qué se diferencian?';

const veces = (dibujo: string, n: number) => Array<string>(n).fill(dibujo);
/** Tres números seguidos donde está el correcto, sin bajar de uno. */
const cercanos = (n: number) => (n < 2 ? [1, 2, 3] : [n - 1, n, n + 1]);
const numeros = (n: number) => {
  const lista = cercanos(n);
  return { opciones: lista.map((x) => ({ texto: String(x) })), correcta: lista.indexOf(n) };
};
const cuantos = (dibujo: string, n: number, pregunta: string): Suelto => ({ tipo: 'escoger', pregunta, dibujos: veces(dibujo, n), ...numeros(n), pista: PISTA_CONTAR, pista2: CONTAR_2 });

export function juegoARepaso(m: Mision, { cartilla, idiomaVoz, grado }: { cartilla: string; idiomaVoz: string; grado: number }): Repaso | null {
  const ingles = !idiomaVoz.startsWith('es');
  const lee = grado > 0;
  const dibujoFinal = (p: Palabra) => rutaDibujo('', p.icono);

  /** La palabra correcta y otras de su mismo tema que no se vean iguales: mezclar temas deja dos respuestas posibles. */
  const entre = (p: Palabra, cara: (x: Palabra) => OpcionRepaso) => {
    const vistos = new Set([dibujoFinal(p)]);
    const otras = mezclar(m.palabras).filter((x) => x.en !== p.en && x.grupo === p.grupo && !vistos.has(dibujoFinal(x)) && vistos.add(dibujoFinal(x)));
    const lista = [p, ...otras.slice(0, lee ? 3 : 2)];
    return { opciones: lista.map(cara), correcta: 0 };
  };
  const explica = (p: Palabra) => (ingles ? `«${p.en}» es ${p.es}.` : p.frase);
  /** La ayuda propia de la palabra; en inglés, con qué letra empieza en español. */
  const sentido = (p: Palabra) => {
    if (p.pista || !ingles) return p.pista ?? 'Di el nombre de cada dibujo y busca el que suena igual.';
    const letra = /\p{L}/u.exec(p.es)?.[0].toLowerCase();
    return letra ? `En español empieza con la letra ${letra}.` : MIRAR_2;
  };
  /** Cuántas letras tiene y en cuál termina. */
  const final = (p: Palabra) => {
    const letras = p.en.match(/\p{L}/gu) ?? [];
    const palabras = p.en.trim().split(/\s+/).length;
    return `${palabras > 1 ? `Son ${palabras} palabras` : `Tiene ${letras.length} letras`} y termina con la letra ${letras[letras.length - 1]?.toLowerCase()}.`;
  };
  /** Se oye y se lee la palabra, y se escoge su dibujo. */
  const buscarDibujo = (p: Palabra): Suelto => ({
    tipo: 'escoger', pregunta: 'Escucha y escoge el dibujo.', frase: p.en, ...entre(p, (x) => ({ dibujos: [x.icono], voz: x.en })), pista: PISTA_OIR, pista2: sentido(p), explica: explica(p),
  });
  /** Se ve el dibujo y se escoge la palabra: solo para quien ya lee. */
  const buscarPalabra = (p: Palabra): Suelto => ({
    tipo: 'escoger', pregunta: ingles ? '¿Cómo se dice en inglés?' : '¿Cómo se llama?', dibujos: [p.icono], ...entre(p, (x) => ({ texto: x.en })), pista: `Empieza con la letra ${p.en[0].toLowerCase()}.`, pista2: final(p), explica: explica(p),
  });
  const parejas = (lista: Palabra[]): Suelto => ({
    tipo: 'unir', oir: true, pregunta: 'Une cada palabra con su dibujo.', parejas: lista.map((p) => ({ a: p.en, b: p.en, dibujoB: p.icono })), pista: 'Toca una palabra para escucharla.',
  });
  const decirla = (p: Palabra): Suelto => ({ tipo: 'pagina', pregunta: 'Dilo en voz alta.', dibujos: [p.icono], frase: p.en, pista: '' });

  const lista: Suelto[] = [];
  const P = mezclar(m.palabras);
  switch (m.plantilla) {
    case 'escucha-toca':
      lista.push(...P.slice(0, 7).map(buscarDibujo));
      if (P.length > 2) lista.push(parejas(mezclar(P).slice(0, 4)));
      break;
    case 'escucha-atrapa':
      lista.push(...P.slice(0, 7).map((p, k) => (lee && k % 2 ? buscarPalabra(p) : buscarDibujo(p))));
      if (P.length < 5) lista.push(parejas(mezclar(P)));
      break;
    case 'memoria':
      for (const g of mezclar([...new Set(P.map((p) => p.grupo))])) {
        const suyas = P.filter((p) => p.grupo === g).slice(0, 4);
        if (suyas.length > 2 && lista.length < 3) lista.push(parejas(suyas));
      }
      lista.push(...mezclar(P).slice(0, 5).map(buscarDibujo));
      break;
    case 'di-brilla':
      for (let k = 0; k < Math.min(P.length, 6); k += 2) {
        const par = P.slice(k, k + 2);
        lista.push(...par.map(decirla), ...par.map(lee ? buscarPalabra : buscarDibujo));
      }
      break;
    case 'contar-toca':
      for (const r of m.contar?.rondas ?? []) {
        const grupos = cercanos(r.cantidad);
        lista.push({
          tipo: 'escoger',
          pregunta: ingles ? '¿Dónde está esa cantidad?' : `Toca donde hay ${r.dice.replace(/^Toca /, '')}`,
          ...(ingles ? { frase: r.dice } : {}),
          opciones: grupos.map((n) => ({ dibujos: veces(r.objeto, n), voz: String(n) })),
          correcta: grupos.indexOf(r.cantidad),
          pista: PISTA_CONTAR,
          pista2: GRUPO_2,
          mudo: true,
        });
      }
      break;
    case 'ordenar':
      for (const r of m.ordenar ?? []) {
        lista.push({ tipo: 'ordenar', pregunta: r.pide, piezas: r.tarjetas.map((t) => t.dice), caras: r.tarjetas.map((t) => ({ texto: t.texto, dibujo: t.icono })), pista: PISTA_NUMEROS });
      }
      break;
    case 'silabas':
      for (const r of m.silabas ?? []) {
        lista.push({ tipo: 'ordenar', junto: true, pregunta: 'Arma la palabra.', oye: r.dice, dibujos: [r.icono], piezas: r.partes, sobran: r.sobran, pista: 'Di la palabra despacio, dando una palmada por cada parte.' });
      }
      break;
    case 'saltar':
      for (const r of m.saltar ?? []) {
        if (!r.cuenta) continue;
        const suma = r.operacion === 'suma';
        lista.push({
          tipo: 'escoger', pregunta: r.cuenta.historia, frase: `${r.a} ${suma ? '+' : '−'} ${r.b}`, mudaFrase: true,
          dibujos: veces(r.cuenta.dibujo, suma ? r.a + r.b : r.a), ...(suma ? { corte: r.a } : { tachados: r.b }),
          opciones: r.opciones.map((x) => ({ texto: String(x) })), correcta: r.opciones.indexOf(r.respuesta),
          pista: suma ? PISTA_CONTAR : 'Cuenta solo los que quedaron sin tachar.',
          pista2: suma ? `Empieza en ${Math.max(r.a, r.b)} y cuenta ${Math.min(r.a, r.b)} más.` : `Empieza en ${r.a} y cuenta ${r.b} hacia atrás.`, explica: `${r.a} ${suma ? '+' : '−'} ${r.b} = ${r.respuesta}`,
        });
      }
      break;
    case 'cuento': {
      const textos = new Map(m.cuento?.paginas.map((p) => [p.imagen, p.texto]));
      for (const p of m.cuento?.paginas ?? []) lista.push({ tipo: 'pagina', pregunta: p.texto, dibujos: [p.imagen], pista: '' });
      for (const q of m.cuento?.preguntas ?? []) {
        if (q.tipo === 'elegir') lista.push({ tipo: 'escoger', pregunta: q.dice, opciones: q.opciones.map((o) => ({ texto: o.texto, dibujos: [o.imagen] })), correcta: q.correcta, pista: q.pistas?.[0] ?? 'Recuerda qué pasó en el cuento.', pista2: q.pistas?.[1] ?? 'Descarta lo que no salió en el cuento.', explica: q.bien, mudo: !q.opciones[q.correcta].texto });
        else lista.push({ tipo: 'ordenar', pregunta: q.dice, piezas: q.imagenes.map((i, k) => textos.get(i) ?? `Dibujo ${k + 1}`), caras: q.imagenes.map((dibujo) => ({ dibujo })), mudo: true, pista: 'Piensa qué pasó de primero.', explica: q.bien });
      }
      break;
    }
    case 'plataformas': {
      for (const n of m.plataformas ?? []) {
        const mapa = n.mapa.join('');
        const frutas = mapa.split('o').length - 1;
        const placas = [...new Set(mapa.match(/[1-9]/g) ?? [])].sort();
        if (n.fruta && frutas) lista.push(cuantos(n.fruta, frutas, 'Cuenta despacio. ¿Cuántos hay?'));
        if (placas.length > 2) lista.push({ tipo: 'ordenar', pregunta: 'Pon los números en orden.', piezas: placas, pista: PISTA_NUMEROS });
        for (const r of n.retos ?? []) {
          lista.push({
            tipo: 'escoger', pregunta: r.dice, ...(r.ver ? { dibujos: veces(r.ver.imagen, r.ver.cantidad) } : {}),
            opciones: r.opciones.map((o, k) => ({ texto: o.texto, tam: o.tam, ...(o.imagen ? { dibujos: veces(o.imagen, o.cantidad ?? 1) } : {}), voz: `Tarjeta ${k + 1}` })),
            correcta: r.correcta, pista: r.pistas?.[0] ?? (r.ver && r.ver.cantidad > 1 ? PISTA_CONTAR : PISTA_MIRAR), pista2: r.pistas?.[1] ?? (r.ver ? CONTAR_2 : MIRAR_2), explica: r.bien, mudo: !r.opciones[r.correcta].texto,
          });
        }
      }
      // Los juegos con pocas preguntas empiezan por sus palabras.
      if (lista.length < 6 && new Set(m.palabras.map(dibujoFinal)).size > 1) lista.unshift(...m.palabras.slice(0, 6 - lista.length).map(buscarDibujo));
      break;
    }
    default:
      return null;
  }
  if (!lista.length) return null;
  const habilidad = m.familia?.tema ?? m.titulo;
  return { tema: m.id, nombre: m.titulo, idioma: ingles ? idiomaVoz : ES, ejercicios: lista.map((e, k) => ({ ...e, id: `${cartilla}-${m.id}-${k}`, habilidad }) as Ejercicio) };
}
