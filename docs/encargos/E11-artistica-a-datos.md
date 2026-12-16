# Encargo E11 · Artística: de la malla a `pensum.json` (6 grados)

Para: Antigravity. No ejecutes comandos (el coordinador corre las herramientas). No hagas commit. Escribe solo en `herramientas/pensum_a_json.py` y, si hace falta, en `src/pensum/` y `supabase/migraciones/027-cartillas-artistica.sql` (escribirla, nunca aplicarla).

## Contexto

`docs/pedagogia/pensum/artistica.md` (aprobada por Manuel; versión 1 con citas verificadas el 16 dic) tiene la malla de Artística de transición a 5.°: 8 unidades por grado, 2 por periodo en un calendario de 4 periodos y U1–U3, U4–U6 y U7–U8 en uno de 3. `herramientas/pensum_a_json.py` ya convierte `matematicas.md`, `espanol.md` e `ingles.md` en `public/cartillas/<materia>-<grado>/pensum.json` y `public/cartillas/catalogo.json`.

## Qué haces

1. Lee `pensum_a_json.py` y los `.md` de matemáticas y de español, y lee `artistica.md`: la estructura es distinta (lenguajes artísticos, conceptos matemáticos, herramientas digitales).
2. Haz que `pensum_a_json.py` también procese `artistica.md` y escriba `public/cartillas/artistica-0` a `artistica-5/pensum.json` con **el mismo esquema** que matemáticas (`cartilla`, `materia`, `grado`, `gradoNombre`, `guia`, `titulo`, `fuente`, `proposito`, `dba`, `ebc`, `unidades` con `id`, `numero`, `titulo`, `periodo` como `{"4": n, "3": n}`, `temas`, `dba`, `desempenos`, `analogo`). Las referencias del MEN (Documento 16 y 21) van como `dba`/referentes del grado; no inventes códigos DBA que no existan.
3. Que el catálogo (`catalogo.json`) incluya las 6 cartillas con `guia` Cuadrito o la que diga la malla.
4. Revisa en `src/pensum/` y `src/cartillas.ts` qué listas de materias están escritas a mano y agrega Artística donde falte, sin romper las otras tres.
5. Escribe `supabase/migraciones/027-cartillas-artistica.sql` copiando la forma de `009` (alta de las cartillas sin publicar); **no la ejecutes**.

## Criterio de aceptación

- Los 6 `pensum.json` salen con 8 unidades cada uno y 2 por periodo en el calendario de 4 periodos.
- Ninguna unidad queda sin periodo, desempeño o tema.
- Las otras 18 cartillas no cambian (el coordinador compara con git).

## Qué respondes

Los archivos tocados, las decisiones de mapeo que tomaste y lo que la malla no permitió convertir.
