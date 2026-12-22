#!/usr/bin/env python3
"""Otra pasada de Antigravity resuelve los repasos SIN ver las respuestas y dice qué está mal o es dudoso.

Lee los datos ya revisados (public/cartillas/<cartilla>/repasos) y escribe docs/pedagogia/repasos/<cartilla>/_revision.json
con lo que no coincide. Uso: python herramientas/repasos_resolver.py <carpeta de fabrica> [--hilos 3] cartilla ...
"""
import argparse, json, pathlib, queue, random, sys, threading

RAIZ = pathlib.Path(__file__).resolve().parent.parent
PUB, SAL = RAIZ / "public/cartillas", RAIZ / "docs/pedagogia/repasos"
sys.stdout.reconfigure(encoding="utf-8")
PIDE = """Eres un maestro de primaria muy cuidadoso en Colombia. Resuelve estos ejercicios escolares y revisa las explicaciones.
Los dibujos vienen como emojis. Material: {cart}.
Devuelve SOLO un arreglo JSON (sin ```), con un objeto por cada elemento, en el mismo orden:
{{"n":número,"r":respuesta,"mal":"motivo corto o vacío"}}
- Si trae "opciones": "r" es el número de la opción correcta (empieza en 0). Si hay dos que podrían ser correctas, o ninguna, dilo en "mal".
- Si trae "piezas": "r" es el texto armado en el orden correcto, separado con espacios (con "junto", sin espacios). Si caben dos órdenes, dilo en "mal".
- Si trae "izquierda" y "derecha": "r" es la lista de índices de la derecha que va con cada elemento de la izquierda. Si es ambiguo, dilo en "mal".
- Si trae "que" (explicación de una palabra para la lámina): "r" es "ok" y "mal" solo si la explicación o el ejemplo tienen un error de contenido, de ortografía o no corresponden a la palabra, o si los dibujos contradicen el ejemplo.
- En "mal" anota también faltas de ortografía, datos falsos o cuentas malas. No anotes gustos de estilo.

ELEMENTOS:
{items}
"""


def emo(ruta):
    n = ruta.split("/")[-1].rsplit(".", 1)[0]
    try: return "".join(chr(int(x, 16)) for x in n.replace("_", "-").split("-"))
    except ValueError: return f"({n})"


def elementos(cart, tema):
    d = json.loads((PUB / cart / f"repasos/{tema}.json").read_text(encoding="utf-8"))
    rnd = random.Random(cart + tema)
    for e in d["ejercicios"]:
        v = {"pregunta": e["pregunta"], "frase": e.get("frase"), "dibujos": "".join(map(emo, e.get("dibujos", [])))}
        if "opciones" in e:
            o = list(range(len(e["opciones"]))); rnd.shuffle(o)
            v["opciones"] = [" ".join(filter(None, [e["opciones"][k].get("texto") or e["opciones"][k].get("voz"), "".join(map(emo, e["opciones"][k].get("dibujos", [])))])) for k in o]
            ok = o.index(e["correcta"])
        elif "piezas" in e:
            p = e["piezas"][:]; rnd.shuffle(p); v["piezas"] = p
            if e.get("junto"): v["junto"] = True
            ok = ("" if e.get("junto") else " ").join(e["piezas"])
        else:
            o = list(range(len(e["parejas"]))); rnd.shuffle(o)
            v["izquierda"] = [p["a"] + (" " + emo(p["dibujo"]) if p.get("dibujo") else "") for p in e["parejas"]]
            v["derecha"] = [e["parejas"][k]["b"] + (" " + emo(e["parejas"][k]["dibujoB"]) if e["parejas"][k].get("dibujoB") else "") for k in o]
            ok = [o.index(k) for k in range(len(o))]
        v["explica"] = e["explica"]
        yield f"{tema}/{e['id']}", {k: x for k, x in v.items() if x}, ok
    for w, x in d["palabras"].items():
        yield f"{tema}/palabra {w}", {"palabra": w, "que": x["que"], "ejemplo": x["ejemplo"], "dibujos": "".join(map(emo, x["dibujos"]))}, "ok"


if __name__ == "__main__":
    a = argparse.ArgumentParser(); a.add_argument("fabrica"); a.add_argument("--hilos", type=int, default=3); a.add_argument("--por", type=int, default=4)
    a.add_argument("cartillas", nargs="+"); o = a.parse_args()
    sys.path.insert(0, o.fabrica); import ia_local
    cat = json.loads((PUB / "repasos.json").read_text(encoding="utf-8"))
    cola, halla, candado = queue.Queue(), {}, threading.Lock()
    for c in o.cartillas:
        t = cat[c]
        for i in range(0, len(t), o.por): cola.put((c, t[i:i + o.por]))

    def obrero():
        while True:
            try: cart, temas = cola.get_nowait()
            except queue.Empty: return
            if ia_local._en_pausa("antigravity"): print("PAUSA: cuota agotada, sin revisar", cart, temas, flush=True); continue
            lista = [x for t in temas for x in elementos(cart, t)]
            try:
                items = "\n".join(json.dumps({"n": n, **v}, ensure_ascii=False) for n, (_, v, _) in enumerate(lista))
                r = ia_local.pedir(PIDE.format(cart=cart, items=items), tarea=f"revisar repaso {cart}: {', '.join(temas)}", modelo="antigravity", reglas=False)
                res = {x["n"]: x for x in json.loads(r[r.index("["):r.rindex("]") + 1])}
                malos = []
                for n, (quien, v, ok) in enumerate(lista):
                    x = res.get(n, {"r": None, "mal": "sin respuesta"})
                    igual = x["r"] == ok or (isinstance(ok, str) and str(x["r"]).strip().lower() == ok.lower())
                    if not igual or x.get("mal"): malos.append({"donde": quien, "elemento": v, "esperada": ok, "dijo": x["r"], "mal": x.get("mal", "")})
                with candado:
                    halla.setdefault(cart, []).extend(malos)
                    (SAL / cart / "_revision.json").write_text(json.dumps(halla[cart], ensure_ascii=False, indent=1), encoding="utf-8")
                print("revisado", cart, temas, len(lista), "elementos,", len(malos), "por mirar", flush=True)
            except Exception as e: print("FALLA", cart, temas, str(e)[:200], flush=True)

    hs = [threading.Thread(target=obrero) for _ in range(o.hilos)]
    [h.start() for h in hs]; [h.join() for h in hs]
