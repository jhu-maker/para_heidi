# Página para Heidi — cómo usarla

Todo funciona sin internet y nada se sube a ningún sitio. Las fotos se quedan en esta carpeta.

## Abrir la página
1. Abre la carpeta `pagina-heidi`.
2. Haz doble clic en `index.html` (se abre en Chrome, Edge o Firefox).

El progreso (las etapas desbloqueadas) se guarda en ese navegador. Para empezar de cero, ve a la última etapa y pulsa **"Repetir el recorrido desde cero"**.

Para revisar todo sin jugar, añade `?todo` al final de la dirección (por ejemplo `.../index.html?todo`).
(eso desbloquea todas las etapas en ese navegador; luego usa "Repetir el recorrido desde cero").

## Datos personales (en `datos.js`)
Ya están completos:

| Campo | Valor actual |
|---|---|
| `firma` | "Jhuni" (firma las cartas y el cierre) |
| `fechaInicio` | `"2026-10-30T01:53"`: la bienvenida muestra "Novios desde el 30 de octubre de 2026 · N días a tu lado" |
| `comoNosConocimos` | La clase de habilidades blandas y el día en que se hicieron novios; aparece primero en la historia |
| `mostrarAvisos` | `false` (el aviso amarillo ya no aparece) |

Puedes cambiar cualquier texto: bienvenida, títulos de cada mes, pies de foto, preguntas del quiz, mensajes de la galaxia, pistas del tesoro, razones y cartas. Las cartas están escritas como base: te recomiendo pasarlas a tus propias palabras.

## Mensajes para cada momento
En la etapa **Razones**, Heidi elige un momento y saca un mensaje del frasco: "Porque te amo" (17 razones) y 100 mensajes más en `momentos` de `datos.js`: sentir mi amor (20), me extrañas (15), estás triste (15), estás molesta (12), cansada o estresada (12), dudas de ti (10), no puedes dormir (8) y estás feliz (8). Puedes cambiar o añadir mensajes y categorías ahí mismo.

## Música
Suena "Harvey" de Her's, desde `musica/harvey-hers.mp3` (copia de la canción que dejaste en la carpeta `hei`). Nunca suena sola: solo al pulsar el botón **Música**. El volumen está en el menú (☰).
Para cambiarla, copia otro `.mp3` a `musica` y pon su nombre en `cancion` dentro de `datos.js`.

## Añadir más fotos
1. Copia la foto (JPG o PNG) a la carpeta `fotos`.
2. En `datos.js`, dentro de `fotos: [ ... ]`, añade una línea:
   ```js
   { archivo: "nombre-de-tu-foto.jpg", mes: "dic", texto: "Lo que quieras decir" },
   ```
   `mes` puede ser `sep`, `oct`, `nov`, `dic` o `mas`. Si quieres un mes nuevo, usa `mas`.
3. (Opcional) Pon una copia pequeña con el mismo nombre en `fotos/mini` para que cargue más rápido. Si no la pones, se usa la grande.

Consejo: las fotos de más de ~3 MB hacen la página lenta; redúcelas antes si puedes.
Para usar una foto en la línea de tiempo, añade su nombre en `fotos` del capítulo que quieras (`capitulos`).

## Añadir videos
Copia el video (`.mp4`) a la carpeta `videos` y añade una línea en `videos: [ ... ]`. Usa videos cortos (menos de ~20 MB).

## Imágenes decorativas, tipografías y créditos
- `imagenes/`: fotos con licencia libre (playa, mar, perritos, peonías, aguaje, tacacho, sol, Tierra, Vía Láctea y nebulosa) descargadas de Wikimedia Commons y guardadas aquí, así que la página no depende de internet. Son ilustrativas: no son recuerdos de ustedes y ninguna muestra personas.
- `imagenes/circulos/`: recortes cuadrados de esas fotos (tarjetas de memoria, flor de la portada).
- `imagenes/planetas/`: los mismos recortes en 300 px, para que la galaxia cargue rápido.
- `fuentes/`: las tipografías Cormorant Garamond (títulos) y Nunito (textos), con licencia SIL OFL.
- `creditos.js` y `CREDITOS.md`: autor, licencia y enlace de cada imagen y tipografía. La lista también aparece en la página, al final de la última etapa.

### Cambiar una imagen decorativa
- **Quiz:** cada pregunta en `datos.js` tiene `img` (ruta de la foto) y `alt` (descripción para lectores de pantalla). Puedes poner una foto tuya de `fotos/` o una de `imagenes/`.
- **Tarjetas de memoria y planetas:** cambia `img` y `alt` en `tarjetas` y en `galaxia.planetas`. Usa imágenes cuadradas para que no se vean cortadas.
- **Fondos** (portada, tesoro, cartas y cierre): se definen en `estilos.css`. Busca `url("imagenes/...")` y reemplaza el nombre del archivo.
- **Galaxia:** se dibuja con código en `app.js` (galaxia espiral rosada, cielo, órbitas, constelaciones). Los textos de planetas, estrellas y signos (Géminis y Escorpio) están en `galaxia` dentro de `datos.js`.
- **Escena del tesoro:** es una sola imagen, `imagenes/escena-tesoro.jpg`, montada con `herramientas/crear-escena-tesoro.py` (Python + Pillow). Si mueves algo dentro de la imagen, ajusta también las zonas en `initTesoro` de `app.js` (están en % de la imagen).
- Si agregas una imagen descargada, anota su autor, licencia y enlace en `creditos.js` (aparece sola en la lista de la página).

## Notas
- Dos fotos (`IMG_20261117_134408_356.jpg` y `_429.jpg`) son en realidad formato HEIC y no se pueden mostrar en el navegador; no están incluidas. Si las conviertes a JPG, puedes añadirlas.
- Los videos grandes (cientos de MB) no se incluyeron para que la página no pese demasiado.
- Para mostrársela en otro equipo, copia la carpeta `pagina-heidi` completa (por ejemplo en una USB o en un .zip). En celular, abrir archivos locales depende del navegador; lo más seguro es abrirla en una computadora.

## Publicarla en GitHub Pages
1. Crea un repositorio nuevo en GitHub (por ejemplo `para-heidi`), **sin** README.
2. En VS Code abre esta carpeta y, en la terminal, conecta y sube:
   ```
   git remote add origin https://github.com/TU-USUARIO/para-heidi.git
   git push -u origin main
   ```
3. En GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main / (root) → Save**.
4. En uno o dos minutos la página queda en `https://TU-USUARIO.github.io/para-heidi/`.

Para cambiar algo después: edita, luego `git add -A`, `git commit -m "cambios"` y `git push`. La página se actualiza sola.

Importante:
- Un sitio de GitHub Pages es público: cualquiera con el enlace ve las fotos y videos. La página pide a los buscadores no indexarla, pero eso no la vuelve privada.
- En un repositorio público también se pueden leer todos los textos (cartas, respuestas del quiz, mensajes).
- La canción (`musica/harvey-hers.mp3`) se sube con la página. Tiene derechos de autor: si GitHub pidiera retirarla, bórrala del repositorio y la página tocará la cajita musical.
