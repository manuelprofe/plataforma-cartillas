#!/usr/bin/env python3
"""Revisa los repasos de docs/pedagogia/repasos/<cartilla>/<tema>.json y los vuelve datos del paquete:
public/cartillas/<cartilla>/repasos/<tema>.json y el catálogo public/cartillas/repasos.json.

Un ejercicio mal armado no pasa: se quita y se nombra. Un tema con menos de 6 ejercicios sanos, o con una palabra
clave sin explicar, no entra. Uso: python herramientas/repasos_a_json.py [--callado]
"""
import json, pathlib, re, shutil, sys, unicodedata

RAIZ = pathlib.Path(__file__).resolve().parent.parent
PUB, FUENTE, TW = RAIZ / "public/cartillas", RAIZ / "docs/pedagogia/repasos", RAIZ / "herramientas/twemoji"
# Dibujos de Gemini que están a color y en línea: se muestran por su nombre, sin SVG en la cartilla.
DIBUJADOS = set.intersection(*(set(json.loads((RAIZ / r).read_text(encoding="utf8"))) for r in ("src/dibujosColor.json", "src/materiales/dibujosPropios.json")))
ARCHIVOS = {p.stem.replace("_", "-"): p.name for p in TW.glob("*.svg")}
sys.stdout.reconfigure(encoding="utf-8")


def llano(t):
    t = unicodedata.normalize("NFD", t.lower().replace("ñ", "\0"))
    return re.sub(r"[^\w\0/,.+-]+", " ", "".join(c for c in t if unicodedata.category(c) != "Mn")).strip(" .,")


def nombre_emoji(e):
    cps = [f"{ord(c):x}" for c in e]
    for v in (cps, [c for c in cps if c != "fe0f"]):
        n = "-".join(x.rjust(4, "0") for x in v)
        if n in ARCHIVOS: return ARCHIVOS[n]
    return None


def silabas(p):
    """Separación en sílabas del español (suficiente para revisar las piezas de armar)."""
    p = p.lower(); fuertes, v = "aeoáéíóú", "aeiouáéíóúü"
    marcas = re.sub("qu([eiéí])", lambda m: "q\1" + m[1], re.sub("gu([eiéí])", lambda m: "g\1" + m[1], p))
    nuc, i = [], 0
    while i < len(marcas):
        if marcas[i] in v or (marcas[i] == "y" and (i + 1 == len(marcas) or marcas[i + 1] not in v)):
            j = i + 1
            while j < len(marcas) and (marcas[j] in v or (marcas[j] == "y" and j + 1 == len(marcas))) and not (marcas[j - 1] in fuertes and marcas[j] in fuertes): j += 1
            nuc.append((i, j)); i = j
        else: i += 1
    cortes = []
    for (_, a), (b, _) in zip(nuc, nuc[1:]):
        c = marcas[a:b]
        unidas = ("ch", "ll", "rr", "bl", "br", "cl", "cr", "dr", "fl", "fr", "gl", "gr", "pl", "pr", "tr")
        if len(c) == 0: cortes.append(b)
        elif len(c) == 1 or c in unidas or "\1" in c and len(c) == 2: cortes.append(a)
        elif c[-2:] in unidas or "\1" in c[-2:]: cortes.append(b - 2)
        else: cortes.append(b - 1)
    pts = [0] + cortes + [len(marcas)]
    return [marcas[x:y].replace("\1", "u") for x, y in zip(pts, pts[1:])]


class Malo(Exception): pass


def exige(ok, motivo):
    if not ok: raise Malo(motivo)


def dice_la_respuesta(ayuda, opciones, correcta, visto):
    """Si la ayuda trae la respuesta, entera o partida en sílabas («pa-to»). No cuenta si ya estaba en la pregunta."""
    textos = [o.get("texto") or o["voz"] for o in opciones]
    # Cuando las opciones solo cambian en la tilde, lo que no se puede escribir es la forma bien tildada.
    igual = (lambda t: re.sub(r"[^\w]+", " ", t.lower()).strip()) if len({llano(t) for t in textos}) < len(textos) else llano
    buena = igual(textos[correcta])
    hay = lambda t: re.search(rf"(^|\s){re.escape(buena)}($|\s)", igual(t))
    return bool(buena) and not hay(visto) and bool(hay(ayuda) or hay(re.sub(r"(?<=\w)-(?=\w)", "", ayuda)))


