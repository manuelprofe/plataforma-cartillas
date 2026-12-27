# Grabar las voces

Cada frase se graba una sola vez y sirve para láminas, repasos, evaluaciones y juegos 3D. La misma cuenta (`clave.py`, `src/claveVoz.ts` y `src/game/claveVoz.ts` del 3D) da la misma clave en los tres lados.

1. **Qué grabar.** `python -X utf8 herramientas/voces/pedido.py --tope 130000` ordena el español por importancia y deja `herramientas/cache-voz/pedido.json`. Necesita `lista.json` (`textos.py`) y `frases-3d.json` (`npx tsx scripts/frases-voz.ts <salida>` en el repo 3D). El inglés lento sale con `lista_ingles.py`, en `cache-voz/packs/`.
2. **Grabar por paquetes.** Una sola grabación larga con `eleven_v4`, un renglón por frase, punto final y renglón en blanco entre una y otra. Inglés: voz Emma (`oClOrzqamOXmtcB8iqTj`), idioma `en`, y de primero la indicación `[very slowly and clearly, like a patient English teacher, articulating every sound]`; en las frases largas, puntos suspensivos donde se respira («I brush… my teeth… in the morning.»). Español: las voces de `POOL_ES` en `generar_voz.py`. Una toma por paquete (`generations_count: 1`) y nunca repetir la llamada: cobra otra vez.
3. **Bajar y partir.** Se guarda en `Documentos/voces-libres/tomas/` y se corta con `partir.py`, que oye la grabación en este PC y avisa cuáles no se parecen a lo que debían decir. Las palabras sueltas a veces las oye mal aunque estén bien: las dudosas se oyen a ciegas con Antigravity antes de darlas por malas.
4. **Calidad.** Inglés a 44,1 kHz y 64 kbps; español a 32 kHz y 40 kbps. Nunca se estira una grabación: la voz queda temblorosa y metálica.
5. **Antes de grabar en cantidad**, mirar los créditos que quedan. No se compran créditos ni se cambia de plan. Si hace falta la clave, la escribe Manuel en su terminal.
