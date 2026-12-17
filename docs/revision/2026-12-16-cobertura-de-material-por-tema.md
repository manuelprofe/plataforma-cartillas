# Cobertura de material por tema (16 de diciembre de 2026)

Medido sobre las 24 cartillas (Matemáticas, Español, Inglés y Artística, de transición a 5.°) y los 232 temas de sus índices.

## Lo que ya está completo

- Los 232 temas figuran como «listo» y cada uno trae sus 10 materiales (guía, dos planeadores, láminas, dos fichas, decir en parejas, prueba, hoja de caritas y nota para la casa).
- Cada unidad del pensum tiene al menos un tema con material (ninguna quedó sin tema).
- El armador de fichas genera, para cada uno de los 232 temas, entre 5 y 10 tipos de ficha con contenido (se probó tema por tema).

## Lo que faltaba y se corrigió hoy

- **Recursos por tema (Biblioteca):** solo Inglés 3.° tenía catálogo; las otras 23 cartillas mostraban la sección vacía. Ahora, si una cartilla no trae catálogo de enlaces externos, se arma sola con los materiales de cada tema (plan, guía, planeadores, láminas, fichas, proyectar y armar fichas).
- **Estrategias para el aula:** estaba vacía; ahora trae 13 estrategias con fases enactiva, icónica y simbólica.

## Lo que sigue pendiente

- **Dibujos de línea negra:** solo 293 de las 1.912 palabras de los temas (15 %) tienen dibujo propio; 147 de 232 temas no tienen ninguno. El detalle está en `docs/fichas/palabras-sin-dibujo.json` (cartilla, tema y palabra). Hoy el armador usa en su lugar el ícono a color de la cartilla, que sirve pero es pequeño.
  - Artística, Español de 3.° a 5.° y Matemáticas casi no tienen dibujos, porque son palabras abstractas (por ejemplo «acento», «cociente»). Para esas conviene crear dibujos de ejemplo o usar fichas sin dibujo (sopa de letras, clave, secuencias).
- **Juegos interactivos:** 14 cartillas no tienen juegos en `public/cartillas/juegos.json` (detalle en `docs/revision/2026-12-14-actividades-sin-material.md`).
- **Inglés 3.°, periodo 1:** el desfase con el pensum se trabaja en los encargos E10 y E12.
- **Catálogos con enlaces externos** (videos, fichas de terceros): solo Inglés 3.° los tiene; se agregan a mano, porque no se inventan enlaces.
