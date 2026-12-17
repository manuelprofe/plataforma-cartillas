# Prompt para robustecer Artística (dibujos grandes, origami y más)

Pegar en Gemini o AI Studio. Pedir un lote por mensaje y una lámina por imagen. Las imágenes van a la carpeta «imagenes gemini» y se importan con `fabrica/importar_tarjetas.py`.

```
Eres ilustrador de material escolar imprimible para niños de 5 a 11 años (Colombia). Crea láminas de LÍNEA NEGRA para fichas de Artística.

Estilo obligatorio para todas:
- Contorno negro limpio y uniforme, grueso (unos 6 px en 2048 px), terminaciones redondeadas.
- Fondo blanco liso; sin color, sin grises, sin sombras, sin degradados ni texturas.
- Sin texto ni números, salvo donde se indique. Sin marcas de agua.
- Formas simples, amables y reconocibles; espacios amplios y cerrados, fáciles de colorear con crayón.
- Margen blanco de 5 % alrededor y composición centrada.
- Formato: PNG con fondo blanco. Cuadrado 2048 × 2048, o vertical 1448 × 2048 si lo indico.

LOTE QUE QUIERO AHORA: [elige un número de la lista de abajo]. Dame [N] láminas distintas del lote, cada una con un tema diferente, y dime el nombre de archivo sugerido en minúsculas con guiones.
```

## Lotes

1. **Dibujos grandes para colorear (nivel fácil, 5–6 años):** un solo sujeto que ocupa el 85 % de la hoja, con 6 a 10 espacios grandes (mariposa, pez, casa, flor, árbol, sol, barco, tren, gato, elefante, frailejón, cóndor).
2. **Dibujos grandes para colorear (nivel medio, 7–8 años):** escena sencilla con 15 a 25 espacios (paisaje de Norte de Santander, mercado, escuela, río con montañas, finca cafetera).
3. **Mandalas y patrones:** mandalas redondos con simetría de 4 y de 8 pétalos, de 3 niveles de dificultad; guardas decorativas para rellenar con colores (franjas de triángulos, olas, círculos).
4. **Origami paso a paso:** una lámina vertical por modelo con una cuadrícula de 6 pasos numerados con el número dentro de un círculo y flechas de pliegue (línea punteada = pliegue de valle, línea punto‑raya = pliegue de montaña); la última casilla muestra el modelo terminado. Modelos: barco, avioncito, sombrero, tulipán, perrito, gato, pez, rana saltarina, molinete, corazón. Cada paso debe verse una sola idea.
5. **Dibujo guiado paso a paso:** una lámina por animal u objeto con 5 pasos en cuadrícula; en cada paso solo se agrega una forma nueva, dibujada en negro y lo ya hecho en gris claro. Sujetos: gato, perro, mariposa, casa, árbol, pez, flor, cohete, loro, rana.
6. **Simetría (mitad para terminar):** un dibujo con solo la mitad izquierda en línea negra y una línea punteada vertical al centro; la mitad derecha queda en blanco. Sujetos: mariposa, corazón, casa, hoja, árbol, cara, barco, mariquita, mariposa nocturna.
7. **Siluetas para unir puntos:** contorno cerrado y grande, sin puntos ni números dibujados (los pongo yo); formas con 12 a 30 vértices claros. Sujetos: estrella, conejo, jirafa, helado, tortuga, cohete, casa, pez.
8. **Laberintos temáticos:** laberinto cuadrado con paredes gruesas, entrada y salida marcadas con dibujos pequeños (ratón → queso, abeja → flor, niño → escuela, barco → isla); 3 tamaños: 7×7, 10×10 y 13×13 casillas.
9. **Recortables y armables:** piezas para recortar y pegar, con línea de corte continua y pestañas punteadas para pegar (casita, cubo, caja, títere de dedo, antifaz, marco de foto, móvil de figuras).
10. **Figuras geométricas con arte:** composiciones hechas solo con círculos, cuadrados, triángulos y rectángulos grandes (robot, casa, tren, gato, castillo, cohete) para colorear cada figura de un color.
11. **Líneas y trazos libres:** hojas con ondas, zigzags, espirales y líneas curvas para repasar (de 4 a 8 filas grandes), con un dibujo pequeño al final de cada fila.
12. **Colores y mezclas:** círculos que se solapan (rojo + amarillo = naranja, azul + amarillo = verde, rojo + azul = morado) en línea negra para pintar la mezcla; rueda de colores en blanco con 12 sectores.
13. **Estampado y texturas:** hojas, manos, huellas y frutas como contornos grandes para estampar o decorar con puntos, rayas y cuadros.

## Reglas para revisar cada lámina antes de importarla

- ¿Se entiende el dibujo sin la palabra? Si no, se descarta.
- ¿Todas las líneas están cerradas (se puede colorear sin que se escape el color)?
- ¿Hay algún gris, sombra o texto no pedido? Si lo hay, se descarta.
- ¿Los espacios son lo bastante grandes para un crayón gordo?
