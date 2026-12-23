"""Recorta las hojas de 12 dibujos de Gemini (4x3) a public/fichas/dibujos/materiales/<id>.webp (640x640, fondo blanco).
Uso: python herramientas/fichas/recortar_hojas.py <carpeta con falta-01.jpg ... falta-13.jpg>"""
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
 '11': 'apreton-de-manos pedir-disculpas decir-que-no nube-de-pensamiento internet lista-de-chequeo grafico-que-sube grafico-que-baja hombre-bailando confeti sombrero-de-copa agacharse',
 '12': 'con-curita con-tapabocas mareado reirse bostezar preocuparse no-se pulgar-abajo cadena vaso-con-pitillo hierba edificio-moderno',
 '13': 'escribir dos-dedos engranaje cronometro carpeta carpa-de-circo meditar estetoscopio noche carretera baloncesto pollito-naciendo',
 '14': 'mano-que-senala nina-y-nino voltereta partitura medica grifo-con-vaso escarapela mono-sin-ver via-de-tren munecas-rusas celebrar estornudar',
 '15': 'hacha crema-corporal podio ballena-azul fuegos-artificiales perro-caliente nudo urna-de-votacion periodico-enrollado candado-cerrado trompeta reloj-de-arena',
}
destino = pathlib.Path('public/fichas/dibujos/materiales'); destino.mkdir(parents=True, exist_ok=True)
for h, ids in HOJAS.items():
    if len(sys.argv) > 2 and h not in sys.argv[2:]: continue
    hoja = Image.open(pathlib.Path(sys.argv[1]) / f'falta-{h}.jpg').convert('L').point(lambda v: 255 if v > 225 else v)
    w, a = hoja.size
    filas = [0, .357, .672, 1] if h == '11' else [0, 1 / 3, 2 / 3, 1]  # en la 11 la primera fila baja más
    for k, i in enumerate(ids.split()):
        c = hoja.crop((k % 4 * w // 4, round(filas[k // 4] * a), (k % 4 + 1) * w // 4, round(filas[k // 4 + 1] * a)))
        caja = c.point(lambda v: 255 if v < 170 else 0).getbbox()
        if caja[0] < 3 or caja[1] < 3 or caja[2] > c.width - 3 or caja[3] > c.height - 3: print('toca el borde de su casilla:', h, i, caja)
        c = c.crop(caja); e = 600 / max(c.size)
        c = c.resize((round(c.width * e), round(c.height * e)), Image.LANCZOS)
        f = Image.new('L', (640, 640), 255); f.paste(c, ((640 - c.width) // 2, (640 - c.height) // 2))
        f.convert('RGB').save(destino / f'{i}.webp', quality=85, method=6)
