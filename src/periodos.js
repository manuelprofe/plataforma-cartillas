/**
 * El territorio del periodo 1 con las misiones de todos los periodos, cada una con su número. En
 * el mapa de inglés cada periodo es una página aparte, pero las rutas y las tareas usan esta lista.
 */
export function unirPeriodos(cartilla) {
    const [primero, ...resto] = cartilla.territorios;
    if (!primero || !resto.length)
        return primero;
    return {
        ...primero,
        misiones: cartilla.territorios.flatMap((t, k) => t.misiones.map((m) => ({ ...m, periodo: k + 1 }))),
    };
}
/** Las misiones que hacen falta para pasar de periodo: todas menos las opcionales. */
const cuentan = (m) => !m.opcional;
/** Último periodo abierto: el 1, y cada uno que sigue cuando el anterior está completo. */
export function periodoAbierto(misiones, progreso) {
    let abierto = 1;
    for (;;) {
        const de = misiones.filter((m) => (m.periodo ?? 1) === abierto);
        const hay = misiones.some((m) => (m.periodo ?? 1) === abierto + 1);
        if (!hay || !de.filter(cuentan).every((m) => progreso.misiones[m.id]))
            return abierto;
        abierto++;
    }
}
/**
 * Periodo que se acaba de abrir y aún no se celebró: el guía lo anuncia una vez. Si el niño ya
 * jugó algo de ese periodo (otro aparato, tarea del docente), no se anuncia.
 */
export function periodoPorCelebrar(misiones, progreso) {
    const p = periodoAbierto(misiones, progreso);
    if (p < 2 || progreso.vistas.includes(`periodo-${p}`))
        return null;
    return misiones.some((m) => m.periodo === p && progreso.misiones[m.id]) ? null : p;
}
/** Páginas del mapa que el niño ya abrió: la 1 y cada una a la que pasó cruzando la puerta. */
export function paginasAbiertas(cartilla, progreso) {
    let n = 1;
    while (n < cartilla.territorios.length && progreso.vistas.includes(`pagina-${n + 1}`))
        n++;
    return n;
}
/** Cuántas misiones hay antes de la página k (desde 0): para pasar de índice de página a índice global. */
export function antesDePagina(cartilla, k) {
    return cartilla.territorios.slice(0, k).reduce((n, t) => n + t.misiones.length, 0);
}
