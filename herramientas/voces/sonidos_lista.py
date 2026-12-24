"""Lista de sonidos reales de la plataforma y del mundo 3D (animales, instrumentos, calle, clima, casa y juego).

Cada renglón: id | para qué sirve | palabras de las tarjetas en español | en inglés | lo que se pide | segundos | opciones
- Las palabras son las que hacen sonar la tarjeta: primero se dice la palabra y después se oye el sonido.
- Lo que se pide va en inglés porque así lo entiende mejor el generador.
- Opciones: «bucle» para los que se repiten sin corte, «oir» para los que un docente debe aprobar antes de usarlos.
Manuel pidió el 24 de diciembre de 2026 que ningún sonido sea genérico: ni pitidos ni voz del aparato.
"""

TARJETAS = """
abeja | animales | abeja | bee | One honey bee buzzing close by and then flying away, calm garden | 2.5
perro | animales | perro; el perro; guau guau | dog | A friendly small dog barking twice, happy, close | 2
gato | animales | gato; miau; ga-to | cat | A house cat meowing once, soft and close | 1.8
vaca | animales | vaca; muu | cow | A cow mooing once in an open field | 2.5
buey | animales | buey | | An ox giving one low deep moo, then slow hoof steps on dirt | 3
caballo | animales | caballo | horse | A horse neighing once, then a few hoof steps on dirt | 3
burro | animales | burro | donkey | A donkey braying in the countryside, close | 3
cabra | animales | cabra | goat | A goat bleating twice, close | 2
gallina | animales | la gallina; gallina | hen | A hen clucking calmly in a farm yard | 2.5
gallo | animales | el gallo; gallo; quiquiriquí | rooster | A rooster crowing once at sunrise | 3
pollito | animales | pollito; los pollitos | chick | Baby chicks chirping softly, close | 2.5
pato | animales | pato; cuac cuac | duck | A duck quacking three times beside a pond | 2
cerdito | animales | el cerdito; cerdo | pig | A small piglet oinking playfully, close | 2
conejo | animales | conejo; co-ne-jo; liebre | rabbit | A rabbit munching a carrot with tiny crunches, very close | 2.5
raton | animales | ratón | mouse | A little mouse squeaking softly twice | 1.5
mono | animales | mono | monkey | A small capuchin monkey chattering playfully in the trees | 2.5
leon | animales | león; leona | lion | A lion roaring once, calm, from some distance | 3
elefante | animales | elefante; e-le-fan-te | elephant | An elephant trumpeting once, joyful | 2.5
oso | animales | oso | bear | A bear sniffing and giving one low friendly grunt | 2.5
jirafa | animales | jirafa | giraffe | A giraffe pulling leaves from a branch and chewing slowly | 2.5
lobo | animales | el lobo; lobo | wolf | A wolf howling once at night, far away, not scary | 3.5
zorro | animales | zorro | fox | A fox giving two short soft barks in a quiet forest | 2
jaguar | animales | jaguar | jaguar | A jaguar giving one low raspy growl in the rainforest, calm | 3
rana | animales | rana; croac | frog | A frog croaking twice near a pond | 2
grillo | animales | grillo | cricket | A single cricket chirping at night | 2.5
hormiga | animales | hormiga | ant | Tiny ant feet walking over a dry leaf, very soft and close | 2
mariposa | animales | mariposa; ma-ri-po-sa | butterfly | Quick soft flutter of small butterfly wings, very close | 2
tortuga | animales | tortuga | turtle | A tortoise walking slowly over dry leaves | 2.5
foca | animales | foca | seal | A seal barking twice near the sea | 2.5
pajaro | animales | pájaro; nido | bird | A small songbird singing a short happy melody | 3
paloma | animales | paloma | pigeon | A pigeon cooing softly, close | 2.5
condor | animales | cóndor; cóndor de los andes | condor | Large condor wings beating slowly in the wind of high mountains | 3.5
loro | animales | loro | parrot | A tropical parrot squawking twice, playful | 2.5
iguana | animales | iguana | iguana | An iguana scurrying through dry leaves and then stopping | 2.5
culebra | animales | culebra | snake | A snake hissing softly, not scary | 2
pez | animales | pez | fish | A fish splashing once in a calm pond, small bubbles | 2
colibri | animales | colibrí | hummingbird | A hummingbird hovering, fast soft hum of wings with tiny chirps | 2.5
zancudo | animales | | dengue; zika | A mosquito buzzing past, brief and soft | 2

tambor | instrumentos | tambor; pum pum | drum | A hand drum played with two clear hits in a dry room | 2
tambora | instrumentos | tambora; tambora del catatumbo | | A Colombian tambora drum, deep skin hits and wooden stick on the rim, short folk pattern | 3 | oir
maracas | instrumentos | maraca; maracas | maracas | A pair of maracas shaken in a short crisp rhythm | 2.5
guacharaca | instrumentos | guacharaca | | A Colombian guacharaca scraper playing a dry scraping vallenato rhythm | 2.5 | oir
tiple | instrumentos | tiple | | A Colombian tiple, small guitar with steel strings, one bright strum and a short arpeggio | 3.5 | oir
bandola | instrumentos | bandola | | An Andean Colombian bandola plucked with a pick, short melody with tremolo | 3.5 | oir
gaita | instrumentos | gaita | | A Colombian gaita, long wooden folk flute, short breathy melody | 3.5 | oir
marimba | instrumentos | marimba | marimba | A wooden marimba playing a short warm melody | 3
cununo | instrumentos | cununo | | A Colombian cununo hand drum, three warm hits | 2 | oir
acordeon | instrumentos | acordeón | accordion | A button accordion playing a short happy phrase | 3
arpa | instrumentos | arpa | harp | A folk harp playing a short rising arpeggio | 3
cuatro | instrumentos | cuatro llanero | | A llanero cuatro, small nylon string guitar, fast rhythmic strumming | 3 | oir
capador | instrumentos | capador | pan flute | An Andean pan flute playing a short simple melody | 3
guitarra | instrumentos | guitarra | guitar | An acoustic nylon guitar, one gentle strum and three notes | 3
piano | instrumentos | piano | piano | An acoustic piano playing three gentle notes going up | 3
flauta | instrumentos | flauta | flute | A flute playing a short clear melody | 3
violin | instrumentos | violín | violin | A violin playing one long warm note and two short notes | 3
trompeta | instrumentos | trompeta | trumpet | A trumpet playing a short bright fanfare, soft volume | 2.5
campana | instrumentos | campana; iglesia; la iglesia | church; bell | The bell of a small town church ringing twice | 4
triangulo | instrumentos | triángulo musical | | A musical triangle struck once, long shimmering ring | 2.5
platillos | instrumentos | platillos | cymbals | A pair of small hand cymbals struck once, soft | 2.5
palmas | instrumentos | palmas; palmada sonora; aplaudir | clap | Two hands clapping four times, close and dry | 2
metronomo | instrumentos | metrónomo visual; pulso; pulso constante | | A wooden metronome ticking at a steady slow tempo | 3
bambuco | instrumentos | bambuco; bambuco regional | | Instrumental Colombian bambuco with tiple and bandola in six eight, gentle | 7 | oir
guabina | instrumentos | guabina | | Instrumental Colombian guabina, slow three four with tiple and flute | 7 | oir
torbellino | instrumentos | torbellino | | Instrumental Colombian torbellino, lively three four with tiple and requinto | 7 | oir

carro | calle | carro | car | A small car starting and driving away gently | 3
bus | calle | autobús; el bus; bus; colectivo | bus | A city bus stopping, air brakes and the door opening | 3
camion | calle | camión | truck | A truck passing by with one short friendly horn | 3
tren | calle | tren | train | A train passing with steady clacking and one whistle | 3.5
avion | calle | avión | plane | An airplane flying overhead, medium distance | 3.5
bicicleta | calle | bicicleta | bike; cycling | A bicycle bell ringing twice while wheels roll | 2.5
moto | calle | moto | motorcycle | A small motorcycle passing slowly | 3
ambulancia | calle | ambulancia; hospital | ambulance | An ambulance siren passing far away, soft | 3
ciudad | calle | ciudad | city; street; town | A quiet city street, a few cars and one distant horn | 3.5
mercado | calle | tienda; la tienda; ir de compras | market | An open air market with friendly voices in the background | 3.5
escuela | calle | escuela | school; classroom | An old school bell ringing, children going out to play | 3
parque | calle | parque | park; play; children; friends | Children playing in a park, laughter and a creaking swing | 3.5

lluvia | clima | lluvia; la lluvia; que llueva; plic plic | rain | Gentle rain falling on big leaves | 3.5
trueno | clima | el trueno; trueno; rayo | thunder | Thunder rolling softly in the distance | 3.5
viento | clima | viento; el viento | wind | Wind blowing through trees | 3.5
rio | clima | río | river | A small river flowing over stones | 3.5
mar | clima | mar; isla | sea | Soft ocean waves on a sandy beach | 4
bosque | clima | el bosque; bosque | forest; environment | A forest with birds and a light breeze | 4
laguna | clima | laguna | | Calm lake water lapping on the shore, distant birds | 3.5
paramo | clima | frailejón; frailejón del páramo | | Cold wind over a high Andean moorland with slow dripping water | 3.5
hojas | clima | hoja | leaf | Dry leaves crunching softly under a foot | 2
arbol | clima | árbol | tree; plants; plant trees | Leaves of a big tree moving in the breeze | 3
noche | clima | noche; buenas noches; luna | night; at night | A quiet night with crickets and one distant owl | 3.5
gota | clima | gota | | A single water drop falling into water | 1.2
agua | clima | agua; volumen del agua | water; drink water | Water being poured into a glass | 2.5
dia | clima | día; mañana; buenos días; el sol; sol | morning; good morning; sun | Early morning birds singing and a distant rooster | 3.5
fuego | clima | fogata | fire | A small campfire crackling | 3

reloj | casa | reloj; reloj redondo; el reloj; tic tac; hora | clock; watch | A wall clock ticking in a quiet room | 3
telefono | casa | teléfono; el teléfono; rin rin; llamada | telephone | An old telephone ringing twice | 3
celular | casa | celular; el celular | cell phone | A phone vibrating on a table with a short soft tone | 2.5
puerta | casa | puerta; entrada; salida | door | A wooden door opening and closing gently | 2.5
llave | casa | llave | key | A key turning in a lock | 2
escalera | casa | escalera | stairs | Footsteps going up wooden stairs | 2.5
ventana | casa | ventana | window | A wooden window opening and a breeze coming in | 2.5
ducha | casa | baño; baños | shower; have a bath; take a shower | A shower running in a small bathroom | 3
cepillo | casa | cepillarse | brush my teeth; teeth | Someone brushing their teeth, close | 2.5
manos | casa | lavarse las manos | wash my hands; wash your hands; tap | Hands being washed with soap under a tap | 3
pagina | casa | pasar la página; la página; el libro; libro; leer; cuaderno; folleto | book; notebook; library; read | Pages of a notebook being turned slowly | 1.8
lapiz | casa | lápiz; el lápiz; escribir; trazo libre | pencil; pen; homework; do homework; do your homework; study | A pencil writing on paper, close | 2
borrador | casa | borrador | eraser | A rubber eraser rubbing on paper | 1.8
tijeras | casa | tijeras | scissors | Scissors cutting a sheet of paper | 2
crayon | casa | crayón; dibujo; el dibujo | crayon; paint | A wax crayon colouring on paper with quick strokes | 2
papel | casa | papel; collage de papel | paper; newspaper | A sheet of paper being crumpled gently | 1.8
origami | casa | origami; origami modular; pliegue; módulo de pliegue | | Paper being folded with crisp creases | 2
camara | casa | cámara; fotografía | camera | A camera shutter clicking once | 1
television | casa | televisión; la televisión | tv; watch tv; cartoon; news | An old television turning on with a click and soft voices | 2.5
radio | casa | radio; la radio; locutor | radio | Tuning an old radio between two stations | 3
microfono | casa | micrófono; el micrófono | | Two soft taps on a microphone and a short breath | 1.5
computador | casa | computador; el computador; internet | computer | Someone typing on a computer keyboard | 2.5
moneda | casa | moneda; dinero; billete | coin | A few coins dropping on a wooden table | 2
pelota | casa | pelota; pe-lo-ta | ball; basketball | A rubber ball bouncing three times and rolling away | 2.2
futbol | casa | fútbol | soccer | A soccer ball being kicked and children cheering | 2.5
yoyo | casa | yoyo | yo-yo | A wooden yo-yo spinning on its string | 2
globo | casa | globo | balloon | A balloon being inflated and squeaking | 2.5
cometa | casa | la cometa; cometa | kite | A paper kite flapping in the wind | 2.5
escoba | casa | barrer | sweep; clean; tidy my room | A broom sweeping the floor | 2.5
basura | casa | no botar basura; reciclar | garbage can; throw away; trash; garbage; litter; recycle | A bottle dropped into a bin and the lid closing | 2.2
sopa | casa | sopa; la receta; receta | cook; cooked | Soup bubbling in a pot on the stove | 3
freir | casa | | fried food; fast food; sausage | Food sizzling in a frying pan | 2.5
manzana | casa | manzana; pera | apple | One bite of a crunchy apple and chewing | 1.8
zanahoria | casa | zanahoria | carrot | One bite of a crunchy carrot | 1.5
galleta | casa | galleta; galletas | cookie | One bite of a crispy cookie | 1.5
jugo | casa | jugo; la leche; leche; té; café; chocolate | juice; soda; caffeine | A cold drink being poured into a glass | 2.5
arroz | casa | arroz; maíz; semilla | rice; salt; sugar | Dry grains poured into a wooden bowl | 2
pan | casa | el pan; pan | bread | Crusty bread being broken in two | 1.8
regalo | casa | el regalo; regalo | gift | A gift being unwrapped, paper tearing softly | 2.5
fiesta | casa | fiesta; la fiesta; la invitación; invitación | party; birthday; new year | A small family party, laughter and a paper horn | 3
velas | casa | la torta; torta | cake; candles | Birthday candles being blown out in one breath | 1.8
sello | casa | sello | stamp | A rubber stamp pressed on paper | 1
telon | casa | telón; teatro; el teatro; escenario; títere | | A theater curtain opening and the audience settling down | 3
aplausos | casa | premio; público; mirar al público; muestra | | A small audience clapping warmly | 3
pasos | casa | paso; zapato | walking; walked | Shoes walking on a wooden floor | 2
correr | casa | correr; rápido | run; jogging | Someone running on grass | 2.5
saltar | casa | saltar | jump | A child skipping rope | 2.2
nadar | casa | nadar | swim; swimming | Someone swimming in a pool, gentle strokes | 3
bailar | casa | bailar; baile | dance | Feet dancing on a wooden floor with a simple rhythm | 3

risa | cuerpo | reír; alegría; alegre; contento; comedia | laugh; happy | A child laughing happily, warm | 2
bebe | cuerpo | bebé; cuna | baby | A baby giggling softly | 2
dormir | cuerpo | dormir; despacio | rest; bed; tired | Slow soft breathing of someone asleep | 3
tos | cuerpo | tos | cough | A person coughing twice, not dramatic | 1.8
estornudo | cuerpo | gripa | flu | A person sneezing once | 1.5
corazon | cuerpo | corazón | heart problems | A calm heartbeat | 2.5
hola | cuerpo | | | A small group of children greeting together, cheerful | 2
"""

