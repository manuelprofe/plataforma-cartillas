#!/usr/bin/env python3
"""Encarga a Antigravity el borrador del repaso y de las explicaciones de las láminas de cada tema.

Deja un archivo por tema en docs/pedagogia/repasos/<cartilla>/<tema>.json (con emojis, fácil de corregir a mano);
herramientas/repasos_a_json.py lo revisa y lo vuelve datos del paquete. No repite los temas que ya existen.
Uso: python herramientas/repasos_encargar.py <carpeta de fabrica> [--hilos 3] [--por 3] cartilla[/tema] ...
"""
import json, pathlib, re, sys, threading, queue, argparse

RAIZ = pathlib.Path(__file__).resolve().parent.parent
PUB, SAL = RAIZ / "public/cartillas", RAIZ / "docs/pedagogia/repasos"
GRADOS = ["Transición (5 años, todavía no lee)", "1.° (6 años, empieza a leer)", "2.° (7 años)", "3.° (8 años)", "4.° (9 años)", "5.° (10 años)"]


def emojis():
    nombres = {p.stem for p in (RAIZ / "herramientas/twemoji").glob("*.svg")}
    res = []
    for n in sorted(nombres):
        try: res.append("".join(chr(int(x, 16)) for x in re.split("[-_]", n)))
        except ValueError: pass
    return " ".join(res)


REGLAS = """Escribes el repaso de un tema escolar y la explicación de sus palabras clave, para niños de Colombia.
Material: {materia}. Grado: {grado}.

Devuelve SOLO un arreglo JSON (sin comentarios ni ```), con un objeto por tema, en este orden: {ids}. Forma de cada objeto:
{{"tema":"id","palabras":[...],"ejercicios":[...]}}

PALABRAS: una entrada por cada palabra clave del tema, con la misma escritura y en el mismo orden:
{{"palabra":"sujeto","que":"Es de quién o de qué se habla.","ejemplo":"[La gallina] come maíz.","dibujos":["🐔","🌽"]}}
- "que": explica QUÉ ES con palabras que un niño de ese grado entiende, en una oración de máximo 13 palabras. No repite la palabra como explicación.
- "ejemplo": un ejemplo concreto y correcto, máximo 9 palabras, con [corchetes] solo en la parte que muestra la palabra explicada. Si la palabra es de gramática, el ejemplo es una oración y los corchetes marcan esa parte.
- "dibujos": 1 a 4 emojis que muestran EXACTAMENTE lo que dice el ejemplo (lo que se nombra se ve). Nada de símbolos genéricos.
{ingles_palabras}
EJERCICIOS: exactamente {cuantos} por tema, variados, de fácil a menos fácil, que practiquen el objetivo del tema y no la definición de memoria.
Tipos permitidos en este grado: {tipos}
{formas}
Todos llevan además: "id" (corto, sin tildes, único), "habilidad" (2 a 4 palabras, qué se practica), "pregunta" (máximo 8 palabras), "pista" (máximo 9 palabras, ayuda a pensar y NUNCA dice la respuesta ni la contiene), "explica" (máximo 10 palabras, por qué es así) y, si ayuda, "dibujos" (1 a 5 emojis del enunciado).
Reglas de los ejercicios:
- Una sola respuesta correcta, sin discusión. Las otras opciones son errores comunes, claramente incorrectos. Verifica cada cuenta y cada dato.
- Opciones cortas: máximo 24 letras. Frases: máximo 45 letras. Una pieza de ordenar: máximo 12 letras; entre 3 y 5 piezas, con un solo orden correcto.
- Los "dibujos" del enunciado no delatan la respuesta y todo lo que se nombra se ve.
- Si la pregunta depende de un cuento o texto, la frase trae todo lo necesario; no se menciona un texto que no está.
- Primera palabra de cada oración en mayúscula; signos de apertura y cierre; tildes correctas; lenguaje de Colombia (carro, esfero, tiple), trato de "tú".
- Sin marcas, sin personas reales, sin violencia, sin "perdiste".
- Emojis SOLO de esta lista (ningún otro), o "@palabra" para usar el dibujo de una palabra clave del tema: {emojis}

TEMAS:
{temas}
"""
FORMAS = {
    "escoger": '- escoger: {"tipo":"escoger","frase":"texto opcional","opciones":[{"texto":"La gallina","dibujos":["🐔"]},...3 opciones],"correcta":0}. "dibujos" en la opción es opcional.',
    "escoger-dibujo": '- escoger con dibujos: {"tipo":"escoger","opciones":[{"voz":"El perro","dibujos":["🐕"]},...3 opciones],"correcta":0}. El niño NO lee: la opción es solo dibujo (de 1 a 5 emojis; para cantidades se repite el emoji) y "voz" dice qué es. Los dibujos de las opciones son distintos entre sí.',
    "completar": '- completar: {"tipo":"completar","frase":"Los niños ___ con la pelota.","opciones":[{"texto":"juegan"},{"texto":"juega"},{"texto":"jugar"}],"correcta":0}. Un solo hueco ___.',
    "ordenar": '- ordenar una oración o una secuencia: {"tipo":"ordenar","piezas":["La","tortuga","camina","despacio."]}, en el orden correcto. Máximo 5 piezas.',
    "armar": '- armar una palabra con sílabas: {"tipo":"ordenar","junto":true,"dibujos":["🌻"],"piezas":["gi","ra","sol"]}, sílabas bien separadas en español, palabra de 2 a 4 sílabas relacionada con el tema. "explica" dice qué significa la palabra (no "al unir las sílabas…") y la pregunta puede ser "Arma el nombre del dibujo."',
    "armar-en": '- armar una palabra en inglés con letras: {"tipo":"ordenar","junto":true,"dibujos":["🐱"],"piezas":["c","a","t"]}, palabra de 3 a 5 letras del tema, o partes de una palabra larga.',
    "unir": '- unir parejas: {"tipo":"unir","parejas":[{"a":"El perro","dibujo":"🐕","b":"ladra."},...3 parejas]}. Cada lado máximo 18 letras; cada "a" va con un solo "b".',
    "unir-dibujo": '- unir dibujos: {"tipo":"unir","parejas":[{"a":"El perro","dibujo":"🐕","b":"El hueso","dibujoB":"🦴"},...3 parejas]}. El niño NO lee: los dos lados llevan dibujo y "a" y "b" se oyen. Cada "a" va con un solo "b".',
}


