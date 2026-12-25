#!/usr/bin/env python3
"""Materiales del docente por tema para cartillas en español (matemáticas, español, ...).

El contenido se escribe en docs/pedagogia/materiales/<cartilla>.py (solo datos: una lista TEMAS);
este script lo vuelve documentos de bloques (los mismos que usa inglés 3) en
public/cartillas/<cartilla>/materiales/: indice.json y <tema>.json.

Cada tema trae: guía, planeador de la clase 1 y 2, láminas, ficha 1 y 2, decir en parejas, reto
(prueba), hoja de caritas y nota para la casa. Los referentes (DBA, estándares, desempeños y formación integral) salen del
pensum de la cartilla, con la misma función de referentes_a_materiales.py; los juegos, de public/cartillas/juegos.json. Sin audio grabado: las
palabras y consignas suenan con la voz del aparato ("tts:es-CO:<texto>").

Uso:  python3 herramientas/materiales_unidad.py matematicas-0
Falla (sin escribir nada) si falta una imagen, un juego o una unidad del pensum.
"""
import json
import pathlib
import runpy
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(RAIZ / "herramientas"))
from evaluaciones import repartir  # noqa: E402
from referentes_a_materiales import items_guia, referentes_de  # noqa: E402

VOZ = "es-CO"
DIBUJADOS = set.intersection(*(set(json.loads((RAIZ / r).read_text(encoding="utf8"))) for r in ("src/dibujosColor.json", "src/materiales/dibujosPropios.json")))

RANURAS = ["guia", "planeador-1", "planeador-2", "laminas", "ficha-1", "ficha-2", "decir", "prueba", "caritas", "casa"]
NOMBRES = {
    "guia": "Guía", "planeador-1": "Clase 1", "planeador-2": "Clase 2", "laminas": "Láminas", "ficha-1": "Ficha 1",
    "ficha-2": "Ficha 2", "decir": "Decir en parejas", "prueba": "El reto", "caritas": "Caritas", "casa": "Nota para la casa",
}
TIPOS = {
    "guia": {"nombre": "Guía del tema", "trae": ["Objetivo", "palabras clave con imagen", "frases modelo", "errores previsibles", "conexión con el entorno", "DBA", "juegos de la app"], "paraQue": "Que el docente domine el tema antes de clase (Ausubel)"},
    "planeador": {"nombre": "Planeador de clase", "trae": ["Momentos de la clase con minutos, material, qué observar y variante sin proyector", "notas"], "paraQue": "Planear en 5 minutos; de lo concreto a la imagen y al símbolo (Bruner)"},
    "laminas": {"nombre": "Láminas", "trae": ["Una lámina por palabra clave: imagen grande, palabra y voz"], "paraQue": "Mirar antes de hacer"},
    "fichas": {"nombre": "Fichas de trabajo", "trae": ["Consigna con ícono y voz", "dibujo grande para trabajar", "guion del docente", "clave"], "paraQue": "Trabajar en parejas con apoyo del compañero (Vygotsky)"},
    "decir": {"nombre": "Actividad de decir en parejas", "trae": ["Consigna", "frases modelo", "turnos", "qué hace el docente"], "paraQue": "Explicar con palabras propias, sin exponer a nadie"},
    "prueba": {"nombre": "Prueba del tema", "trae": ["Ítems con imagen", "hoja del niño sin nota", "clave", "variante sin proyector"], "paraQue": "Evidencia para la nota institucional, igual para todos"},
    "caritas": {"nombre": "Hoja de caritas", "trae": ["Tres caritas por pregunta"], "paraQue": "Autoevaluación (Ryan y Deci)"},
    "casa": {"nombre": "Nota para la casa", "trae": ["Qué se vio", "palabras con imagen", "invitación opcional"], "paraQue": "Conectar clase y casa sin exigir celular"},
    "cancion": {"nombre": "Canción del tema", "trae": ["Letra"], "paraQue": "Cantar en grupo"},
}
CARITAS = [("iconos/1f600.svg", "Muy bien"), ("iconos/1f610.svg", "Más o menos"), ("iconos/1f641.svg", "Todavía me cuesta")]
MARCAS = ["Sol", "Luna", "Árbol", "Estrella", "Nube", "Flor"]


def tts(texto):
    return f"tts:{VOZ}:{texto.replace('**', '')}"


VOZ_PALABRAS = VOZ  # inglés: la cartilla pone VOZ_PALABRAS = "en-US" y las palabras suenan en inglés


