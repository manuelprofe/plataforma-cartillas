"""Recorta las hojas de 12 dibujos de Gemini (4x3) a public/fichas/dibujos/materiales/<id>.webp (640x640, fondo blanco).
Uso: python herramientas/fichas/recortar_hojas.py <carpeta con falta-01.jpg ... falta-10.jpg>"""
import sys, pathlib
from PIL import Image, ImageChops
HOJAS = {
 '01': 'ayudarse notas-musicales bombillo globo-de-dialogo mapa bailar calendario cuadro mascaras-de-teatro gota-de-agua televisor megafono',
 '02': 'hablar sarten-con-huevo radio grafico-de-barras tiro-al-blanco microfono ladrillos bandera-de-cuadros abrazo grupo-de-ninos libros chinche',
 '03': 'dado edificio-antiguo pensar escoba billetes pulgar-arriba reciclaje levantar-la-mano huellas jabon dar-las-gracias raton',
 '04': 'plato-con-cubiertos pergamino bolsa-con-monedas etiqueta carta-con-corazon dormir camara medalla abaco aplaudir silencio celular',
 '05': 'escuadra taza control-de-videojuego barrio moneda plato-de-arroz llave carrito-de-compras hilo-y-aguja letrero caminar sobre',
 '06': 'cepillo-de-dientes senal-de-pare nadar piano ciudad termometro amanecer superheroe pajaro lena ducha maleta',
 '07': 'canasta fabrica espiga-de-arroz copo-de-nieve paloma claqueta foca aguila ventana viento unicornio escudo',
 '08': 'guitarra puerta grillo zancudo colombina isla fogata familia salero audifonos rodadero semaforo',
 '09': 'guacharaca maraca dragon candado esfero dulce brocoli oruga trebol nido arana corona',
 '10': 'lagartija montar-en-bicicleta papas-fritas pluma esponja banera escalera trofeo lana vela espejo colmena',
}
destino = pathlib.Path('public/fichas/dibujos/materiales'); destino.mkdir(parents=True, exist_ok=True)
for h, ids in HOJAS.items():
    hoja = Image.open(pathlib.Path(sys.argv[1]) / f'falta-{h}.jpg').convert('L').point(lambda v: 255 if v > 225 else v)
    w, a = hoja.size
    for k, i in enumerate(ids.split()):
        c = hoja.crop((k % 4 * w // 4, k // 4 * a // 3, (k % 4 + 1) * w // 4, (k // 4 + 1) * a // 3))
        caja = c.point(lambda v: 255 if v < 170 else 0).getbbox()
        if caja[0] < 3 or caja[1] < 3 or caja[2] > c.width - 3 or caja[3] > c.height - 3: print('toca el borde de su casilla:', h, i, caja)
        c = c.crop(caja); e = 600 / max(c.size)
        c = c.resize((round(c.width * e), round(c.height * e)), Image.LANCZOS)
        f = Image.new('L', (640, 640), 255); f.paste(c, ((640 - c.width) // 2, (640 - c.height) // 2))
        f.convert('RGB').save(destino / f'{i}.webp', quality=85, method=6)
