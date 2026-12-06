# Reglamento del proyecto

Reglas fijas de la plataforma de cartillas. Valen para toda función nueva, todo contenido y todo
agente. Si algo choca con este reglamento, se le pregunta a Manuel antes de seguir. Las reglas de
diseño y pedagogía en detalle siguen en `CLAUDE.md`; aquí va lo que no se negocia.

## 1. Pedagogía justificada
- Todo tema, desempeño y actividad se apoya en una fuente oficial: MEN (DBA, EBC, lineamientos),
  Colombia Aprende y, para inglés, British Council y el Currículo Sugerido de Inglés del MEN.
- La malla de cada grado sale de `docs/pedagogia/pensum/`. Lo que no esté allí no entra sin fuente.
- Mission Stars (calcomanías) reconoce conductas, no solo aciertos. Nunca se quitan.
- El error es parte del juego: sin "perdiste", sin tablas de posiciones, voz privada.

## 2. Identidad Cuaderno Vivo
- Nombre público: El Cuaderno de Goma. Personajes: Goma, Cuadrito, Renglón, Postal, los héroes
  Garabato (Coco, Nube, Rulo) y los vecinos. Calcomanías en lugar de estrellas.
- Nada de English Adventure Quest, Lumi, Pixie, Cosmo, Nova ni la metáfora de la luz: evita
  problemas de derechos con el trabajo de grado.
- Estilo: lápiz con textura en la plataforma; plastilina y fieltro en videos y redes. Voces
  caricaturescas propias, nunca imitando personajes famosos.
- Adultos: serio y profesional. Niños: cómodo, alegre, que dé ganas de volver.

## 3. Para el aula real
- Celular primero: toques de 48 px o más, probado a 390 px, fluido en gama baja.
- Liviano y sin conexión: primera carga por debajo de 2 MB.
- Primero audio e imagen, después texto: se usa sin saber leer.
- Todo material de clase se puede imprimir.
- Nada técnico a la vista del niño.

## 4. Datos de menores (Ley 1581 de 2012)
- Del niño solo apodo y progreso. Sin correo, sin grabaciones de voz.

## 5. Cómo se trabaja
- Una función nueva empieza con una **ficha** (`docs/fichas/`, plantilla abajo) que Manuel
  aprueba antes de programar.
- Contenido separado del motor: los juegos son plantillas; el contenido va en datos.
- Nada sin probar se publica. Cada push a la rama `ccr-c31d414e-rt7zgq` se publica solo en
  Cloudflare Pages, así que solo se sube trabajo probado. Sin `push --force`, sin tocar `main`.
- Las migraciones de Supabase las aplica Manuel a mano; nadie más.
- Un hilo por día; sin hilos en paralelo salvo que Manuel lo pida.
- Español en interfaz, comentarios y commits; el contenido de inglés va en inglés.
- Redacción fluida (Manuel, 6 dic 2026): nada de frases cortas una tras otra separadas por punto seguido;
  las ideas que van juntas se unen con conectores (porque, por eso, además, y, así que, sin embargo...).
  Aplica a la interfaz, los documentos, las políticas y los mensajes a Manuel.

## Plantilla de ficha

```
# Ficha: <nombre>
Qué hace: una o dos frases.
Para quién: docente, niño, coordinador, familia.
Cómo se usa: los pasos, desde el celular.
Qué no hace: lo que queda fuera a propósito.
Datos y base: tablas o migraciones que toca.
Cómo sabemos que quedó bien: comprobaciones concretas.
Estado: borrador | aprobada (fecha) | publicada (fecha)
```
