# Auditoría de la plataforma (2 y 3 dic 2026)

Medida en el PC de Manuel sobre el paquete compilado (`npm run build`), con
`node scripts/pruebas/auditoria.mjs` (nueva, se puede repetir), `gama-baja.mjs` y las 40 pruebas
de `scripts/pruebas/` (pasan dos veces seguidas). La base se probó con
`node herramientas/prueba_bd.mjs supabase/prueba_local.sql` (193 comprobaciones, con la migración 020).

| Área | Medido | Cumple |
| --- | --- | --- |
| Peso de la primera carga (portada, aparato nuevo, sin caché) | 534 KB (con fuentes e imágenes de la portada); 211 KB en gama baja con 4G lenta | Sí (meta: menos de 2 MB) |
| Peso hasta el mapa del invitado (inglés 3) | 538 KB | Sí |
| Recursos de más de 200 KB en la primera carga | Ninguno | Sí |
| Red lenta (1,6 Mbps, 150 ms): primer botón de la portada | 2,2 s | Sí (meta: menos de 5 s) |
| Gama baja (CPU 4x, 4G lenta): las 4 plantillas nuevas | Toque p90 de 29 a 61 ms, cuadro p95 17 ms, sin tareas largas, juego abre en ~1,1 s | Sí |
| Celular: sin scroll horizontal en el mapa a 390, 768 y 1280 px | 0 px de más | Sí |
| Toques del mapa de menos de 48 px | Ninguno | Sí |
| Texto técnico a la vista del niño (mapa, canciones) | Ninguno | Sí |
| Sin conexión: recargar abre el mapa; canciones con su letra | Abren | Sí |
| Sin conexión: elegir otra materia en la puerta | Corregido (hallazgo 1 de la revisión): se guardan todas y vuelve a la del grupo si no abre | Sí (sin prueba en navegador) |
| Movimiento reducido: animaciones sin fin en la portada | 0 | Sí |
| Terceros: peticiones fuera del sitio en la portada y el juego del niño | Ninguna (sin rastreadores; fuentes propias) | Sí |
| Claves privadas en el repositorio o el paquete | Ninguna (solo la clave pública de Supabase) | Sí |
| Seguridad por filas | 193 comprobaciones en local: un docente no ve grupos ajenos, nadie ve otro colegio, el aparato solo ve a sus niños; con la 020, colegio desactivado y grupo archivado cortan también a los aparatos ya unidos | Sí, cuando Manuel aplique la 020 |
| Datos de menores (Ley 1581) | Del niño solo: apodo, personaje, grupo, huella del PIN (no el PIN), progreso, calcomanías y días de práctica (fecha sin hora). Sin correo ni grabaciones de voz. Las observaciones del docente en el informe quedan solo en su aparato y ahora se borran al cerrar sesión | Sí |
| Contraste de texto (4,5:1) en adultos | 5 dic, `accesibilidad-adultos.mjs` (16 pantallas a 390 y 1280 px): solo fallaba el rosa de Goma (#c94a6d, 4,48:1); pasó a #b23c5e (5,2:1 o más) | Sí |
| Teclado y foco en adultos | 5 dic, misma prueba: todo lo que se toca se alcanza con Tab y el foco se ve en cada parada (16 pantallas) | Sí |
| Android real: micrófono, modo avión e instalación | Necesita un celular de verdad | Pendiente (Manuel) |

## Correcciones obligatorias antes de abrir a más colegios

1. Aplicar la migración 020 en Supabase (paso 26 de `supabase/PASOS-MANUEL.md`).
2. Probar en un Android real: instalar, jugar, modo avión, canciones y micrófono (DiBrilla).
3. Pegar los correos en español de `supabase/correos/` (paso 9).

Pendientes no obligatorios: los menores de la revisión. (Contraste, teclado y el hallazgo 5b quedaron
cerrados el 5 dic.)