JUEGO = """
toque | juego | | | One very short soft tap of a fingertip on a wooden table, dry one-shot | 0.5
acierto | juego | | | Two warm marimba notes going up, short and bright, one-shot | 0.9
intenta | juego | | | One low soft marimba note and a gentle rubber bounce, friendly, never negative | 0.8
salto | juego | | | A light rubber ball hop, springy and short | 0.6
bum | juego | | | A rubber ball bouncing once on the ground, round and soft | 0.6
calcomania | juego | | | A sticker pressed on paper, then one tiny chime | 1
fiesta-juego | juego | | | Short joyful flourish of marimba and maracas, clean ending | 2.2
girar | juego | | | One card flipping over on a table, crisp paper flick | 0.5
volver | juego | | | One card sliding back softly on a table | 0.5
pareja | juego | | | Two cards joining together with one happy marimba note | 0.9
atrapar | juego | | | A small glass jar catching something light, soft clink | 0.6
frasco | juego | | | A cork popping out of a small glass jar, then a light shimmer | 1
pista-ayuda | juego | | | Two gentle wooden notes asking a question, curious | 0.9
portal | juego | | | Pages of a big book flying open with a soft whoosh | 1.2
puerta-abre | juego | | | A small wooden gate opening, light creak | 1.2
marimba-do | juego | | | One single marimba note, middle C, clean and dry | 1.2
tiple-acorde | juego | | | One single strum of a tiple playing a C major chord, clean | 1.5
bombo | juego | | | One soft low hit of a skin bass drum | 0.8
shaker | juego | | | One short shake of a small seed shaker | 0.5
bajo-do | juego | | | One single soft acoustic bass note, low C, clean | 1.2
hojas-arbol | juego | | | Leaves of a tree shaken once by hand | 1
gota-agua | juego | | | A water drop falling into a clay pot | 0.6
puente-madera | juego | | | One footstep on a wooden bridge | 0.5
monumento | juego | | | A warm chord of church bell and marimba, solemn and short | 2
desbloqueo | juego | | | A rising phrase of marimba, tiple and maracas, a new place opens | 2.5
conteo | juego | | | One dry wooden block tick | 0.4
salida | juego | | | A starting whistle and a small crowd cheering | 1.6
meta | juego | | | A small crowd cheering and clapping at the finish line | 3
motor | juego | | | A small go-kart engine running at medium steady speed, constant, no changes | 6 | bucle
turbo | juego | | | A go-kart speeding up with a rush of air | 1.6
turbo-listo | juego | | | A spring being wound up and clicking into place | 0.8
adelanta | juego | | | A small vehicle passing by quickly with a light whoosh | 0.9
rampa | juego | | | A go-kart rolling over a wooden ramp and lifting off | 0.9
aterriza | juego | | | Four rubber tires landing softly on dirt | 0.7
derrape | juego | | | Rubber tires sliding on dirt, gravel spraying, steady | 4 | bucle
barro | juego | | | A vehicle splashing through a mud puddle | 1
cruce-rio | juego | | | A vehicle crossing a shallow stream, water splashing | 1.4
bache | juego | | | A small vehicle bumping over a hole, springs squeak | 0.6
choque-suave | juego | | | Two rubber bumpers touching softly | 0.5
racha | juego | | | Three quick rising wooden notes | 0.9
arbol-cae | juego | | | Ten wooden bowling pins falling | 1.6
bola-rueda | juego | | | A rubber ball rolling on a wooden lane, constant | 4 | bucle
avioneta | juego | | | A small propeller plane flying at steady speed, constant | 6 | bucle
pirueta | juego | | | A quick swoosh of air doing a loop | 0.9
aro | juego | | | One small hand bell ringing once, bright | 1
olas | juego | | | Sea waves rolling steadily near a surfboard | 10 | bucle
chapuzon | juego | | | A big playful splash in the water | 1.2
cana | juego | | | A fishing line being cast and the bait plopping in the water | 1.4
pica-pez | juego | | | Quick little tugs in the water, a fish nibbling | 0.9
pez-sale | juego | | | A fish coming out of the water with a cheerful splash | 1.2
linterna | juego | | | A flashlight switch clicking on | 0.4
descubre | juego | | | Leaves parting and one curious little chime | 1
bloque-mueve | juego | | | A heavy wooden block sliding a short distance on wood | 0.7
bloque-encaja | juego | | | A wooden block fitting into its place, solid click | 0.6
lento | juego | | | Time slowing down, a soft descending breath of air | 1.1
lanza | juego | | | A rubber ball being thrown with a light whoosh | 0.7
pueblo | paisaje | | | A small Colombian town square in the morning, birds, far voices, a distant bell, calm | 20 | bucle
rio-fondo | paisaje | | | A mountain river flowing steadily, a few birds, calm | 20 | bucle
bosque-fondo | paisaje | | | Andean cloud forest, soft wind, frogs and birds, calm | 20 | bucle
paramo-fondo | paisaje | | | High Andean moorland, steady cold wind and slow drops of water | 20 | bucle
noche-fondo | paisaje | | | A calm forest at night, crickets and an owl from time to time | 20 | bucle
playa-fondo | paisaje | | | A quiet beach, small waves and a few gulls far away | 20 | bucle
desierto-fondo | paisaje | | | A dry canyon with warm light wind and a few insects | 20 | bucle
ciudad-fondo | paisaje | | | A calm neighborhood street, people talking far away, a bicycle passing | 20 | bucle
"""


