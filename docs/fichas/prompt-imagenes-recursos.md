# Prompt para generar más dibujos de las fichas

Pegar en Gemini (o AI Studio) y pedir una lámina por palabra. Las imágenes se dejan en la carpeta «imagenes gemini» y se importan con `fabrica/importar_tarjetas.py`.

```
Crea una ilustración de LÍNEA NEGRA para una ficha escolar imprimible de primaria, de este objeto o acción: [PALABRA EN ESPAÑOL / English word].

Estilo (obligatorio):
- Dibujo de contorno limpio, trazo negro uniforme y grueso (unos 6 px en 1024 px), terminaciones redondeadas.
- Fondo blanco liso, sin sombras, sin degradados, sin texturas, sin color y sin relleno gris.
- Un solo sujeto grande, centrado, que ocupe cerca del 80 % del lienzo, con margen blanco alrededor.
- Formas simples y reconocibles de inmediato por un niño de 5 a 7 años; pocos detalles, sin fondo ni escenario.
- Vista frontal o de perfil clara; que se entienda sin leer la palabra.
- Sin texto, sin letras, sin números, sin marcas de agua. Solo en los saludos puede ir un globo de diálogo con la palabra.
- Personas y animales amables, con proporciones sencillas; ropa siempre puesta.
- Formato cuadrado 1024 × 1024, PNG con fondo blanco.

Dame las variantes: A) el objeto solo; B) el objeto con una acción sencilla (si es verbo).
```

## Lotes que más hacen falta

1. **Verbos y acciones** (correr, saltar, comer, dormir, leer, escribir, lavar, abrir, cerrar): un niño o niña haciendo la acción, sin fondo.
2. **Adjetivos opuestos** (grande/pequeño, alto/bajo, lleno/vacío, largo/corto, abierto/cerrado): par de dibujos con el mismo sujeto.
3. **Oficios y comunidad** (docente, médico, agricultor, conductor, cocinero, policía): persona con su herramienta principal.
4. **Cuerpo y emociones** (cabeza, manos, pies; alegre, triste, enojado, asustado, cansado).
5. **Naturaleza de Norte de Santander** (frailejón, cóndor, mariposa, café, cebolla, maíz, río, montaña).
6. **Hogar y escuela** (mesa, silla, cama, puerta, ventana, tablero, mochila, lápiz, borrador, regla).
7. **Cantidades** (conjuntos de 1 a 10 del mismo objeto, bien separados, para contar).
8. **Figuras y patrones** (círculo, cuadrado, triángulo, rombo, óvalo, estrella, corazón) y objetos que las recuerdan.
9. **Siluetas para unir puntos y laberintos** (animal o objeto sencillo, contorno cerrado y grande).

Nombre de cada archivo: `palabra-en-minusculas.png` (por ejemplo `frailejon.png`, `jump.png`).