def compilar(cart, tema):
    d = json.loads((FUENTE / cart / f"{tema}.json").read_text(encoding="utf-8"))
    mat = json.loads((PUB / cart / f"materiales/{tema}.json").read_text(encoding="utf-8"))
    ix = json.loads((PUB / cart / "materiales/indice.json").read_text(encoding="utf-8"))
    entrada = next(t for t in ix["temas"] if t["id"] == tema)
    ingles, grado = cart.startswith("ingles"), int(cart[-1])
    propios = {llano(p["en"]): p["imagen"] for p in mat["palabras"] if p.get("imagen")}
    quitados, usados = [], set()

    def dibujos(lista):
        res = []
        for e in lista or []:
            if e.startswith("@") and llano(e[1:]) in propios: res.append(propios[llano(e[1:])]); continue
            if e.startswith("iconos/"): n = e[7:]
            else: n = nombre_emoji(e)
            exige(n and (n[:-4] in DIBUJADOS or (TW / n).exists() or (PUB / cart / "iconos" / n).exists()), f"dibujo {e} no está")
            usados.add(n); res.append(f"iconos/{n}")
        return res

    def ejercicio(e):
        s = {k: e[k] for k in ("id", "tipo", "habilidad", "pregunta")}
        s["id"] = s["id"].lower().replace("_", "-")
        exige(re.fullmatch(r"[a-z0-9-]+", s["id"]), "id")
        exige(len(e["pregunta"].split()) <= 10 and len(e["pista"].split()) <= 11, "pregunta o pista larga")
        if e.get("dibujos"): s["dibujos"] = dibujos(e["dibujos"][:6])
        if e["tipo"] in ("escoger", "completar"):
            if e.get("frase"): s["frase"] = e["frase"]; exige(len(e["frase"]) <= 64, "frase larga")
            ops = []
            for o in e["opciones"]:
                n = {}
                if o.get("texto"): n["texto"] = o["texto"]
                if o.get("dibujos") or o.get("dibujo"): n["dibujos"] = dibujos(o.get("dibujos") or [o["dibujo"]])
                if o.get("voz") and not o.get("texto"): n["voz"] = o["voz"]
                exige(n.get("texto") or (n.get("dibujos") and n.get("voz")), "opción vacía")
                exige(len(n.get("texto", "")) <= 34, "opción larga"); exige(len(n.get("dibujos", [])) <= 10, "muchos dibujos")
                ops.append(n)
            exige(2 <= len(ops) <= 4 and 0 <= e["correcta"] < len(ops), "opciones")
            exige(len({json.dumps([o.get("texto"), o.get("dibujos") if not o.get("texto") else 0]) for o in ops}) == len(ops), "opciones repetidas")
            exige(grado > 0 or all(o.get("dibujos") for o in ops), "Transición sin dibujo")
            # Primera ayuda al fallar y otra más concreta si vuelve a fallar. En ordenar y unir la segunda la arma el juego.
            exige(e.get("pista2"), "falta la segunda ayuda")
            exige(llano(e["pista2"]) not in (llano(e["pista"]), llano(e["pregunta"])), "la segunda ayuda repite")
            exige(len(e["pista2"].split()) <= 17, "segunda ayuda larga")
            for k in ("pista", "pista2"):
                exige(not dice_la_respuesta(e[k], ops, e["correcta"], f"{e['pregunta']} {e.get('frase', '')}"), f"{k} dice la respuesta")
            if e["tipo"] == "completar":
                exige(e["frase"].count("___") == 1, "hueco"); exige(all(o.get("texto") for o in ops), "completar sin texto")
            # Con dibujo en todas las opciones, la palabra que nombra la pregunta no va escrita: se contestaría copiando.
            buena = llano(ops[e["correcta"]].get("texto", ""))
            nombradas = [llano(x) for x in re.findall("«([^»]+)»", f"{e['pregunta']} {e.get('frase', '')}")]
            exige(not (buena and buena in nombradas and all(o.get("dibujos") for o in ops)), "la respuesta está escrita en la pregunta")
            s.update(opciones=ops, correcta=e["correcta"])
        elif e["tipo"] == "ordenar":
            s["piezas"] = [str(p) for p in e["piezas"]]
            exige(2 <= len(s["piezas"]) <= 6 and all(p.strip() and len(p) <= 15 for p in s["piezas"]), "piezas")
            exige(len(set(s["piezas"])) > 1 and sum(map(len, s["piezas"])) <= 44, "piezas largas")
            if e.get("junto"):
                s["junto"] = True
                p = "".join(s["piezas"])
                exige(ingles or len(s["piezas"]) == len(silabas(p)) and [x.lower() for x in s["piezas"]] == silabas(p), f"sílabas {'-'.join(s['piezas'])} / {'-'.join(silabas(p))}")
                exige(e.get("dibujos"), "armar sin dibujo")
        elif e["tipo"] == "unir":
            ps = []
            for p in e["parejas"]:
                n = {"a": p["a"], "b": p["b"]}
                for k in ("dibujo", "dibujoB"):
                    if p.get(k): n[k] = dibujos([p[k]])[0]
                exige(len(n["a"]) <= 24 and len(n["b"]) <= 24, "pareja larga")
                exige(grado > 0 or ("dibujo" in n and "dibujoB" in n), "Transición sin dibujo")
                ps.append(n)
            exige(2 <= len(ps) <= 4 and len({llano(p["a"]) for p in ps}) == len(ps) and len({llano(p["b"]) for p in ps}) == len(ps), "parejas repetidas")
            s["parejas"] = ps
        else: raise Malo("tipo")
        s["pista"], s["explica"] = e["pista"], e.get("explica", "¡Muy bien!")
        if e["tipo"] in ("escoger", "completar"): s["pista2"] = e["pista2"]
        for k in ("pregunta", "pista", "pista2", "explica"):
            if k not in s: continue
            m = re.search(r"\w", s[k]); exige(m and (m[0].isupper() or m[0].isdigit()), f"minúscula en {k}")
            # En inglés, lo que va entre «» se dice con voz en inglés, menos el significado de «Arma…», «Ordena…» y «Completa: …».
            if ingles and not re.match(r"Arma|Ordena|Completa:", s[k]):
                exige(not re.search(r"«[^»]*[áéíóúñ¿¡]", s[k]), f"español entre «» en {k}")
        return s

    ejercicios, vistos = [], set()
    for e in d["ejercicios"]:
        try:
            s = ejercicio(e)
            if s["id"] in vistos: s["id"] += f"-{len(vistos)}"
            vistos.add(s["id"]); ejercicios.append(s)
        except (Malo, KeyError, TypeError, AttributeError) as m: quitados.append(f"{cart}/{tema} {e.get('id')}: {m!r}")
    palabras, faltan = {}, []
    dichas = {llano(p["palabra"]): p for p in d["palabras"]}
    for p in mat["palabras"]:
        x = dichas.get(llano(p["en"]))
        try:
            exige(x, "falta"); exige(len(x["que"].split()) <= 17 and len(x["ejemplo"].split()) <= 13, "larga")
            exige(x["ejemplo"].count("[") == x["ejemplo"].count("]") <= 2, "corchetes")
            palabras[p["en"]] = {"que": x["que"], "ejemplo": x["ejemplo"], **({"ejemploEs": x["ejemploEs"]} if x.get("ejemploEs") else {}), "dibujos": dibujos(x["dibujos"][:4])}
        except (Malo, KeyError) as m: faltan.append(f"{cart}/{tema} palabra {p['en']}: {m}")
    sano = len(ejercicios) >= 6 and not faltan
    if sano:
        (PUB / cart / "repasos").mkdir(exist_ok=True)
        for n in usados:
            if n[:-4] not in DIBUJADOS and not (PUB / cart / "iconos" / n).exists(): shutil.copy(TW / n, PUB / cart / "iconos" / n)
        salida = {"tema": tema, "nombre": entrada["nombre"], "estado": "borrador, sujeto a revisión docente", **({"idioma": "en-US"} if ingles else {}), "palabras": palabras, "ejercicios": ejercicios}
        (PUB / cart / f"repasos/{tema}.json").write_text(json.dumps(salida, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    return sano, quitados, faltan, len(ejercicios)


if __name__ == "__main__":
    catalogo, malos, total, nq = {}, [], 0, []
    for cart in sorted(p.name for p in FUENTE.iterdir() if p.is_dir()):
        orden = [t["id"] for t in json.loads((PUB / cart / "materiales/indice.json").read_text(encoding="utf-8"))["temas"]]
        for tema in orden:
            if not (FUENTE / cart / f"{tema}.json").exists(): continue
            sano, q, f, n = compilar(cart, tema)
            nq += q; total += n if sano else 0
            if sano: catalogo.setdefault(cart, []).append(tema)
            else: malos.append(f"{cart}/{tema} ({n} ejercicios) " + "; ".join(f))
    (PUB / "repasos.json").write_text(json.dumps(catalogo, indent=1) + "\n", encoding="utf-8")
    if "--callado" not in sys.argv: print("\n".join(nq))
    print(f"{sum(map(len, catalogo.values()))} temas, {total} ejercicios; {len(nq)} quitados; no entran {len(malos)}:", *malos, sep="\n  ")