def tipos_de(materia, g):
    if g == 0: return ["escoger-dibujo", "unir-dibujo"], 8
    if materia == "ingles": return ["escoger", "completar", "ordenar", "armar-en", "unir"], 8
    return ["escoger", "completar", "ordenar", "armar", "unir"], 8


def resumen(cart, t):
    d = json.loads((PUB / cart / f"materiales/{t}.json").read_text(encoding="utf-8"))
    g = next((m for m in d["materiales"] if m["tipo"] == "guia"), None)
    lineas = [f"## tema: {t}"]
    ix = json.loads((PUB / cart / "materiales/indice.json").read_text(encoding="utf-8"))
    n = next(x for x in ix["temas"] if x["id"] == t)
    lineas.append(f"Nombre: {n['nombre']}. {n.get('titulo') or ''}")
    if g:
        lineas += [b["texto"].replace("*", "") for b in g["bloques"] if b["tipo"] == "parrafo" and "Objetivo" in b["texto"]]
        for i, b in enumerate(g["bloques"]):
            if b["tipo"] == "titulo" and "odelo" in b["texto"]: lineas.append("Ideas que dice el docente: " + " / ".join(g["bloques"][i + 1].get("items", [])).replace("*", ""))
    lineas.append("Palabras clave: " + " | ".join(p["en"] + (f" ({p['es']})" if p.get("es") else "") for p in d["palabras"]))
    ej = [b["objetivo"].replace("*", "") for m in d["materiales"] for b in m["bloques"] if b["tipo"] == "item-prueba"][:4]
    lineas.append("Así evalúa hoy el tema (solo para orientarte): " + " / ".join(ej))
    return "\n".join(lineas)


def encargo(cart, temas):
    materia, g = cart.rsplit("-", 1); g = int(g)
    tipos, n = tipos_de(materia, g)
    en = materia == "ingles"
    ing = ('- Esto es INGLÉS: "palabra" y "ejemplo" van en inglés; "que" es la explicación en español (qué significa y cuándo se usa); agrega "ejemploEs" con la traducción natural del ejemplo.\n'
           '- En los ejercicios, "pregunta", "pista" y "explica" van en español; la frase, las opciones y las piezas van en inglés (o en español solo al unir inglés con su significado).\n') if en else ""
    nombre = {"ingles": "Inglés", "espanol": "Español", "matematicas": "Matemáticas", "artistica": "Educación Artística"}[materia]
    return REGLAS.format(materia=nombre, grado=GRADOS[g], ids=", ".join(temas), cuantos=n, tipos=", ".join(tipos) + ". Usa todos los tipos al menos una vez" + (", y al menos dos veces armar palabras." if "armar" in tipos else "."),
                         formas="\n".join(FORMAS[t] for t in tipos), emojis=emojis(), ingles_palabras=ing, temas="\n\n".join(resumen(cart, t) for t in temas))


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    a = argparse.ArgumentParser(); a.add_argument("fabrica"); a.add_argument("--hilos", type=int, default=3); a.add_argument("--por", type=int, default=3)
    a.add_argument("--modelo", default="antigravity"); a.add_argument("que", nargs="+"); o = a.parse_args()
    sys.path.insert(0, o.fabrica); import ia_local
    cola = queue.Queue()
    for q in o.que:
        cart, _, uno = q.partition("/")
        ids = [t["id"] for t in json.loads((PUB / cart / "materiales/indice.json").read_text(encoding="utf-8"))["temas"]]
        falta = [t for t in ids if (not uno or t in uno.split(",")) and not (SAL / cart / f"{t}.json").exists()]
        for i in range(0, len(falta), o.por): cola.put((cart, falta[i:i + o.por]))
    parar = threading.Event()

    def obrero():
        while not parar.is_set():
            try: cart, temas = cola.get_nowait()
            except queue.Empty: return
            # Sin gasto: si se acaba la cuota de Antigravity se para; nunca se desvía a la API que puede cobrar.
            if ia_local._en_pausa("antigravity"): parar.set(); print("PAUSA: cuota agotada", flush=True); return
            try:
                r = ia_local.pedir(encargo(cart, temas), tarea=f"repaso {cart}: {', '.join(temas)}", modelo=o.modelo, reglas=False)
                datos = json.loads(r[r.index("["):r.rindex("]") + 1])
                (SAL / cart).mkdir(parents=True, exist_ok=True)
                for d in datos:
                    if d["tema"] in temas: (SAL / cart / f"{d['tema']}.json").write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
                print("listo", cart, *temas, flush=True)
            except Exception as e:
                print("FALLA", cart, temas, str(e)[:200], flush=True)

    hs = [threading.Thread(target=obrero) for _ in range(o.hilos)]
    [h.start() for h in hs]; [h.join() for h in hs]
