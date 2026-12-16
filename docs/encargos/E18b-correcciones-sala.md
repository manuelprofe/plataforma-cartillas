# E18b · Correcciones de la Sala de juegos (devuelta en revisión)

Revisé tu entrega de E18 con capturas reales (`scripts/pruebas/capturas-e18.mjs`, a 390 y 1900 px). La Biblioteca quedó bien. La Sala (`src/sala/Sala.tsx`, `src/sala/sala.css`) tiene tres defectos que hay que corregir antes de aprobarla. No ejecutes comandos ni hagas commit.

1. **En computador (1900 px) cada tema muestra una sola tarjeta angosta (≈ 330 px) a la izquierda y más de la mitad de la pantalla en blanco.** Es justo lo que Manuel pidió eliminar. Los juegos de cada tema deben repartirse en una **cuadrícula** de 3 a 4 columnas que llene el ancho disponible (por ejemplo `grid-template-columns: repeat(auto-fill, minmax(300px, 1fr))`), y las tarjetas deben crecer hasta ocupar su columna. Revisa que el contenedor del tema no tenga un ancho máximo ni `display` que lo deje en una columna.
2. **En celular (390 px) el cuadro de búsqueda mide unos 400 px de alto**, ocupa media pantalla y empuja todo lo demás. Debe ser una sola línea de unos 48 px, con el ícono dentro. Busca la regla (probablemente un `flex` o `height`/`aspect-ratio` heredado) que lo estira.
3. **La página sigue siendo una lista de más de 100 juegos sin pliegue.** Muestra por defecto solo los juegos «De mi clase actual» (o, si no hay grupo, el primer grado y la primera materia) y deja el resto detrás de los filtros que ya tienes, para que no haya que desplazarse miles de píxeles. En la fila de filtros de grado aparecen solo «Transición» y «3.°»: confirma si es porque solo esos grados tienen juegos y, si no, muestra los grados con juegos.

Mantén todo lo ya bueno (encabezado explicativo, botones Proyectar / Dejar de tarea / Probar, filtros grandes, botón «Armar un juego»). Reporta qué cambiaste.
