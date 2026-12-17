# Portadas de los tipos de juego, en el mismo papel mate de los fondos de la sala.
# Uso: blender -b --factory-startup -P herramientas/blender/portadas_juegos.py -- <carpeta de salida> [nombres…]
import bpy, sys, math, os
from mathutils import Vector

args = sys.argv[sys.argv.index('--') + 1:]
SALIDA, SOLO = args[0], args[1:]
os.makedirs(SALIDA, exist_ok=True)
FUENTE = 'C:/Windows/Fonts/arialbd.ttf'

COL = dict(azul='#3E8EDB', marino='#1F3866', oro='#FFC933', rojo='#E2584D', verde='#4DAE73', menta='#A9DDBD', crema='#FFF4DC',
           blanco='#FFFFFF', coral='#FF8F73', morado='#7B5CC4', cafe='#B98452', celeste='#BFE0F8', rosa='#F48FA6', gris='#59627A')

def lin(h):
    v = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in v] + [1]

mats = {}
def mat(n):
    if n not in mats:
        m = bpy.data.materials.new(n); m.use_nodes = True
        b = next(x for x in m.node_tree.nodes if x.type == 'BSDF_PRINCIPLED')
        b.inputs['Base Color'].default_value = lin(COL[n]); b.inputs['Roughness'].default_value = 0.55
        mats[n] = m
    return mats[n]

def fin(o, c, bisel=0.0):
    o.data.materials.clear(); o.data.materials.append(mat(c))
    if bisel:
        b = o.modifiers.new('b', 'BEVEL'); b.width = bisel; b.segments = 5
    if o.type == 'MESH':
        for p in o.data.polygons: p.use_smooth = True
        o.modifiers.new('n', 'WEIGHTED_NORMAL')
    return o

# El plano de trabajo mira a la cámara: x a la derecha, z arriba, y hacia el fondo.
def caja(x, z, w, h, c, y=0, g=.22, r=.1, giro=0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z), rotation=(0, math.radians(giro), 0))
    o = bpy.context.object; o.scale = (w, g, h); bpy.ops.object.transform_apply(location=False, rotation=False)
    return fin(o, c, min(r, g * .45))

def disco(x, z, r, c, y=0, g=.22, bis=.06):
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=r, depth=g, location=(x, y, z), rotation=(math.pi / 2, 0, 0))
    return fin(bpy.context.object, c, bis)

def bola(x, z, r, c, y=0):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=r, location=(x, y, z))
    return fin(bpy.context.object, c)

def aro(x, z, r, g, c, y=0):
    bpy.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=g, major_segments=64, minor_segments=16, location=(x, y, z), rotation=(math.pi / 2, 0, 0))
    return fin(bpy.context.object, c)

def forma(pts, c, y=0, g=.2, bis=.05):
    me = bpy.data.meshes.new('f'); n = len(pts)
    v = [(x, y - g / 2, z) for x, z in pts] + [(x, y + g / 2, z) for x, z in pts]
    me.from_pydata(v, [], [list(range(n)), list(range(2 * n - 1, n - 1, -1))] + [[i, i + n, (i + 1) % n + n, (i + 1) % n] for i in range(n)])
    o = bpy.data.objects.new('f', me); bpy.context.collection.objects.link(o)
    bpy.context.view_layer.objects.active = o; o.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
    o.data.materials.append(mat(c)); b = o.modifiers.new('b', 'BEVEL'); b.width = bis; b.segments = 4
    return o

def texto(t, x, z, tam, c, y=-.16):
    bpy.ops.object.text_add(location=(x, y, z), rotation=(math.pi / 2, 0, 0)); o = bpy.context.object
    o.data.body = t; o.data.font = bpy.data.fonts.load(FUENTE, check_existing=True); o.data.size = tam
    o.data.align_x = 'CENTER'; o.data.align_y = 'CENTER'; o.data.extrude = .05; o.data.bevel_depth = .012
    o.data.materials.append(mat(c)); return o

