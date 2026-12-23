// Escribe public/cartillas/juegos.json: la lista liviana de todos los juegos jugables de todas
// las cartillas, para la Sala de juegos del docente. Corre antes de cada compilación, así los
// juegos nuevos que traiga una cartilla aparecen solos. Sin vocabulario: solo títulos e iconos.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const RAIZ = 'public/cartillas';
const catalogo = JSON.parse(readFileSync(`${RAIZ}/catalogo.json`, 'utf8')).cartillas;
const cartillas = [];
for (const c of catalogo) {
  const archivo = `${RAIZ}/${c.id}/cartilla.json`;
  if (!existsSync(archivo)) continue;
  const datos = JSON.parse(readFileSync(archivo, 'utf8'));
  const juegos = [];
  datos.territorios.forEach((t, it) =>
    t.misiones.forEach((m) => {
      juegos.push({
        id: m.id,
        titulo: m.titulo,
        plantilla: m.plantilla,
        icono: m.icono,
        ...(m.familia?.tema ? { tema: m.familia.tema } : {}),
        lugar: t.nombre,
        periodo: it + 1,
        ...(m.palabrasDe ? { repaso: true } : {}),
        ...(m.opcional ? { opcional: true } : {}),
      });
    }),
  );
  cartillas.push({ id: c.id, materia: c.materia, grado: c.grado, gradoNombre: c.gradoNombre, guia: c.guia, titulo: datos.titulo ?? c.titulo, ...(datos.imagenes?.portada ? { portada: datos.imagenes.portada } : {}), juegos });
}
writeFileSync(`${RAIZ}/juegos.json`, JSON.stringify({ cartillas }) + '\n');

// ruta.json: los temas del año de cada cartilla con su periodo, su dibujo y sus juegos, para la Sala del docente.
const color = JSON.parse(readFileSync('src/dibujosColor.json', 'utf8'));
const repasos = JSON.parse(readFileSync(`${RAIZ}/repasos.json`, 'utf8'));
// Los escogidos a mano, cuando el primer dibujo del repaso no dice nada del tema.
const escogidos = JSON.parse(readFileSync('herramientas/dibujos_ruta.json', 'utf8'));
const iconoDe = (dibujo) => `iconos/${Object.keys(color).find((k) => color[k] === dibujo)}.svg`;
const ruta = {};
for (const [id, conRepaso] of Object.entries(repasos)) {
  const periodo = new Map(JSON.parse(readFileSync(`${RAIZ}/${id}/pensum.json`, 'utf8')).unidades.map((u) => [u.id, u.periodo['4']]));
  const jugables = new Set(cartillas.find((c) => c.id === id)?.juegos.map((j) => j.id));
  const usados = new Set(Object.entries(escogidos).filter(([k]) => k.startsWith(`${id}/`)).map(([, d]) => d));
  ruta[id] = JSON.parse(readFileSync(`${RAIZ}/${id}/materiales/indice.json`, 'utf8')).temas.filter((t) => conRepaso.includes(t.id)).map((t) => {
    const dibujos = [...new Set([...readFileSync(`${RAIZ}/${id}/repasos/${t.id}.json`, 'utf8').matchAll(/"((?:iconos|jes)\/[^"]+)"/g)].map((m) => m[1]))];
    // El dibujo del tema: uno de su repaso, a color si hay, y sin repetir en la misma cartilla.
    const cara = (d) => color[d.split('/').pop().replace(/\.\w+$/, '')] ?? d;
    const libres = dibujos.filter((d) => !usados.has(cara(d)));
    const mano = escogidos[`${id}/${t.id}`];
    const icono = mano ? iconoDe(mano) : libres.find((d) => cara(d) !== d) ?? libres[0] ?? dibujos[0];
    if (icono) usados.add(cara(icono));
    const juegos = (t.misiones ?? []).map((m) => m.id).filter((m) => jugables.has(m));
    return { id: t.id, nombre: t.nombre, periodo: periodo.get(t.unidad) ?? 1, ...(icono ? { icono } : {}), ...(juegos.length ? { juegos } : {}) };
  });
}
writeFileSync(`${RAIZ}/ruta.json`, JSON.stringify(ruta) + '\n');
console.log(`juegos.json: ${cartillas.length} cartillas, ${cartillas.reduce((n, c) => n + c.juegos.length, 0)} juegos`);
