# Catálogo de las guías de preescolar de Manuel (base para la tanda 2 del armador de fichas)

Fuente: `Escritorio\GUIAS PREESCOLAR` (151 PDF y 4 plantillas de Word). Revisé a la vista unas 100 primeras páginas y clasifiqué el resto por el nombre del archivo; las carpetas de números (`NUMERO 10 GRANDE`, etc.) y algunas de proyectos las supongo por el nombre.

## Formato común (lo primero que debe resolver el armador)
- 143 de las 151 son **hoja carta horizontal con dos copias iguales** (se corta por la mitad: una guía por niño). Las demás son una página vertical completa.
- Encabezado con el **logo y el nombre de la institución**, el grado y los campos Nombre y Fecha.
- Dibujos de línea gruesa, listos para fotocopiar en blanco y negro (algunas llevan color).
- Opciones que el armador debe tener: «1 por hoja», «2 iguales por hoja (para cortar)», encabezado con el nombre y el logo de la institución del docente, y campos Nombre/Fecha.

## Tipos de ficha y cómo crecen en los otros grados

| # | Tipo | Ejemplos de tus guías | Hoy en el armador | Cómo se adapta a otros grados |
|---|---|---|---|---|
| 1 | Colorear con clave | tortuga de figuras, dinosaurio de sílabas D, «Aventura en la sabana» | no | La clave cambia: figuras y colores (transición), sílabas y vocales (1.°), múltiplos o fracciones (3.° a 5.°), vocabulario en inglés. |
| 2 | Lámina libre para colorear (festivos, temas) | Papá Noel, pesebre, 20 de julio, Batalla de Boyacá | sí (artística) | Se amplía la biblioteca de láminas con un título y un texto corto según el grado. |
| 3 | Relacionar con líneas (unir) | palabra con imagen, profesión con herramienta, residuo con contenedor, sombras blanco y negro | parcial (unir sílaba) | Imagen con palabra, número con cantidad, operación con resultado, término con definición. |
| 4 | Encerrar, tachar o encontrar el diferente | «¿Cuál es diferente?», atención y concentración, abecedario | no | Sube la dificultad: más elementos, parecidos más sutiles, palabras en lugar de dibujos. |
| 5 | Clasificar | animales domésticos y salvajes, vivíparos y ovíparos, seres vivos y no vivos | no | Tablas de dos o tres columnas con la lista de ítems de cada materia. |
| 6 | Secuencia numérica y series | 1 al 15, 1 al 40, familias del 20 al 70, sucesiones | sí (trazar y contar) | El rango y el paso crecen: de 1 a 100, de 2 en 2 y de 5 en 5, tablas de multiplicar, secuencias con decimales. |
| 7 | Unir puntos | caballo 1 al 30, dinosaurio 1 al 25, repaso 1 al 60 | no | Rango y salto según grado; la figura sale de la biblioteca. |
| 8 | Trazos y grafomotricidad | líneas onduladas, zigzag, espiral, la llama, trazos de la alpaca | sí | Más complejidad: de curvas simples a caligrafía de palabras. |
| 9 | Repasar números, letras y sílabas (huecos para repasar) | números 60 al 69, abecedario, `la le li lo lu`, nombre punteado | sí | Palabras y frases cortas, cursiva, los datos del propio niño (ver aviso de privacidad). |
| 10 | Completar palabra o dibujo | sílaba que falta, «¿Qué le falta?» | no | Letra o sílaba que falta, palabra en inglés, número que falta. |
| 11 | Operaciones con dibujos | sumas 1 al 10, restas tachando, sumas verticales | sí (sumas y restas) | Más cifras y llevando; luego multiplicación y división con grupos de dibujos. |
| 12 | Recortar y pegar, ordenar | «Recorta y ordena» 41 al 49, figuras geométricas | no | Ordenar números grandes, oraciones, pasos de un proceso. |
| 13 | Dactilopintura, rasgado y relleno con material | flor, palabras de oficio | no | Solo en preescolar y primero; en los demás grados pasa a collage o a proyecto. |
| 14 | Dibujar y describir | «Mi mascota», mapa del barrio, árbol genealógico | no | Se vuelve un registro de observación o un texto corto por grado. |
| 15 | Lectura corta y poema | poema 7 de agosto, trabalenguas | no | Texto con preguntas de comprensión, con extensión según el grado. |
| 16 | Evaluación bimestral | pre-escritura, proyectos del tercer periodo | no | Combina varios tipos anteriores en una hoja, con puntaje opcional para el docente. |
| 17 | Portada de periodo y tarjetas | «Bienvenidos al cuarto periodo», «Gracias por tu amistad» | no | Portada con el nombre de la materia, el periodo y el grado. |

## Lo que sí se puede generar con código
Los tipos 3 a 12 son estructuras repetibles: el armador pone los datos (palabras, números, imágenes) y dibuja la hoja. Con eso salen la mayoría de tus fichas para **cualquier grado**, cambiando solo los datos.

## Lo que depende de ilustraciones
La mayoría de las láminas (dinosaurio de sílabas, tortuga de formas, pesebre, caballo para unir puntos) son dibujos hechos por un ilustrador. El armador hoy tiene 62 dibujos propios. Para cubrir tus tipos hace falta una **biblioteca de siluetas** (animales, objetos, frutas, personajes) que se generan con Gemini en el estilo del Cuaderno y se guardan como láminas de línea.

## Avisos importantes
1. **Derechos de autor.** Varias de tus guías traen ilustraciones de terceros: marcas de agua o enlaces de otros sitios (materialeducativo…blogspot, Aula Creativa, MundoDeRukkie, Mar Yupi), y la evaluación bimestral usa a Peppa Pig. Sirven para usar en tu aula, pero **no deben copiarse a la plataforma**, que se va a vender a instituciones. Sí podemos copiar la **estructura** de cada ficha y hacer dibujos propios.
2. **Datos de menores.** `NOMBRES PUNTILLISMO` contiene nombres de estudiantes reales: no se usa como ejemplo. En el armador, el nombre del niño debe salir de la lista del docente, que se queda en su navegador.
3. **Nombre de la institución.** Debe ser configurable por el docente, no fijo.