def estrella(x, z, r, c, y=0, g=.2):
    return forma([(x + (r if i % 2 == 0 else r * .52) * math.sin(i * math.pi / 5), z + (r if i % 2 == 0 else r * .52) * math.cos(i * math.pi / 5)) for i in range(10)], c, y, g)

def flecha(x, z, t, c, y=0):
    return forma([(x - t, z + t * .35), (x + t * .1, z + t * .35), (x + t * .1, z + t * .85), (x + t, z), (x + t * .1, z - t * .85), (x + t * .1, z - t * .35), (x - t, z - t * .35)], c, y)

def parlante(x, z, t, c, onda, y=0):
    forma([(x - t, z + t * .35), (x - t * .5, z + t * .35), (x + t * .1, z + t * .85), (x + t * .1, z - t * .85), (x - t * .5, z - t * .35), (x - t, z - t * .35)], c, y, .25, .06)
    for r in (.45, .85):
        cu = bpy.data.curves.new('o', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = t * .09; cu.bevel_resolution = 6; cu.use_fill_caps = True
        s = cu.splines.new('POLY'); a = [math.radians(-50 + i * 5) for i in range(21)]; s.points.add(len(a) - 1)
        for p, k in zip(s.points, a): p.co = (x + t * .2 + r * t * math.cos(k), y, z + r * t * math.sin(k), 1)
        o = bpy.data.objects.new('o', cu); o.data.materials.append(mat(onda)); bpy.context.collection.objects.link(o)

def carta(x, z, c, giro=0, y=0, w=1.15, h=1.5): return caja(x, z, w, h, c, y, .14, .06, giro)

def personita(x, z, t, c, y=0):
    bola(x, z + t * 1.25, t * .5, 'crema', y); bola(x, z, t * .8, c, y)

def P_escucha_toca():
    for i, (c, f) in enumerate((('celeste', 'azul'), ('oro', 'rojo'), ('menta', 'verde'))):
        x = -1.25 + i * 1.25; caja(x, -.85, 1.1, 1.1, 'blanco', giro=0)
        if i == 0: disco(x, -.85, .33, 'azul', -.15)
        elif i == 1: estrella(x, -.85, .42, 'oro', -.17)
        else: forma([(x - .36, -1.15), (x + .36, -1.15), (x, -.5)], 'verde', -.17)
    disco(0, .85, .92, 'oro', .05); parlante(-.05, .85, .5, 'marino', 'marino', -.18)
def P_escucha_atrapa():
    for x, z, r, c in ((-1, 1.05, .52, 'coral'), (.95, 1.2, .46, 'azul'), (0, .35, .42, 'verde')):
        bola(x, z, r, c); estrella(x, z, r * .5, 'blanco', -r * .98, .08)
    forma([(-1.15, -.45), (1.15, -.45), (.8, -1.6), (-.8, -1.6)], 'oro', 0, 1, .15); caja(0, -.5, 2.6, .3, 'crema', 0, 1.2, .12)
def P_memoria():
    carta(-.95, .1, 'azul', -8); texto('?', -.95, .1, 1.1, 'blanco'); carta(.95, .1, 'blanco', 8, -.1); estrella(.95, .1, .46, 'oro', -.28)
def P_di_brilla():
    bola(-.2, .55, .78, 'rojo'); aro(-.2, .25, .8, .09, 'crema'); forma([(-.62, -.05), (.22, -.05), (.02, -1.6), (-.42, -1.6)], 'marino', 0, .6, .12)
    estrella(1.15, 1.15, .52, 'oro'); estrella(1.3, -.1, .3, 'oro'); estrella(-1.4, -.7, .34, 'oro')
def P_contar_toca():
    for i, x in enumerate((-1.2, 0, 1.2)):
        bola(x, .65, .5, 'rojo'); caja(x, 1.22, .09, .34, 'cafe', 0, .09, .03); forma([(x + .04, 1.2), (x + .4, 1.45), (x + .42, 1.18)], 'verde', 0, .08, .02)
        disco(x, -.95, .5, ('azul', 'oro', 'verde')[i]); texto(str(i + 1), x, -.95, .7, 'marino' if i == 1 else 'blanco')
def P_ordenar():
    for i, h in enumerate((.9, 1.6, 2.3)):
        x = -1.15 + i * 1.15; caja(x, -1.35 + h / 2, 1.0, h, ('celeste', 'azul', 'marino')[i], 0, .6); texto(str(i + 1), x, -1.35 + h / 2, .75, 'marino' if i == 0 else 'blanco', -.36)
    flecha(-.75, 1.15, .6, 'oro').rotation_euler = (0, 0, 0)
def P_silabas():
    for x, t, c in ((-1.05, 'ma', 'verde'), (1.05, 'no', 'oro')):
        caja(x, .1, 1.95, 1.6, c, 0, .45, .16); texto(t, x, .12, 1.0, 'blanco' if c == 'verde' else 'marino', -.28)
    bola(0, .1, .24, 'crema', -.2)
def P_plataformas():
    caja(-1.15, -1.1, 1.6, 1, 'cafe', 0, .9); caja(-1.15, -.55, 1.7, .28, 'verde', 0, 1); caja(1.1, -.6, 1.6, 2, 'cafe', 0, .9); caja(1.1, .45, 1.7, .28, 'verde', 0, 1)
    bola(-1.15, .1, .48, 'coral'); bola(-1.28, .2, .08, 'marino', -.45); bola(-.98, .2, .08, 'marino', -.45)
    caja(1.35, 1.2, .1, 1.3, 'crema', 0, .1, .04); forma([(1.3, 1.85), (.5, 1.55), (1.3, 1.25)], 'rojo', 0, .12, .03)
def P_saltar():
    for i, x in enumerate((-1.25, 0, 1.25)):
        o = bola(x, -1.1, .62, ('menta', 'oro', 'menta')[i]); o.scale = (1, .8, .55); texto(str(i + 2), x, -1.05, .58, 'marino', -.52)
    bola(0, .75, .55, 'blanco')
    for a in range(5): disco(.34 * math.sin(a * 1.257), .75 + .34 * math.cos(a * 1.257), .1, 'marino', -.43, .06, .01)
    disco(0, .75, .15, 'marino', -.54, .06, .01)
def P_cuento():
    caja(0, -.3, 3.3, 2.2, 'verde', .12, .16); caja(-.8, -.25, 1.5, 2, 'blanco', -.05, .2, .08); caja(.8, -.25, 1.5, 2, 'blanco', -.05, .2, .08)
    for k in range(3): caja(-.8, .25 - k * .4, 1.0, .12, 'celeste', -.18, .05, .02)
    bola(.8, -.45, .38, 'oro', -.25); bola(.8, .05, .25, 'oro', -.25); estrella(1.15, 1.35, .4, 'oro'); estrella(-.1, 1.35, .28, 'coral')
def P_operacion():
    bola(-1.2, .7, .48, 'rojo'); texto('+', -.35, .7, 1, 'marino', 0); bola(.5, .7, .48, 'rojo'); bola(1.35, .7, .48, 'rojo')
    caja(0, -.95, 1.7, 1.2, 'azul', 0, .35); texto('3', 0, -.95, 1.0, 'blanco', -.24)
def P_ruleta():
    cs = ['rojo', 'oro', 'verde', 'azul', 'coral', 'morado', 'celeste', 'menta']
    for i, c in enumerate(cs):
        a0 = i * math.pi / 4
        forma([(0, 0)] + [(1.55 * math.sin(a0 + k * math.pi / 32), 1.55 * math.cos(a0 + k * math.pi / 32) - .0) for k in range(9)], c, 0, .24, .012)
    aro(0, 0, 1.6, .13, 'crema'); disco(0, 0, .34, 'blanco', -.15); estrella(0, 0, .2, 'oro', -.3, .08); forma([(-.25, 1.95), (.25, 1.95), (0, 1.35)], 'marino', -.22, .2)
def P_bingo():
    caja(0, -.1, 3, 3, 'blanco', .1, .2, .09, 5)
    for i in range(3):
        for j in range(3):
            x, z = -.9 + j * .9, .8 - i * .9; caja(x, z, .78, .78, 'celeste', -.05, .12, .05)
            if i == j: disco(x, z, .31, 'rojo', -.18)
    bola(1.4, 1.35, .5, 'oro', -.5); texto('7', 1.4, 1.35, .5, 'marino', -1.02)
def P_secuencia():
    for i, c in enumerate(('azul', 'oro', 'azul')): (disco if i % 2 == 0 else caja)(*((-1.5 + i * 1.0, .4, .42, c) if i % 2 == 0 else (-1.5 + i * 1.0, .4, .78, .78, c)))
    caja(1.5, .4, .9, .9, 'blanco'); texto('?', 1.5, .4, .75, 'rojo')
    for i in range(3): caja(-1.2 + i * 1.2, -1, .95, .9, 'blanco')
    disco(-1.2, -1, .28, 'azul', -.15); caja(0, -1, .5, .5, 'oro', -.15); forma([(.9, -1.25), (1.5, -1.25), (1.2, -.7)], 'verde', -.17)
def P_carrera():
    for i in range(5): caja(-1.6 + i * .8, -1.25 + (i % 2) * .35 + i * .28, .74, .74, ('celeste', 'oro', 'menta', 'coral', 'celeste')[i], .05, .3)
    personita(-1.6, -.45, .42, 'azul', -.1); personita(0, .35, .42, 'rojo', -.1); caja(1.6, 1.25, .1, 1.3, 'marino', 0, .1, .04); forma([(1.62, 1.9), (.75, 1.6), (1.62, 1.3)], 'verde', 0, .12, .03)
def P_intruso():
    for i, (x, z) in enumerate(((-.82, .8), (.82, .8), (-.82, -.85), (.82, -.85))):
        caja(x, z, 1.45, 1.45, 'oro' if i == 2 else 'blanco')
        if i == 2: caja(x, z, .7, .7, 'azul', -.18)
        else: bola(x, z, .4, 'rojo', -.2)
def P_semaforo():
    caja(0, 0, 1.5, 3.5, 'marino', 0, .5, .2)
    for z, c in ((1.05, 'rojo'), (0, 'oro'), (-1.05, 'verde')): aro(0, z, .46, .07, 'gris', -.28); bola(0, z, .42, c, -.2)

sc = bpy.context.scene
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
cam.data.type = 'ORTHO'; cam.data.ortho_scale = 4.7; cam.location = (-2.2, -12, 3.4)
cam.rotation_euler = (Vector((0, 0, 0)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
def luz(p, e, t):
    l = bpy.data.objects.new('l', bpy.data.lights.new('l', 'AREA')); l.data.energy = e; l.data.size = t; l.location = p
    l.rotation_euler = (-Vector(p)).to_track_quat('-Z', 'Y').to_euler(); sc.collection.objects.link(l)
luz((-5, -7, 8), 900, 5); luz((6, -6, 2), 260, 6)
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (1, .96, .9, 1); bg.inputs[1].default_value = .55
sc.render.engine = 'CYCLES'; sc.cycles.samples = 48; sc.cycles.use_denoising = True; sc.render.film_transparent = True
sc.view_settings.view_transform = 'Standard'; sc.render.resolution_x = sc.render.resolution_y = 480
sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'
fijos = set(bpy.data.objects)
for n, f in [(k[2:].replace('_', '-'), v) for k, v in list(globals().items()) if k.startswith('P_')]:
    if SOLO and n not in SOLO: continue
    for o in [o for o in bpy.data.objects if o not in fijos]: bpy.data.objects.remove(o)
    f(); sc.render.filepath = os.path.join(SALIDA, n + '.png'); bpy.ops.render.render(write_still=True); print('LISTO', n)