def palabra(p):
    """(palabra, imagen[, alt[, en español[, cómo suena]]]) → bloque de palabra que suena con la voz del aparato.

    Las consignas siguen en español (es-CO); solo la palabra usa VOZ_PALABRAS."""
    b = {"tipo": "palabra", "palabra": p[0], "es": p[3] if len(p) > 3 else "", "suena": p[4] if len(p) > 4 else "",
         "audio": f"tts:{VOZ_PALABRAS}:{p[0]}", "imagen": p[1]}
    if len(p) > 2 and p[2]:
        b["alt"] = p[2]
    return b


# Bloques que son solo del docente: nunca se proyectan ni van en la hoja del niño.
SOLO_DOCENTE = {"guion", "clave", "casillas", "momento"}


def doc(cart, tema, ranura, tipo, titulo, subtitulo, formatos, bloques, **extra):
    for b in bloques:
        if b.get("tipo") in SOLO_DOCENTE:
            b["solo"] = "docente"
    d = {"id": f"{tema['id']}-{ranura}", "tipo": tipo, "cartilla": cart, "tema": tema["id"], "version": 1, "titulo": titulo, "subtitulo": subtitulo,
         "origen": "paquete", "privacidad": "publico", "formatos": formatos, "bloques": bloques}
    d.update(extra)
    return d