def leer(bloque, familia):
    for n, r in enumerate(bloque.strip().splitlines(), 1):
        if not r.strip():
            continue
        p = [x.strip() for x in r.split('|')]
        assert 6 <= len(p) <= 7, (n, r)
        op = p[6].split() if len(p) == 7 else []
        yield {'id': p[0], 'familia': familia, 'clase': p[1],
               'es': [x.strip() for x in p[2].split(';') if x.strip()],
               'en': [x.strip() for x in p[3].split(';') if x.strip()],
               'pide': p[4], 'seg': float(p[5]), 'bucle': 'bucle' in op, 'oir': 'oir' in op}


SONIDOS = [*leer(TARJETAS, 'tarjetas'), *leer(JUEGO, 'juego')]

if __name__ == '__main__':
    import collections
    ids = [s['id'] for s in SONIDOS]
    rep = [i for i, c in collections.Counter(ids).items() if c > 1]
    assert not rep, ('ids repetidos', rep)
    for idioma in ('es', 'en'):
        c = collections.Counter(w for s in SONIDOS for w in s[idioma])
        assert not [w for w, k in c.items() if k > 1], ('palabra en dos sonidos', [w for w, k in c.items() if k > 1])
    seg = sum(s['seg'] for s in SONIDOS)
    print(f'{len(SONIDOS)} sonidos, {seg:.0f} segundos')
    for clase, grupo in collections.Counter(s['clase'] for s in SONIDOS).items():
        print(f'  {clase:14} {grupo}')
    print(f'Por la conexión (5,5 créditos por segundo): {seg*5.5:.0f}. Por la llave (40): {seg*40:.0f}')
