// Dónde vive cada cartilla. Una cartilla es un paquete de datos en public/cartillas/<id>/; el
// código nunca escribe la ruta a mano: la pide aquí por el id de la cartilla.
/** La cartilla que se usa cuando todavía no se sabe la del grupo (la primera de la plataforma). */
export const CARTILLA_PREDETERMINADA = 'ingles-3';
/** El mismo formato que exige la base (cartillas.id). */
const ID_VALIDO = /^[a-z0-9-]{1,40}$/;
export const esIdCartilla = (id) => typeof id === 'string' && ID_VALIDO.test(id);
/** Ruta (con barra final) del paquete de una cartilla. Un id raro cae en la predeterminada. */
export function rutaCartilla(id = CARTILLA_PREDETERMINADA) {
    return `${import.meta.env.BASE_URL}cartillas/${esIdCartilla(id) ? id : CARTILLA_PREDETERMINADA}/`;
}
const LLAVE_INDICE = 'pc_indice_materias_v2';
let indice = null;
/** Índice liviano de las cartillas. Queda guardado en el aparato para abrir la puerta sin red. */
export function cargarMaterias() {
    indice ?? (indice = fetch(`${import.meta.env.BASE_URL}cartillas/juegos.json`)
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
        .then((d) => {
        const lista = d.cartillas.map(({ id, materia, guia, grado, gradoNombre, portada, juegos }) => ({ id, materia, guia, grado, gradoNombre, portada, juegos: juegos.map(({ id, titulo, icono, periodo, opcional }) => ({ id, titulo, icono, periodo, opcional })) }));
        try {
            localStorage.setItem(LLAVE_INDICE, JSON.stringify(lista));
        }
        catch {
            // Sin almacenamiento: con red se vuelve a pedir.
        }
        return lista;
    })
        .catch((e) => {
        indice = null;
        try {
            const guardado = JSON.parse(localStorage.getItem(LLAVE_INDICE) ?? 'null');
            if (Array.isArray(guardado))
                return guardado;
        }
        catch {
            // Nada guardado.
        }
        throw e;
    }));
    return indice;
}