def construir(cart):
    paq = RAIZ / "public/cartillas" / cart
    datos = runpy.run_path(str(RAIZ / f"docs/pedagogia/materiales/{cart}.py"))
    global VOZ_PALABRAS
    VOZ_PALABRAS = datos.get("VOZ_PALABRAS", VOZ)
    pensum = json.loads((paq / "pensum.json").read_text())
    juegos = {j["id"]: j for c in json.loads((RAIZ / "public/cartillas/juegos.json").read_text())["cartillas"] if c["id"] == cart for j in c["juegos"]}
    errores = []
    imagenes = set()

    def img(ruta):
        imagenes.add(ruta)
        return ruta

    temas_doc, entradas = [], []
    for t in datos["TEMAS"]:
        un = next((u for u in pensum["unidades"] if u["id"] == t["unidad"]), None)
        if not un:
            errores.append(f"{t['id']}: no existe la unidad {t['unidad']} en el pensum")
            continue
        for m in t["misiones"]:
            if m not in juegos:
                errores.append(f"{t['id']}: no existe el juego {m}")
        refs = referentes_de(pensum, un)
        nombre = t["nombre"]
        territorio = t.get("territorio", datos["TERRITORIO"])
        palabras = [palabra((p[0], img(p[1]), *p[2:])) for p in t["palabras"]]
        clase = lambda n: [  # noqa: E731
            {"tipo": "parrafo", "texto": datos["HORA_TIPO"]},
            *[{"tipo": "momento", "minutos": m[0], "momento": m[1], "ritmo": m[2], "material": m[3], "observar": m[4], "sinProyector": m[5],
               **({"enlaces": [{"id": f"{t['id']}-{r}", "texto": NOMBRES[r]} for r in m[6]]} if len(m) > 6 else {})} for m in t["clases"][n]["momentos"]],
            {"tipo": "nota", "id": "notas", "texto": "", "etiqueta": "Notas del docente"},
        ]
        mats = []
        # Guía
        guia = [
            {"tipo": "parrafo", "texto": f"Territorio: {territorio} · Guía: {datos['GUIA']} · Grado: {pensum['gradoNombre']} · Estado: borrador para compartir con docentes, sujeto a su revisión."},
            {"tipo": "parrafo", "texto": "Cómo se usa: 2 clases, con proyector o sin él; además, todo se puede imprimir, y lo que se juega en casa es opcional y no cuenta para la nota."},
            {"tipo": "parrafo", "texto": "Esta secuencia es una propuesta, así que ajústela según cómo responda su grupo."},
            {"tipo": "parrafo", "texto": f"**Unidad del pensum:** {un['numero']}. {un['titulo']}."},
            {"tipo": "parrafo", "texto": f"**Objetivo (una línea):** {t['objetivo']}"},
            {"tipo": "titulo", "texto": "Palabras clave", "nivel": 2},
            *palabras,
            {"tipo": "titulo", "texto": "Frases modelo", "nivel": 2},
            {"tipo": "lista", "items": t["frases"]},
            {"tipo": "titulo", "texto": "Errores previsibles y cómo responder sin corregir en público", "nivel": 2},
            {"tipo": "tabla", "columnas": ["Qué se verá", "Por qué pasa", "Qué hace el docente"], "filas": [list(e) for e in t["errores"]]},
            {"tipo": "parrafo", "texto": "Regla general: se corrige **haciendo bien** frente a todos, en coro o con un objeto, nunca nombrando al niño."},
            {"tipo": "titulo", "texto": "Conexión con el entorno (Los Patios)", "nivel": 2},
            {"tipo": "lista", "items": t["entorno"]},
            {"tipo": "titulo", "texto": "Viene de y prepara para", "nivel": 2},
            {"tipo": "lista", "items": [f"**Viene de:** {t['viene']}", f"**Prepara para:** {t['prepara']}"]},
            {"tipo": "titulo", "texto": "Referentes del MEN", "nivel": 2},
            {"tipo": "lista", "items": items_guia(refs)},
            *([{"tipo": "titulo", "texto": "Juegos de la app (en clase o en casa, opcional)", "nivel": 2},
               {"tipo": "tabla", "columnas": ["Juego", "Qué hace el niño"], "filas": [[juegos[m]["titulo"], t["misiones"][m]] for m in t["misiones"] if m in juegos]}] if t["misiones"] else []),
            *([{"tipo": "titulo", "texto": "Juegos de aula (sin pantalla)", "nivel": 2}, {"tipo": "lista", "items": t["juegosAula"]}] if t.get("juegosAula") else []),
            {"tipo": "parrafo", "texto": f"**Material concreto:** {un.get('analogo') or t.get('analogo', '')}"},
        ]
        mats.append(doc(cart, t, "guia", "guia", f"Guía del tema · {nombre}", "Guía del tema · para el docente", {"proyectar": "no", "imprimir": "carta", "copias": 1}, guia))
        for n in (1, 2):
            mats.append(doc(cart, t, f"planeador-{n}", "planeador", t["clases"][n]["titulo"], f"Planeador de clase · {nombre}", {"proyectar": "no", "imprimir": "carta", "copias": 1}, clase(n), editable=["notas"], referentes=refs))
        mats.append(doc(cart, t, "laminas", "laminas", f"Láminas · {nombre}", "Una lámina por palabra · se proyecta y se imprime", {"proyectar": "todo", "imprimir": "media-carta", "copias": 1},
                        [{"tipo": "parrafo", "texto": t["laminas"]}, *palabras], impresiones=[{"nombre": "Láminas (una por media hoja)", "incluye": ["palabra"]}]))
        for n, f in enumerate(t["fichas"], 1):
            bl = [{"tipo": "consigna", "iconos": [img(i) for i in f["iconos"]], "texto": f["consigna"], "audio": tts(f["consigna"])}]
            if f.get("lienzo"):
                hoja = f"fichas/{t['id']}-{n}.svg"
                if not (paq / hoja).exists():
                    errores.append(f"{t['id']}: falta {hoja} (herramientas/fichas_artistica.py)")
                bl.append({"tipo": "lienzo", "imagen": hoja, "alt": f["lienzo"]})
            for g in f.get("imagenes", []):
                bl.append({"tipo": "imagenes", **({"titulo": g["titulo"]} if g.get("titulo") else {}), "columnas": g["columnas"],
                           "items": [{"imagen": img(i[0]), "palabra": i[1]} for i in g["items"]], "etiquetas": g.get("etiquetas", not cart.endswith("-0")), **({"recortable": True} if g.get("recortable") else {})})
            bl += [{"tipo": "guion", "texto": f["guion"]}, {"tipo": "clave", "texto": f["clave"]}]
            mats.append(doc(cart, t, f"ficha-{n}", "ficha", f"Ficha {n}: {f['titulo']}", "Ficha de trabajo · en parejas", {"proyectar": "solo-consignas", "imprimir": "media-carta", "copias": 2}, bl,
                            impresiones=[{"nombre": "Hoja de la pareja (dos por hoja)", "oculta": ["guion", "clave", "docente"], "copias": 2}, {"nombre": "Con guion y clave del docente", "copias": 1, "formato": "carta"}]))
        d = t["decir"]
        mats.append(doc(cart, t, "decir", "decir", f"Decir en parejas: {d['titulo']}", f"Actividad de decir en parejas · {nombre}", {"proyectar": "solo-consignas", "imprimir": "carta", "copias": 1}, [
            {"tipo": "consigna", "iconos": [img(i) for i in d["iconos"]], "texto": d["consigna"], "audio": tts(d["consigna"])},
            {"tipo": "titulo", "texto": "Frases modelo", "nivel": 2}, {"tipo": "lista", "items": d["frases"]},
            {"tipo": "titulo", "texto": "Cómo se turnan", "nivel": 2}, {"tipo": "parrafo", "texto": d["turnos"]},
            {"tipo": "titulo", "texto": "Qué hace el docente al pasar", "nivel": 2, "solo": "docente"}, {"tipo": "parrafo", "texto": d["docente"], "solo": "docente"},
        ], impresiones=[{"nombre": "Hoja (con lo que dice el docente)", "copias": 1}]))
        p = t["prueba"]
        items = []
        for k, it in enumerate(p["items"]):
            # (pregunta, opciones, respuesta[, ver]): una opción es (imagen, nombre) o solo el texto que se lee. Desde
            # 2.° la pregunta va escrita y `ver` dice qué lleva cada opción: "texto", "dibujo" o "ambos".
            items.append({"tipo": "item-prueba", "numero": k + 1, "fila": MARCAS[k], "objetivo": it[0], "audio": tts(it[0]),
                          "opciones": [{"palabra": o} if isinstance(o, str) else {"palabra": o[1], "imagen": img(o[0])} for o in it[1]],
                          "respuesta": it[2], **({"ver": it[3]} if len(it) > 3 else {})})
        repartir(items, f"{cart}/{t['id']}")
        clave = ", ".join(str(i["respuesta"]) for i in items)
        mats.append(doc(cart, t, "prueba", "prueba", f"El reto de {datos['GUIA']}", f"Prueba del tema · {nombre}", {"proyectar": "todo", "imprimir": "carta", "copias": 1}, [
            {"tipo": "parrafo", "texto": "La hoja del niño **no tiene casilla de nota ni de puntaje**, porque la nota la decide el docente en la escala del colegio, y la prueba no completa misiones ni abre páginas."},
            {"tipo": "titulo", "texto": f"{'Lee' if any(i.get('ver') for i in items) else 'Mira'} y encierra: {len(items)} preguntas", "nivel": 2},
            {"tipo": "parrafo", "texto": p["intro"]},
            *items,
            {"tipo": "titulo", "texto": "Hacer: observación", "nivel": 2},
            {"tipo": "parrafo", "texto": p["hacer"]},
            {"tipo": "casillas", "columnas": ["Lo hizo", "Todavía no"], "filas": p["observar"], "solo": "docente"},
            {"tipo": "titulo", "texto": "Clave del docente", "nivel": 2, "solo": "docente"},
            {"tipo": "clave", "texto": f"{clave}. Si lo desea, registre por niño los aciertos de {len(items)} y anote lo que más costó, para repasarlo."},
            {"tipo": "titulo", "texto": "Variantes", "nivel": 2, "solo": "docente"},
            {"tipo": "lista", "items": [f"**Sin proyector:** {p['sinProyector']}", "**Quien faltó** la presenta la clase siguiente con la misma hoja, mientras el grupo hace la ficha."], "solo": "docente"},
        ], impresiones=[{"nombre": "Hoja del niño (sin nota ni puntaje)", "incluye": ["item-prueba"], "oculta": ["objetivo"], "copias": 1}, {"nombre": "Clave del docente", "copias": 1}]))
        car = [{"tipo": "consigna", "iconos": [img(c[0]) for c in CARITAS], "texto": "Pinta la carita que muestra cómo te fue", "audio": tts("Pinta la carita que muestra cómo te fue")}]
        for q in t["caritas"]:
            car.append({"tipo": "imagenes", "titulo": q[0], "columnas": 4, "items": [{"imagen": img(q[1]), "palabra": q[0]}] + [{"imagen": c[0], "palabra": c[1]} for c in CARITAS], "etiquetas": False})
        car.append({"tipo": "guion", "texto": "Lea cada pregunta en voz alta y muestre el dibujo, para que cada niño pinte una carita; no hay respuesta buena ni mala, y nadie ve la hoja de otro, de modo que al terminar se da la calcomanía de pensar en lo que aprendí (autoevaluarse)."})
        mats.append(doc(cart, t, "caritas", "caritas", f"Hoja de caritas · {nombre}", "Autoevaluación · cada niño la suya", {"proyectar": "solo-consignas", "imprimir": "media-carta", "copias": 2}, car,
                        impresiones=[{"nombre": "Hoja del niño (dos por hoja)", "oculta": ["guion", "docente"], "copias": 2}]))
        c = t["casa"]
        mats.append(doc(cart, t, "casa", "casa", f"Nota para la casa · {nombre}", f"Para las familias de {pensum['gradoNombre'].lower()}", {"proyectar": "no", "imprimir": "media-carta", "copias": 2}, [
            {"tipo": "titulo", "texto": f"Para las familias. Esta semana en {pensum['materia'].lower()}.", "nivel": 2},
            {"tipo": "parrafo", "texto": c["vimos"]},
            *[palabra((w[0], img(w[1]), None, *w[2:])) for w in c["palabras"]],
            {"tipo": "parrafo", "texto": f"**Invitación opcional:** {c['invitacion']} Si tienen celular, el niño puede jugar El Cuaderno de Goma, **si quieren**; no cuenta para la nota."},
        ]))
        temas_doc.append((t["id"], {"id": t["id"], "nombre": nombre, "titulo": t["titulo"], "territorio": territorio,
                                    "palabras": [{"en": p["palabra"], "es": "", "suena": "", "imagen": p["imagen"], "audio": p["audio"], "grupo": "A"} for p in palabras],
                                    "juegos": [juegos[m]["titulo"] for m in t["misiones"] if m in juegos], "materiales": mats}))
        entradas.append({"id": t["id"], "unidad": t["unidad"], "nombre": nombre, "titulo": t["titulo"], "territorio": territorio, "estado": "listo", "archivo": f"materiales/{t['id']}.json",
                         "palabras": len(palabras), "juegos": [juegos[m]["titulo"] for m in t["misiones"] if m in juegos],
                         "misiones": [{"id": m, "titulo": juegos[m]["titulo"]} for m in t["misiones"] if m in juegos], "ranuras": RANURAS,
                         "materiales": [{"id": m["id"], "tipo": m["tipo"], "titulo": m["titulo"], "subtitulo": m["subtitulo"], "estado": "listo", "proyectar": m["formatos"]["proyectar"]} for m in mats]})

    for i in sorted(imagenes):
        # Un dibujo de Gemini basta con su nombre en las dos listas: a color en pantalla y en línea en papel.
        if not (paq / i).exists() and pathlib.PurePath(i).stem not in DIBUJADOS:
            errores.append(f"falta la imagen {i}")
    if errores:
        sys.exit("No se escribió nada:\n  " + "\n  ".join(errores))
    salida = paq / "materiales"
    salida.mkdir(exist_ok=True)
    indice = {"cartilla": cart, "guia": datos["IMAGEN_GUIA"], "tipos": TIPOS, "temas": entradas}
    if datos.get("MEZCLAR") and (salida / "indice.json").exists():
        # Cartilla con temas hechos a mano (inglés 3): se conservan; un tema generado con el mismo id
        # reemplaza al pendiente y se queda con sus materiales propios (la canción).
        previo = json.loads((salida / "indice.json").read_text())
        nuevos = {e["id"]: e for e in entradas}
        temas = []
        for e in previo["temas"]:
            n = nuevos.pop(e["id"], None)
            if n is None:
                temas.append(e)
                continue
            propios = [m for m in e.get("materiales", []) if m.get("archivo")]
            n["materiales"] += propios
            if any(m["tipo"] == "cancion" for m in propios):
                n["ranuras"] = n["ranuras"][:4] + ["cancion"] + n["ranuras"][4:]
            temas.append(n)
        temas += nuevos.values()
        indice = {**previo, "tipos": {**TIPOS, **previo["tipos"]}, "temas": temas}
    (salida / "indice.json").write_text(json.dumps(indice, ensure_ascii=False, separators=(",", ":")))
    for tid, d in temas_doc:
        (salida / f"{tid}.json").write_text(json.dumps(d, ensure_ascii=False, separators=(",", ":")))
    print(f"{cart}: {len(entradas)} temas, {sum(len(d['materiales']) for _, d in temas_doc)} materiales")


if __name__ == "__main__":
    forzar = "--forzar" in sys.argv
    for c in [x for x in sys.argv[1:] if x != "--forzar"] or ["matematicas-0"]:
        # Matemáticas, español e inglés se pulieron directamente en public/: regenerarlas borraría esa redacción.
        if not c.startswith("artistica-") and not forzar and (RAIZ / f"public/cartillas/{c}/materiales/indice.json").exists():
            sys.exit(f"{c}: sus textos se corrigieron en public/cartillas/{c}/materiales y regenerar los borraría. "
                     "Edite esos .json, o use --forzar si de verdad quiere volver a la fuente.")
        construir(c)
