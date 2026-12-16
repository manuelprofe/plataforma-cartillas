# E17 · Armador de fichas, tanda 2a (formato de las guías de Manuel y 6 tipos nuevos)

Contexto: Manuel hizo 151 guías de preescolar; el catálogo está en `docs/fichas/catalogo-guias-preescolar.md` (léelo primero). El armador actual está en `src/armador/fichas/` (lee `tipos.ts`, `generador.ts`, `HojaFicha.tsx`, `pdf.ts`, `ArmadorFichas.tsx`). Reglas de siempre: celular primero (toques ≥ 48 px, 390 px sin desborde), español, redacción con conectores, nada de datos de niños fuera del navegador, el armador se carga aparte (no entra al primer paquete), no ejecutes comandos (yo corro las pruebas), no toques otros módulos ni `public/cartillas/juegos.json`, no hagas commit ni push.

## Parte A · Formato de impresión
1. Opción «Hojas por página»: **1 por hoja** o **2 iguales por hoja** (carta horizontal; la ficha se reduce a la mitad izquierda y se repite en la derecha, con una línea tenue de corte al centro). Hay que respetar el presupuesto de hoja que ya existe, ahora a media hoja.
2. **Encabezado institucional** configurable: nombre de la institución, grado/grupo, periodo, y logo opcional que el docente sube desde su equipo. Se guarda solo en el navegador del docente (localStorage o IndexedDB), nunca se envía. Aparece en la hoja impresa y en el PDF, con campos Nombre y Fecha.
3. **Nombre del niño**: la hoja puede traer una línea para escribirlo, o rellenarlo con un nombre que el docente escriba o pegue en una lista (solo en el navegador; no se guarda en servidores ni en archivos del proyecto).

## Parte B · Seis tipos nuevos (cada uno con tres dificultades y datos que salen del grado y del tema)
1. **relacionar** (unir con líneas): dos columnas de 4 a 8 pares. Modos: imagen con palabra, número con cantidad, operación con resultado, palabra con definición corta. Las imágenes salen de `public/fichas/dibujos/`; si no hay dibujo para una palabra, cae a un recuadro con la palabra.
2. **secuencia-numerica**: casillas en fila, tren o camino, con algunos números ya puestos y huecos para completar. Rango y paso por grado (transición 1 al 20; 1.° hasta 100; 2.° de 2 en 2, de 5 en 5, de 10 en 10; 3.° a 5.° múltiplos y secuencias con decimales o fracciones sencillas). Incluye «número anterior y siguiente».
3. **unir-puntos**: puntos numerados que forman una silueta. Dibuja las siluetas en un archivo `siluetas-puntos.json` como polilíneas sencillas (casa, árbol, pez, barco, cohete, mariposa), con el rango según el grado. Sin estrellas.
4. **completar-palabra**: dibujo con la palabra incompleta (falta una sílaba o una letra) y un banco de sílabas con colores. En inglés, la palabra con la letra faltante.
5. **colorear-clave**: un mosaico (cuadrícula de celdas con una etiqueta: figura, sílaba, número o palabra) y una clave de colores arriba; el niño colorea cada celda según la clave. No necesita ilustraciones.
6. **texto-punteado** (puntillismo): letras, números o palabras de hasta 12 caracteres dibujados con puntos o en trazo fantasma, en varios tamaños y con renglones para repasar. El texto lo escribe el docente o sale de la lista de nombres; no se guardan nombres. Usa la fuente escolar que ya está en `fuentes.ts`.

## Entrega
Registra los tipos nuevos en `tipos.ts` y en el generador, con descripción corta en cada selector. Amplía `scripts/pruebas/fichas.mjs` para armar los 6 tipos nuevos y comprobar que la hoja no desborda en 1 por hoja y en 2 por hoja. Al terminar, reporta qué archivos tocaste y qué no pudiste hacer.
