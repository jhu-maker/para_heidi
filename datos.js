/* =====================================================================
   DATOS DE LA PÁGINA DE HEIDI
   ---------------------------------------------------------------------
   Aquí está TODO lo personal: textos, fotos, preguntas y cartas.
   Puedes editar este archivo con el Bloc de notas o VS Code.
   Reglas sencillas:
     - Escribe siempre entre comillas "así".
     - No borres las comas que separan los elementos.
   ===================================================================== */

window.DATOS = {

  /* ---------- 1. Datos básicos ---------- */
  nombre: "Heidi",

  // Cómo firmas las cartas y el cierre.
  firma: "Jhuni",

  // Día (y hora) en que se hicieron novios oficialmente: "AAAA-MM-DD" o "AAAA-MM-DDTHH:MM".
  // La bienvenida muestra un contador de días juntos.
  fechaInicio: "2026-10-30T01:53",

  // Mientras esté en true, aparece un aviso SOLO PARA TI arriba de la página
  // con lo que falta completar. Cuando termines, cámbialo a false.
  mostrarAvisos: false,

  // Música: "Harvey" de Her's, en la carpeta musica. Solo suena al pulsar el botón.
  // Si el archivo falta, el botón toca una melodía suave de cajita musical.
  cancion: "musica/harvey-hers.mp3",

  /* ---------- 2. Bienvenida ---------- */
  bienvenida: {
    saludo: "Hola, mi amor",
    mensaje: "Hice este pequeño mundo solo para ti. Tiene sol, mar, peonías, perritos y muchas estrellas, porque así me haces sentir: como un día de playa que no quiero que termine. Recórrelo despacito; cada parte que completes abre una sorpresa nueva.",
  },

  /* ---------- 3. Nuestra historia (línea de tiempo) ----------
     Las fechas salen de las fotos. "foto" es el nombre del archivo en /fotos. */
  // Cómo se conocieron (aparece primero en la línea de tiempo).
  comoNosConocimos: "Nos conocimos en la clase de habilidades blandas, como compañeros. Y el 30 de octubre de 2026, a la 1:53 de la madrugada, nos hicimos novios oficialmente.",
  capitulos: [
    {
      mes: "Septiembre",
      titulo: "Locuras, risas y un día de río",
      texto: "Septiembre fue de poses ridículas en plena pista, lentes de sol dentro de casa y selfies de \"mejores amigos\". Y también de ese día en el río, contigo en el agua, que es donde más brillas.",
      fotos: ["IMG_20260910_215523.jpg", "IMG_20260921_161538.jpg", "IMG-20260923-WA0059.jpg", "IMG_20260930_211946.jpg"],
    },
    {
      mes: "Octubre",
      titulo: "Las rosas rosadas",
      texto: "Octubre se pintó de rosado: un ramo enorme entre tus manos y tú mirándolo como si fuera lo más bonito del mundo. Para mí lo más bonito eras tú.",
      fotos: ["IMG-20261026-WA0060.jpg", "IMG_20261026_104924.jpg", "IMG_20261026_151846_752.jpg", "IMG_20261008_155644_edit_139861102669770.jpg"],
    },
    {
      mes: "Noviembre",
      titulo: "Abrazos y noches de antojos",
      texto: "Noviembre fue de abrazos largos, corazones hechos con las manos y una noche de antojos con frappé de chocolate. Las cosas simples contigo se vuelven mis favoritas.",
      fotos: ["IMG-20261104-WA0046.jpg", "IMG_20261116_223720.jpg", "Screenshot_20261105_161034559_edit_68129.jpg", "IMG-20261121-WA0055.jpg"],
    },
    {
      mes: "Diciembre",
      titulo: "Nuestro infinito y paseos",
      texto: "Diciembre llegó con un símbolo de infinito hecho con nuestras manos en plena conferencia, selfies en el auditorio, un paseo entre árboles, flores y animalitos, caminatas de noche y una flor amarilla como un pedacito de sol.",
      fotos: ["IMG_20261202_110818.jpg", "IMG_20261203_112718.jpg", "IMG_20261213_105503.jpg", "IMG_20261214_185349_edit_162967914675956.jpg"],
    },
  ],

  /* ---------- 4. Galería ----------
     Para añadir una foto: cópiala a la carpeta "fotos" y agrega una línea como:
       { archivo: "mi-foto.jpg", mes: "dic", texto: "Lo que quieras decir" },
     mes puede ser: "sep", "oct", "nov", "dic" o "mas" (sin fecha / otras).
     La miniatura (carpeta fotos/mini) es opcional. */
  fotos: [
    { archivo: "IMG_20260910_215523.jpg", mes: "sep", texto: "Tirada en la pista como si nada. Así de libre te quiero ver siempre." },
    { archivo: "IMG-20260910-WA0051.jpg", mes: "sep", texto: "Y yo con la misma pose, obvio." },
    { archivo: "IMG-20260916-WA0014.jpg", mes: "sep", texto: "Un día de fiesta, bandas y globos verdes." },
    { archivo: "IMG_20260917_111201.jpg", mes: "sep", texto: "Esa mirada medio dormida que me derrite." },
    { archivo: "IMG_20260918_213115_437.jpg", mes: "sep", texto: "Escondida entre las sábanas, igual de linda." },
    { archivo: "IMG_20260921_161537_2.jpg", mes: "sep", texto: "El día del río." },
    { archivo: "IMG_20260921_161538.jpg", mes: "sep", texto: "Tú y el agua: mi combinación favorita." },
    { archivo: "IMG-20260923-WA0057.jpg", mes: "sep", texto: "Yo en el piso y tú posando como estrella. Justo." },
    { archivo: "IMG-20260923-WA0058.jpg", mes: "sep", texto: "Lentes de sol bajo techo: el equipo más cool." },
    { archivo: "IMG-20260923-WA0059.jpg", mes: "sep", texto: "Sesión de fotos oficial." },
    { archivo: "IMG-20260923-WA0063.jpg", mes: "sep", texto: "Poses que nadie entiende, pero nosotros sí." },
    { archivo: "IMG-20260924-WA0056.jpg", mes: "sep", texto: "Amor y paz para la cámara." },
    { archivo: "IMG_20260927_205951.jpg", mes: "sep", texto: "\"Mejores amigos\"... y mucho más." },
    { archivo: "IMG_20260929_223133.jpg", mes: "sep", texto: "Un corazón con las manos, para ti." },
    { archivo: "IMG_20260930_211946.jpg", mes: "sep", texto: "Cachetes juntitos." },
    { archivo: "IMG_20261008_155644_edit_139861102669770.jpg", mes: "oct", texto: "Entre piedras y naturaleza, tan tranquila." },
    { archivo: "IMG-20261026-WA0060.jpg", mes: "oct", texto: "Tú y un ramo rosado. No sé cuál es más bonito (sí sé: tú)." },
    { archivo: "IMG-20261026-WA0061.jpg", mes: "oct", texto: "Mirándolo con esa ternura tuya." },
    { archivo: "IMG-20261026-WA0062.jpg", mes: "oct", texto: "Rosas rosadas, tu color." },
    { archivo: "IMG_20261026_104918.jpg", mes: "oct", texto: "Abrazando tus flores." },
    { archivo: "IMG_20261026_104924.jpg", mes: "oct", texto: "Contando pétalos, contando razones." },
    { archivo: "IMG_20261026_151836_637_edit_34350910158.jpg", mes: "oct", texto: "El mismo ramo, la misma sonrisa." },
    { archivo: "IMG_20261026_151846_752.jpg", mes: "oct", texto: "Luz cálida y rosas." },
    { archivo: "462660e687d4fa2fa9c2c7e8703df957_0_edit_.jpg", mes: "oct", texto: "Un ramo rosado frente al espejo." },
    { archivo: "IMG-20261104-WA0046.jpg", mes: "nov", texto: "Abrazos que no quiero que terminen." },
    { archivo: "Screenshot_20261105_161034559_edit_68129.jpg", mes: "nov", texto: "Un corazón, aunque sea de noche." },
    { archivo: "IMG_20261116_223720.jpg", mes: "nov", texto: "Noche de antojos." },
    { archivo: "IMG_20261116_223651.jpg", mes: "nov", texto: "Frappé de chocolate con crema." },
    { archivo: "IMG_20261116_224347.jpg", mes: "nov", texto: "Papitas para compartir." },
    { archivo: "IMG-20261121-WA0055.jpg", mes: "nov", texto: "Un gatito curioso." },
    { archivo: "IMG_20261202_110818.jpg", mes: "dic", texto: "Nuestro infinito, hecho con las manos en plena conferencia." },
    { archivo: "IMG_20261203_112708.jpg", mes: "dic", texto: "Pensativos en el auditorio." },
    { archivo: "IMG_20261203_112718.jpg", mes: "dic", texto: "Amor y paz." },
    { archivo: "IMG_20261207_123120.jpg", mes: "dic", texto: "Otra selfie juntos." },
    { archivo: "IMG_20261213_092657.jpg", mes: "dic", texto: "Una flor rosada en el camino." },
    { archivo: "IMG_20261213_100846.jpg", mes: "dic", texto: "Paseo entre árboles." },
    { archivo: "IMG_20261213_103719.jpg", mes: "dic", texto: "Un amiguito peludo." },
    { archivo: "IMG_20261213_105503.jpg", mes: "dic", texto: "Tú mirando al monito." },
    { archivo: "IMG_20261214_185339.jpg", mes: "dic", texto: "Caminata de noche." },
    { archivo: "IMG_20261214_185349_edit_162967914675956.jpg", mes: "dic", texto: "Esa sonrisa, de día o de noche." },
    { archivo: "IMG_20261219_013050.jpg", mes: "dic", texto: "Flores que salen hasta en la pared." },
    { archivo: "IMG_20261219_013523.jpg", mes: "dic", texto: "Una flor amarilla, como un pedacito de sol." },
    { archivo: "IMG_20261219_014017.jpg", mes: "dic", texto: "Esta es para ti." },
    { archivo: "IMG_20261219_024802.jpg", mes: "dic", texto: "El gatito de la moto." },
    { archivo: "609ad7b5415a4ad21855c9f8c812922a_0.jpg", mes: "mas", texto: "Medio dormida y perfecta." },
    { archivo: "9cef642157b64e0ba6f2f5cf75ce854f.jpg", mes: "mas", texto: "YES!" },
    { archivo: "b5b239d8ad75bd83437906d8584bdcdd_0.jpg", mes: "mas", texto: "Con tu osito." },
    { archivo: "b84f8ec93ef6cf076dfd20ba3f394595_0.jpg", mes: "mas", texto: "Modo reproductor de recuerdos." },
    { archivo: "d28e58313880bd14d9e81eb247e00c75_0.jpg", mes: "mas", texto: "Zapatillas blancas y negras, siempre juntas." },
  ],

  /* Videos cortos (carpeta "videos"). Puedes cambiar los textos. */
  videos: [
    { archivo: "2026-09-17-075522545.mp4", texto: "17 de septiembre" },
    { archivo: "2026-09-17-100150459.mp4", texto: "17 de septiembre, otro ratito" },
    { archivo: "VID-20261026-WA0063.mp4", texto: "26 de octubre" },
    { archivo: "VID-20261026-WA0064.mp4", texto: "26 de octubre" },
    { archivo: "VID_20261026_131626_555.mp4", texto: "26 de octubre" },
    { archivo: "lv_7413717239980887352_20261029120316.mp4", texto: "29 de octubre" },
  ],

  /* ---------- 5. Quiz sobre nosotros ----------
     "correcta" es el número de la opción correcta, empezando en 0.
     Usa "todas: true" si cualquier respuesta vale.
     "img" es la imagen que acompaña la pregunta (puede ser una foto tuya de /fotos)
     y "alt" su descripción para lectores de pantalla. */
  quiz: [
    { img: "imagenes/aguaje.jpg", alt: "Frutos de aguaje con su cáscara de escamas rojizas",
      p: "¿Cuál es la fruta que más le gusta a Heidi?", o: ["Camu camu", "Aguaje", "Mango", "Cocona"], correcta: 1,
      bien: "¡Aguaje! Algún día te compro una montaña entera.", mal: "Casi... es el aguaje." },
    { img: "imagenes/tacacho-con-cecina.jpg", alt: "Plato de tacacho con cecina y chorizo",
      p: "Si Heidi pudiera pedir un plato ahora mismo, ¿cuál sería?", o: ["Juane", "Ceviche", "Tacacho con cecina", "Lomo saltado"], correcta: 2,
      bien: "Tacacho con cecina, obvio. Te debo uno.", mal: "¡Tacacho con cecina, mi amor!" },
    { img: "imagenes/peonia-pink-delight.jpg", alt: "Una peonía rosada abierta",
      p: "¿Cuál es su flor favorita?", o: ["Girasol", "Peonía", "Tulipán", "Orquídea"], correcta: 1,
      bien: "Peonías: suaves, rosadas y preciosas, como tú.", mal: "Son las peonías." },
    { img: "imagenes/fondo-mar-rosado.jpg", alt: "Mar en calma bajo un cielo celeste, blanco y rosado",
      p: "¿Cuáles son los colores favoritos de Heidi?", o: ["Celeste, blanco y rosado", "Negro y rojo", "Verde y amarillo", "Morado y dorado"], correcta: 0,
      bien: "Por eso toda esta página es celeste, blanca y rosada.", mal: "Celeste, blanco y rosado (mira la página 😉)." },
    { img: "imagenes/perro-nadando.jpg", alt: "Un perrito nadando feliz en el agua",
      p: "¿Dónde es más feliz Heidi?", o: ["En el tráfico", "Nadando en el agua, bajo el sol", "Haciendo tareas", "En una fila del banco"], correcta: 1,
      bien: "En el agua y bajo el sol. Ahí te ves radiante.", mal: "Nadando bajo el sol, ¡claro!" },
    { img: "fotos/IMG-20261026-WA0062.jpg", alt: "Nuestro ramo de rosas rosadas de octubre",
      p: "¿De qué color era el gran ramo de nuestras fotos de octubre?", o: ["Rojo", "Blanco", "Rosado", "Amarillo"], correcta: 2,
      bien: "Rosado, como tus mejillas cuando te digo cosas bonitas.", mal: "Era rosado." },
    { img: "fotos/IMG_20261202_110818.jpg", alt: "Nuestros dedos formando juntos el símbolo del infinito",
      p: "En una conferencia de diciembre, ¿qué símbolo hicimos juntos con las manos?", o: ["Un corazón", "El infinito", "Una estrella", "Amor y paz"], correcta: 1,
      bien: "El infinito. Porque lo nuestro no tiene final.", mal: "¡Fue el infinito! Lo hicimos en plena conferencia." },
    { img: "fotos/IMG_20261219_024802.jpg", alt: "El gatito blanco sentado sobre una moto",
      p: "¿Qué animalito blanco encontramos de noche sentado sobre una moto?", o: ["Un perrito", "Un conejo", "Un gatito", "Una paloma"], correcta: 2,
      bien: "Un gatito muy elegante.", mal: "Era un gatito (aunque sé que prefieres a los perritos)." },
    { img: "fotos/IMG_20261116_223651.jpg", alt: "La bebida de nuestra noche de antojos",
      p: "¿Qué bebida helada aparece en nuestra noche de antojos?", o: ["Frappé de chocolate", "Chicha morada", "Limonada", "Té helado"], correcta: 0,
      bien: "Frappé de chocolate con crema. Repetimos cuando quieras.", mal: "Fue un frappé de chocolate." },
    { img: "imagenes/nebulosa-laguna.jpg", alt: "Una nebulosa rosada llena de estrellas",
      p: "¿Qué signos somos?", o: ["Leo y Tauro", "Géminis y Escorpio", "Aries y Piscis", "Libra y Virgo"], correcta: 1,
      bien: "Géminis (yo) y Escorpio (tú): aire y agua. Juntos hacemos olas.", mal: "Somos Géminis y Escorpio: yo aire, tú agua." },
    { img: "fotos/IMG_20260930_211946.jpg", alt: "Nosotros dos, cachete con cachete",
      p: "Última: ¿quién te ama muchísimo?", o: ["Yo", "Yo", "Yo, con todo mi corazón"], todas: true,
      bien: "Correcto. Siempre será correcto." },
  ],

  /* ---------- 6. Tarjetas (juego de parejas) ---------- */
  tarjetas: [
    { icono: "sol", img: "imagenes/circulos/sol.jpg", alt: "El Sol brillando", mensaje: "Eres mi sol: cuando apareces, todo se ve más claro y más cálido." },
    { icono: "ola", img: "imagenes/circulos/playa.jpg", alt: "Una playa con palmera y mar en calma", mensaje: "Contigo me siento como flotando en el mar: tranquilo y feliz." },
    { icono: "perro", img: "imagenes/circulos/perro-olas.jpg", alt: "Un perrito feliz entre las olas", mensaje: "Te quiero con la lealtad y la emoción de un perrito cuando te ve llegar." },
    { icono: "peonia", img: "imagenes/circulos/peonia.jpg", alt: "Una peonía rosada", mensaje: "Si pudiera, te regalaría un jardín entero de peonías cada semana." },
    { icono: "aguaje", img: "imagenes/circulos/aguaje.jpg", alt: "Frutos de aguaje", mensaje: "Eres más dulce que el aguaje más rico del mercado." },
    { icono: "corazon", img: "imagenes/circulos/cielo-rosado.jpg", alt: "Cielo rosado y celeste sobre el mar", mensaje: "Mi corazón tiene tu nombre escrito en celeste, blanco y rosado." },
  ],

  /* ---------- 7. Galaxia ---------- */
  galaxia: {
    planetas: [
      { id: "sol", img: "imagenes/circulos/sol.jpg", alt: "El Sol, una esfera de fuego naranja",
        nombre: "La estrella Sol", mensaje: "Este es el centro de mi universo. Brilla como tú cuando sales a la playa: con calor, luz y una sonrisa que contagia." },
      { id: "mar", img: "imagenes/circulos/tierra.jpg", alt: "Un planeta azul cubierto de mar y nubes",
        nombre: "Planeta Mar Celeste", mensaje: "Un planeta cubierto de agua, para que nunca te falte un lugar donde nadar. Aquí las olas siempre llegan suaves." },
      { id: "peonia", img: "imagenes/circulos/peonia.jpg", alt: "Planeta hecho de una peonía rosada",
        nombre: "Planeta Peonía", mensaje: "Sus anillos son pétalos rosados. Cada vez que gira, florece un \"te amo\" nuevo." },
      { id: "patitas", img: "imagenes/circulos/cachorro.jpg", alt: "Un cachorrito jugando en el mar",
        nombre: "Planeta Patitas", mensaje: "Habitado por perritos que mueven la cola todo el día. Todos te conocen y todos quieren que los acaricies." },
      { id: "aguaje", img: "imagenes/circulos/aguaje.jpg", alt: "Luna de frutos de aguaje",
        nombre: "Luna de Aguaje", mensaje: "Una luna dulce, con escamitas, que sabe a tarde amazónica. Para que nunca te falte tu fruta favorita." },
      { id: "tacacho", img: "imagenes/circulos/tacacho.jpg", alt: "Tacacho con cecina",
        nombre: "Asteroide Tacacho", mensaje: "Pequeño, redondito y crujiente, viene acompañado de su lunita de cecina. Un desayuno espacial solo para ti." },
    ],
    estrellas: [
      "Cada estrella de aquí es un momento contigo.",
      "Te pensé hoy. Y ayer. Y mañana también.",
      "Tu risa es mi canción favorita.",
      "Contigo hasta la noche más oscura tiene luz.",
      "Gracias por elegirme.",
      "Me encantas, en todas tus versiones.",
      "Mi lugar seguro eres tú.",
      "Ojalá todas las noches terminen hablando contigo.",
    ],
    final: "Y si unes todas las estrellas... forman un corazón. El mío, que es tuyo.",
    // Nuestros signos: aparecen como constelaciones en el cielo de la galaxia.
    signos: [
      { id: "geminis", nombre: "Géminis", quien: "Jhuni", elemento: "aire",
        mensaje: "Este soy yo: Géminis, signo de aire. Curioso, conversador y con mil ideas por minuto. Pero todas mis ideas, al final, terminan en ti." },
      { id: "escorpio", nombre: "Escorpio", quien: "Heidi", elemento: "agua",
        mensaje: "Esta eres tú: Escorpio, signo de agua. Intensa, leal y profunda, como el mar que tanto te gusta. Con razón me enamoré de ti." },
    ],
    signosJuntos: "Aire y agua: dicen que juntos hacen olas. Nosotros, además, hacemos un infinito.",
  },

  /* ---------- 8. Búsqueda del tesoro ---------- */
  tesoro: {
    pistas: [
      { objetivo: "sol", texto: "Pista 1: Empieza donde nace la luz que tanto te gusta, esa que te calienta la piel en la playa." },
      { objetivo: "mar", texto: "Pista 2: Ahora ve donde te gusta flotar y nadar. La siguiente pista está entre las olas." },
      { objetivo: "perro", texto: "Pista 3: Alguien de cuatro patitas está cuidando la siguiente pista. Salúdalo." },
      { objetivo: "peonia", texto: "Pista 4: Busca tu flor favorita, la que se abre como tu sonrisa." },
      { objetivo: "x", texto: "Última pista: el tesoro está enterrado en la arena, junto al castillo. Busca la X." },
    ],
    pistasCalor: ["Frío, frío...", "Mmm, por ahí no es.", "Tibio... sigue buscando.", "Casi, mira con calma."],
    premio: "¡Encontraste el tesoro! Vale por un día de playa, sol y mar conmigo, con todo el aguaje que quieras y un tacacho con cecina al final. Válido para siempre.",
  },

  /* ---------- 9. Razones por las que te amo ---------- */
  razones: [
    "Porque cuando estás en el agua sonríes de una forma que no veo en ningún otro lugar.",
    "Porque te atreves a hacer poses ridículas conmigo en plena pista.",
    "Porque miraste ese ramo rosado como si fuera un tesoro.",
    "Porque tus abrazos son mi lugar favorito.",
    "Porque haces que hasta una noche de antojos sea especial.",
    "Porque hasta en una conferencia hicimos juntos el símbolo del infinito.",
    "Porque tus colores favoritos son tan suaves como tú.",
    "Porque te emocionas con los animalitos que encontramos.",
    "Porque te ves preciosa recién despierta (aunque no me creas).",
    "Porque contigo puedo ser yo, sin filtro.",
    "Porque me haces reír cuando más lo necesito.",
    "Porque cada foto contigo se vuelve mi favorita.",
    "Porque iluminas cualquier lugar, como el sol que tanto te gusta.",
    "Porque me escuchas de verdad.",
    "Porque eres dulce como el aguaje y fuerte como tú sola.",
    "Porque quiero seguir llenando esta galería contigo.",
    "Porque eres tú. Y no hace falta más razón.",
  ],

  /* Mensajes para cada momento ("Ábrelo cuando..."). En la etapa de Razones
     Heidi elige el momento y saca un mensaje del frasco. Puedes cambiarlos o añadir más. */
  momentos: [
    { titulo: "Para cuando quieras sentir cuánto te amo", corto: "Sentir mi amor", mensajes: [
      "Te amo más de lo que sé decir, y eso que hice toda una página para intentarlo.",
      "Si el amor se midiera en aguajes, ya no cabrían en ningún mercado.",
      "Te elijo hoy, y mañana también te voy a elegir.",
      "Desde aquella madrugada del 30 de octubre, a la 1:53, cada día contigo cuenta más.",
      "Me gustas cuando ríes, cuando piensas, cuando hablas sin parar y cuando te quedas callada.",
      "Eres mi persona favorita en todo el universo, y ya revisé toda la galaxia.",
      "Hicimos el símbolo del infinito con las manos. Yo lo dije en serio.",
      "No necesito un día especial para amarte: tú haces especial cualquier día.",
      "Me encanta cómo se ve el mundo cuando lo miro a tu lado.",
      "Te amo en celeste, en blanco y, sobre todo, en rosado.",
      "Cada vez que pienso en mi futuro, apareces tú.",
      "Mi corazón te reconoció antes de que yo me diera cuenta.",
      "Contigo aprendí que el amor también es calma.",
      "Si pudiera regalarte algo, sería verte con mis ojos: entenderías por qué te amo tanto.",
      "Te amo con todo lo que soy y con todo lo que voy a ser.",
      "Eres mi casualidad favorita: de compañeros de clase a lo más importante de mi vida.",
      "Amo tu voz, tu risa y hasta tus silencios.",
      "Me haces querer ser mejor, sin pedírmelo.",
      "Eres la respuesta más bonita a preguntas que ni sabía que tenía.",
      "Te amo. Así, simple. Y así, enorme.",
    ] },
    { titulo: "Para cuando me extrañes", corto: "Me extrañas", mensajes: [
      "Yo también te estoy extrañando, justo ahora. Seguro.",
      "Cierra los ojos un segundo: ese abrazo que imaginas es mío y te lo debo en persona.",
      "La distancia es solo un rato. Lo nuestro es para siempre.",
      "Mira nuestras fotos en la galería: todo eso fue real y va a seguir pasando.",
      "Escríbeme. Aunque sea un \"te extraño\". Me alegra el día entero.",
      "Cada minuto lejos de ti es un minuto menos para volver a verte.",
      "Pon nuestra canción y piensa que la estoy escuchando contigo.",
      "Te guardo un abrazo largo, de esos que no se sueltan rápido.",
      "Si miras el cielo de noche, piensa que alguna estrella también me está mirando a mí.",
      "Extrañarte es la prueba de lo bonito que es estar contigo.",
      "Estoy más cerca de lo que parece: vivo en tu corazón y tú en el mío.",
      "Cuando nos veamos, prometo no soltarte la mano en un buen rato.",
      "Mientras tanto, abre otra carta de esta página. Las escribí pensando en momentos así.",
      "Te extraño en las cosas simples: en una risa, en un antojo, en una foto.",
      "Cuenta hasta tres y llámame. Yo contesto.",
    ] },
    { titulo: "Para cuando estés triste", corto: "Estás triste", mensajes: [
      "No tienes que estar bien todo el tiempo. Aquí estoy, igual.",
      "Llora si lo necesitas. Después te abrazo hasta que pase.",
      "Este día malo no dice nada de lo increíble que eres.",
      "Las nubes pasan. Tú eres el sol, aunque hoy esté escondido.",
      "Cuéntame qué pasa. No para arreglarlo todo, sino para acompañarte.",
      "Tu tristeza también me importa. Toda tú me importas.",
      "Respira hondo. Una vez más. Estoy contigo.",
      "Mañana puede ser un día de playa, de sol y de agua. Te lo prometo.",
      "Eres más fuerte de lo que te sientes ahora mismo.",
      "Si quieres, no hablamos de nada: solo me quedo a tu lado.",
      "Te mando un perrito imaginario que mueve la cola solo para ti.",
      "Que estés triste no te hace menos linda ni menos amada.",
      "Pide lo que necesites: un abrazo, un tacacho, silencio o compañía.",
      "Todo lo que sientes es válido, y tú eres muy valiosa.",
      "Hoy toca cuidarte. Y si me dejas, te cuido yo también.",
    ] },
    { titulo: "Para cuando estés molesta conmigo", corto: "Estás molesta", mensajes: [
      "Sé que estás molesta. Igual te amo, y quiero entenderte.",
      "Si me equivoqué, dímelo. Quiero hacerlo mejor contigo.",
      "Podemos estar en desacuerdo y seguir siendo un equipo.",
      "Tómate tu tiempo. Aquí estaré cuando quieras hablar.",
      "Ninguna pelea vale más que nosotros.",
      "Algo aprendimos en habilidades blandas: escuchar primero. Te escucho.",
      "Aunque frunzas el ceño, sigues siendo la más bonita.",
      "No quiero ganar la discusión. Quiero que estemos bien.",
      "Lo que te molesta me importa, porque tú me importas.",
      "Cuando estés lista, te debo un abrazo de reconciliación.",
      "Somos aire y agua, Géminis y Escorpio: a veces hacemos olas, pero siempre volvemos a la calma.",
      "Gracias por decirme lo que sientes en vez de guardártelo.",
    ] },
    { titulo: "Para cuando estés cansada o estresada", corto: "Cansada o estresada", mensajes: [
      "Para un ratito. Lo que falta también puede esperar cinco minutos.",
      "Estás haciendo lo mejor que puedes, y eso es suficiente.",
      "Toma agua, respira y estira los brazos. Te lo pide alguien que te ama.",
      "No tienes que poder con todo hoy.",
      "Imagina el mar en calma: así de tranquila quiero que estés.",
      "Eres capaz, aunque el cansancio te diga lo contrario.",
      "Si puedo ayudarte en algo, dime. Lo que sea.",
      "Un paso a la vez. Yo te acompaño en cada uno.",
      "Te mereces un descanso, un abrazo y un frappé de chocolate.",
      "Mírate con la misma ternura con la que yo te miro.",
      "Cuando termines, celébrate. Yo te voy a aplaudir.",
      "El estrés pasa, y tú sigues siendo increíble.",
    ] },
    { titulo: "Para cuando dudes de ti", corto: "Dudas de ti", mensajes: [
      "Si dudas de ti, préstame mis ojos un rato: lo que veo es maravilloso.",
      "Eres inteligente, valiente y mucho más capaz de lo que crees.",
      "No necesitas ser perfecta para ser increíble.",
      "Ya superaste días difíciles antes. Este también lo vas a superar.",
      "Tu forma de ser es exactamente lo que me enamoró.",
      "Eres suficiente. Siempre lo fuiste.",
      "Cree en ti la mitad de lo que yo creo en ti, y nada te va a detener.",
      "Brillas incluso cuando no te das cuenta.",
      "Tus sueños valen la pena. Tú vales la pena.",
      "Escorpio: intensa, leal y valiente. Así eres, no lo olvides.",
    ] },
    { titulo: "Para cuando no puedas dormir", corto: "No puedes dormir", mensajes: [
      "Cierra los ojos e imagina el sonido de las olas. Yo estoy en la orilla.",
      "Respira lento: inhala contando hasta cuatro y suelta contando hasta seis. Otra vez.",
      "Piensa en algo bonito: una peonía abriéndose, un perrito dormido, el sol en tu piel.",
      "Mañana también voy a estar aquí. Puedes descansar tranquila.",
      "Si estás despierta, que sea pensando en lo mucho que te quiero.",
      "Pon nuestra canción bajito y deja que te arrulle.",
      "Cuenta estrellas en nuestra galaxia hasta que te gane el sueño.",
      "Buenas noches, mi amor. Que sueñes bonito y, si puedes, conmigo.",
    ] },
    { titulo: "Para cuando estés feliz", corto: "Estás feliz", mensajes: [
      "Tu felicidad es mi parte favorita del día.",
      "Guarda este momento: te ves preciosa cuando eres feliz.",
      "Me encanta verte así. Cuéntamelo todo.",
      "Celebremos: tú eliges, playa, aguaje o tacacho.",
      "Ojalá todos tus días tengan esta luz.",
      "Tu sonrisa ilumina más que el sol que tanto te gusta.",
      "Que nada te quite esa alegría. Te la mereces toda.",
      "Si eres feliz, yo también. Así de fácil.",
    ] },
  ],

  /* ---------- 10. Cartas (se abren una por una) ---------- */
  cartas: [
    {
      sobre: "Ábrela primero",
      texto: "Mi amor:\n\nSi estás leyendo esto, ya recorriste un buen pedazo de este pequeño mundo que hice para ti. Quería regalarte algo que pudieras abrir cuando quieras, un lugar donde guardar nuestras fotos, nuestras locuras y todo lo que siento por ti.\n\nGracias por cada risa, cada foto y cada abrazo. Gracias por ser tú.",
    },
    {
      sobre: "Para cuando me extrañes",
      texto: "Heidi:\n\nCuando me extrañes, mira la galería. Ahí estamos tirados en la pista, con lentes de sol dentro de casa, con un ramo de rosas y con un gatito sobre una moto. Todo eso es real y es nuestro.\n\nY recuerda que, aunque no esté a tu lado en ese momento, te estoy pensando.",
    },
    {
      sobre: "Para un día de sol",
      texto: "Mi sol:\n\nEste sobre es para un día bonito, de esos que te gustan: cielo celeste, sol fuerte y ganas de nadar. Ese día quiero estar contigo, verte meterte al agua y esperarte en la orilla con algo rico para comer.\n\nTe prometo muchos días así.",
    },
    {
      sobre: "La última",
      texto: "Mi amor:\n\nNo sé escribir tan bonito como quisiera, pero sí sé lo que siento: te amo. Te amo en tus días buenos y en los difíciles, cuando te ríes y cuando estás medio dormida.\n\nQuiero seguir sumando capítulos a nuestra historia, fotos a esta galería y estrellas a nuestra galaxia.\n\nSiempre tuyo.",
    },
  ],

  /* ---------- 11. Cierre ---------- */
  cierre: {
    titulo: "Y esto es solo el comienzo",
    mensaje: "Gracias por recorrer conmigo este pequeño mundo, Heidi. Cada etapa fue un pedacito de lo que siento por ti. Lo que viene lo vamos a escribir juntos: más playas, más sol, más peonías, más perritos y más fotos. Te amo.",
    fotos: ["IMG_20260930_211946.jpg", "IMG-20261026-WA0061.jpg", "IMG_20261203_112718.jpg", "IMG_20261214_185349_edit_162967914675956.jpg"],
  },
};
