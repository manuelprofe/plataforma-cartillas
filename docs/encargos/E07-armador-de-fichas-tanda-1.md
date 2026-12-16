# Encargo E07 · Armador de fichas imprimibles, tanda 1

Para: Antigravity (código). Empieza solo cuando el coordinador cierre E01. Lee antes `docs/fichas/armador-fichas.md` (aprobada el 13 dic), `docs/reglamento.md` y `src/armador/Armador.tsx` para copiar el estilo del armador de planeaciones.

## Qué haces

Una pantalla nueva «Armar una ficha» en `src/armador/fichas/` (carpeta nueva, sin tocar `Armador.tsx` salvo el enlace de entrada) con **solo los tipos en negrilla de la ficha**, para validar el molde antes de seguir:

- Matemáticas: trazar números, contar y escribir cuántos, sumas y restas.
- Español: trazar letras y vocales, unir el dibujo con su sílaba inicial.
- Inglés: vocabulario con dibujo (trazar y unir).
- Artística: dibujar con guía y colorear.

Flujo: tema del pensum, tipo, opciones (rango, cantidad, dificultad, con o sin dibujos), «Ahorrar tinta» marcado de entrada, vista previa en vivo, Imprimir, Descargar PDF, «Otra igual con números nuevos», «Una por niño» y «Hoja de respuestas».

## Reglas que no se negocian

- El contenido sale de `pensum.json` y de los paquetes de cada cartilla; ningún vocabulario ni pregunta escrito dentro del código.
- Letra Andika punteada para los trazos, con la dirección correcta de escritura.
- Blanco y negro legible, una hoja carta, sin emojis ni imágenes de internet (se usan nuestros dibujos y los de `public/`).
- Sin guardar datos nuevos del niño (el apodo sale del grupo y la hoja no se guarda). Sin migración.
- Toques de 48 px o más, probado a 390 px, y sin nada técnico a la vista.
- Los nombres prohibidos del reglamento no aparecen.

## Criterio de aceptación

- A 390 px se arma una ficha de sumas en cinco toques o menos y la vista previa no desborda.
- El PDF sale en una hoja carta y se lee en blanco y negro.
- `npx tsc --noEmit` y `npm run build` sin errores (nunca `tsc -b`); la primera carga sigue bajo 2 MB (el armador carga aparte).
- Una prueba nueva `scripts/pruebas/fichas.mjs` que arma una ficha de cada tipo y comprueba que se imprime sin desbordes.
- Sin commit; el coordinador revisa a 390 px antes de aprobar.

## Qué respondes al terminar

Archivos creados o modificados, tipos entregados, lo que quedó fuera y las imágenes que falten para la siguiente tanda.

## Dibujos disponibles (agregado el 16 dic)

Manuel aportó la biblioteca de dibujos de línea negra que está en `public/fichas/dibujos/` (ya convertida a WebP liviano, en escala de grises, lista para imprimir en blanco y negro; no la modifiques ni la muevas). Úsala en lugar de cualquier otra imagen:

- `objetos/` (48): arbol, arepa, avion, banano, barco, bicicleta, borrador, bus, caballo, carro, casa, cerdo, conejo, corazon, crayola, cuaderno, estrella, flor, fresa, gallina, garza, gato, huevo, lapiz, libro, luna, mango, manzana, mariposa, morral, naranja, nube, oveja, pan, pato, pegante, pelota, perro, pez, pina, rana, regla, sandia, sol, tajalapiz, tijeras, tortuga, vaca. Sirven para contar, unir el dibujo con la sílaba inicial y colorear.
- `vocales/` (5): abeja (a), elefante (e), iguana (i), oso (o), uvas (u). Son las del trazo de vocales.
- `laminas/` (4, tamaño carta vertical): bosque, escuela, paramo, rio. Son las láminas para colorear de Artística.
- `personajes/` (5, a color, con ropa): cuadrito, renglon, postal, goma-bata y grupo. Solo para el encabezado, nunca como dibujo a colorear.

Reglas: la ficha solo nombra el dibujo por su ruta (`fichas/dibujos/objetos/rana.webp`); carga las imágenes de forma diferida y no las agregues a nada que se instale en el celular del niño (el armazón del service worker no incluye `fichas/`). Si una ficha necesita un dibujo que no está en la lista, no lo inventes: déjalo señalado en el informe para que Manuel lo genere.
