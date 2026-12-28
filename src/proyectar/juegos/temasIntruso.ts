// Temas que sirven para «El intruso»: solo los que forman un grupo claro (animales, útiles, figuras…).
// Un tema de letras, sílabas, rimas, tildes o gramática no entra, porque allí una palabra de otro tema
// también puede cumplir la regla y el salón perdería con una respuesta correcta.
// Todo lo que se muestra sale de aquí: las palabras del tema y el intruso, que nunca comparte grupo con él.

export interface TemaIntruso {
  /** Grupos a los que pertenece; dos temas que comparten alguno no se prestan intrusos. */
  grupos: readonly string[];
  /** Palabras que sin duda son del grupo, tal como están en la cartilla. */
  palabras: readonly string[];
  /** Solo presta palabras para otros temas; el juego no se ofrece con este. */
  soloPresta?: boolean;
}

const t = (grupos: string, palabras: string, soloPresta = false): TemaIntruso => ({ grupos: grupos.split(' '), palabras: palabras.split('|'), soloPresta });

export const TEMAS_INTRUSO: Readonly<Record<string, Readonly<Record<string, TemaIntruso>>>> = {
  'artistica-0': {
    colores: t('color', 'amarillo|azul|rojo|verde'),
    sonidos: t('sonido', 'tambora|maraca', true),
  },
  'espanol-1': {
    medios: t('medio', 'la radio|la televisión|el periódico|el computador|el celular|el teléfono'),
    vocales: t('cosa', 'árbol|escalera|elefante|iglesia|isla|oso', true),
  },
  'espanol-2': {
    fabula: t('animal', 'león|ratón|liebre|tortuga|hormiga|grillo|zorro', true),
    medios: t('medio', 'radio|televisión|periódico|celular|cámara'),
  },
  'espanol-3': {
    medios3: t('medio', 'periódico|radio|internet|computador|celular'),
    ortografia3: t('cosa', 'zapato|cebolla|sopa|queso|koala', true),
  },
  'ingles-0': {
    cara: t('cuerpo', 'eyes|mouth|nose|head|shoulders|knees|toes'),
    colores: t('color', 'red|yellow|blue'),
    numeros: t('numero', 'one|two|three'),
    juguetes: t('juguete', 'doll|bike|car', true),
    formas: t('forma', 'circle|triangle|square'),
    emociones: t('emocion', 'happy|excited|surprised|sad|scared|tired'),
    animales: t('animal', 'dog|cat|cow|goat|donkey|monkey|parrot|snake|jaguar|turtle'),
    familia: t('persona', 'mom|dad|sister|brother|grandmother|grandfather|baby'),
    oficios: t('persona', 'teacher|farmer|driver|doctor|nurse|police officer|cook|seller'),
  },
  'ingles-1': {
    salon: t('salon', 'chair|book|notebook|pencil|pen'),
    hogar: t('hogar', 'bed|sofa|shower', true),
  },
  'ingles-2': {
    frutas: t('comida', 'apple|banana|grapes|mango|tomato|carrot|rice'),
    deportes: t('deporte', 'soccer|swimming|basketball|cycling|walking|jogging'),
    animales: t('animal', 'dog|cat|bird|parrot|cow|bee|iguana|fish'),
    cumple: t('fiesta', 'gift|balloon|calendar', true),
  },
  'ingles-3': {
    escuela: t('util', 'pencil|eraser|notebook|ruler|scissors|backpack|book|pen|crayon'),
    colores: t('color', 'red|blue|green|yellow|orange|purple|pink|brown|black|white'),
    numeros: t('numero', 'one|two|three|four|five|six|seven|eight|nine|ten'),
    cuerpo: t('cuerpo', 'face|eyes|ears|nose|mouth|teeth|hand|arm|leg|foot'),
    familia: t('persona', 'mother|father|sister|brother|grandmother|grandfather|baby'),
    hora: t('numero', "one o'clock|three o'clock|six o'clock|seven o'clock|nine o'clock|twelve o'clock"),
    barrio: t('lugar', 'park|river|tree|street|church|market'),
    aparatos: t('util', 'TV|computer|tablet|cell phone|earphones'),
    sintomas: t('cuerpo', 'flu|fever|cough|headache|stomachache|sore throat'),
    numeros1000: t('numero', 'one hundred|two hundred|three hundred|four hundred|five hundred|six hundred|seven hundred|eight hundred|nine hundred|one thousand'),
  },
  'ingles-4': {
    chatarra: t('comida', 'sugar|salt|candy|sausage|soda'),
    comoes: t('cualidad', 'tall|short|nice|clever|friendly|shy'),
    quehaces: t('oficio', 'sweep|dust|throw away'),
  },
  'ingles-5': {
    rutinahora: t('rutina', 'wake up|have a bath|brush my teeth|tidy my room|go to the park'),
    limites: t('persona', 'uncle|aunt|cousin', true),
    comparo: t('lugar', 'city|town|country', true),
    medios: t('medio', 'TV|radio|newspaper|documentary|cartoon'),
  },
  'matematicas-0': {
    numeros: t('numero', 'uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez'),
    formas: t('forma', 'círculo|cuadrado|triángulo|rectángulo'),
  },
  'matematicas-1': {
    cuerpos: t('forma', 'cubo|esfera|cilindro|cono'),
    medir: t('medida', 'regla|reloj|calendario', true),
  },
  'matematicas-2': {
    figuras: t('forma', 'triángulo|cuadrado|rectángulo|octágono|cubo|prisma|cilindro|cono|esfera'),
    medir: t('medida', 'metro|centímetro|kilogramo|gramo|litro|hora'),
  },
  'matematicas-3': {
    fracciones: t('fraccion', 'medio|tercio|cuarto|octavo'),
    medir: t('medida', 'metro|centímetro|kilogramo|gramo|litro'),
  },
  'matematicas-4': {
    geometria: t('geometria', 'ángulo recto|ángulo agudo|ángulo obtuso|paralelas|perpendiculares'),
    medidas: t('medida', 'kilogramo|libra|litro|galón'),
  },
};
