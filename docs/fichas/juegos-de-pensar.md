# Ficha: juegos de pensar de matemáticas (3.° a 5.°)

Estado: **borrador para que Manuel lo apruebe** (5 dic 2026). Todavía no hay código.
Boceto: `docs/fichas/juegos-de-pensar-boceto.html` (abrirlo en el navegador) y su captura `juegos-de-pensar-boceto.png`.

## Qué es

Rompecabezas de mover objetos sobre un tablero de casillas visto en perspectiva desde arriba. Cuadrito
empuja sacos, gira puentes, mueve palancas y llena balsas. **La matemática es la llave del tablero**: no
se hace una pregunta al final, sino que el niño solo pasa si piensa la cuenta antes de empujar. Si un saco
queda mal puesto, el camino se tranca y hay que pensar de nuevo (botón de deshacer, sin castigo).

## Estilo (inspirado en las capturas de Manuel, no copiado)

- Volumen de bloques (voxel / low-poly), cámara isométrica o cenital, luz cálida de tarde, niebla suave y faroles.
- Nada oscuro ni de miedo: nada de cementerios ni noche cerrada. Paisajes de Colombia y Norte de Santander
  que siguen los 4 mapas pintados del año: **valle** (periodo 1), **río** (2), **bosque** (3) y **páramo de
  Santurbán** (4). Objetos de aquí: sacos de café, panela, canastas de frutas, balsas de guadua y vagones.
- Personajes del Cuaderno: Cuadrito juega y Goma da la pista después de 3 intentos.

## Cómo encaja con lo planeado

| Grados | Juego de matemáticas | Estado |
| --- | --- | --- |
| Transición a 2.° | Plataformas (vista de lado, `src/juegos/plataformas/`) | Ya existe; sigue igual |
| 3.° a 5.° | **Juegos de pensar** (esta ficha) | Ocupa el bloque del 14 dic del calendario ("ficha y juego de matemáticas para 3.° a 5.°") |

Se reusa lo que ya probó el motor de plataformas: casillas, turnos, cajas que se empujan, palancas, puertas
con reto, placas en orden y agua que se cruza con una caja. Como siempre, cada juego tiene **4 niveles, uno por periodo**.

## Mecánicas por grado y periodo (primeras unidades de cada malla)

| Grado | Tema de la malla | Rompecabezas | Por qué obliga a pensar |
| --- | --- | --- | --- |
| 3.° | Números hasta 9.999 (valor posicional) | Llevar a la báscula sacos de mil, cien, diez y uno hasta formar el número del letrero (2.345). | Hay que descomponer el número antes de mover nada. |
| 3.° | Problemas aditivos | La balsa solo cruza con una carga exacta (12). Hay más sacos de los necesarios y algunos tapan el paso. | Hay que elegir qué sumandos usar y en qué orden empujarlos. |
| 3.° | Multiplicación | Una puerta se abre cuando las cajas forman un rectángulo de 3 × 4 sobre las placas. | Ver la multiplicación como filas por columnas. |
| 3.° | División | Repartir los sacos en canastas iguales; lo que sobra va a la bodega (el residuo). | El reparto y el residuo se ven y se tocan. |
| 4.° | Números hasta 999.999 y redondeo | El vagón se detiene en la estación que redondea su número (a la decena de mil más cercana). | Redondear decide hacia dónde se empuja. |
| 4.° | Múltiplos, divisores y secuencias | Puentes que solo sostienen múltiplos de 3. También placas que se pisan siguiendo una secuencia (+4, ×2). | Predecir el término siguiente antes de dar el paso. |
| 4.° | Fracciones | Llenar el tanque del acueducto con bloques de ½, ¼ y ⅛ hasta completar 1. | Hay que componer la unidad con partes distintas. |
| 4.° | Comparar fracciones | Ordenar tablones de mayor a menor para armar una escalera que sí sube. | Si el orden está mal, la escalera no sirve. |
| 5.° | Potencias y primos | Las cajas compuestas se parten contra una piedra en sus factores primos (12 → 2, 2, 3). Las cajas primas no se parten. | Descomponer en factores para que las piezas quepan. |
| 5.° | Operaciones y orden | Palancas que se mueven en el orden correcto de las operaciones para abrir la compuerta. | Respetar la jerarquía de las operaciones. |
| 5.° | Fracciones y decimales | Una balanza con pesas de 0,5, 0,25 y ¾ que debe quedar en equilibrio. | Equivalencia entre fracción y decimal. |
| 5.° | Proporcionalidad | Una receta de panela: por cada 2 sacos de caña van 3 de agua. Hay que cargar el trapiche en la misma razón. | La razón se conserva al agrandar la receta. |

Para los periodos 3 y 4 (geometría, medida y datos) quedan para la ronda 2: cercar la huerta (perímetro),
cubrir el patio con baldosas (área), coordenadas para llevar a Cuadrito a (3, 4) y simetría con espejos.

## Tecnología (web y Android)

- La misma app (React + TypeScript), instalable en Android y sin conexión, como hoy.
- **Motor nuevo `src/juegos/pensar/`**, puro y por turnos como `plataformas/motor.ts`, con su prueba en Node.
- **Dibujo 2,5D** en Canvas 2D con dibujos isométricos ya renderizados (modelos de bloques hechos en Blender,
  que ya está instalado en el PC, y exportados a WebP). La luz y la sombra van dentro del dibujo y la niebla es
  una capa encima. **Sin motor 3D (three.js)**: pesaría unos 150 KB más los modelos y gastaría batería. Se
  mantiene la meta de menos de 2 MB y menos de 50 ms por toque en un celular barato.
- Controles: tocar la casilla vecina o las 4 flechas grandes, más deshacer y reiniciar. Todo funciona sin
  leer: el reto se dice en voz alta y se muestra con dibujos y números.
- **Cada nivel se comprueba solo**: un resolvedor busca la solución y avisa si el nivel no tiene salida o si
  es demasiado fácil. Las IAs (gemma o Gemini) pueden proponer niveles y el resolvedor los filtra antes de
  que Claude los revise.
- Niveles en JSON dentro de la cartilla (`misiones` con `pensar: { mapa, reto }`), como las otras plantillas.

## Lo que Manuel decide

1. ¿Aprueba el estilo del boceto (bloques, luz cálida, niebla suave, paisajes de los 4 periodos)?
2. ~~¿Reemplazan a las plataformas de 3.° a 5.°?~~ Decidido (6 dic): **no las reemplazan, las complementan**.
3. ¿Cómo se llama? Propuestas: *Los caminos de Cuadrito*, *Piensa y empuja* o *El taller de Cuadrito*.
4. Fecha: el bloque del 14 dic, o adelantarlo para que 3.° arranque ya con este juego (15 dic).
