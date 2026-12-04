// =====================================================================
//  CONTENIDO DEL CALENDARIO — edita solo este archivo
// =====================================================================
//  Campos de cada día:
//    titulo   → título de la postal
//    emoji    → se ve en la esfera al abrirla y en la postal (si no hay imagen)
//    imagen   → (opcional) foto, p. ej. "img/dia4.jpg"
//    regalo   → (opcional) etiqueta pequeña sobre el título
//    mensaje  → texto. Separa párrafos con una línea en blanco.
//    vale     → (opcional) se muestra como un ticket canjeable
//    enlace   → (opcional) { texto: "...", url: "https://..." }
//
//  Lo que va entre [CORCHETES] es para que tú lo completes o lo borres.
// =====================================================================

const CALENDARIO = {
  nombre: "Karlita",
  anio: 2026,
  subtitulo: "Cada día de diciembre se enciende una esfera nueva. Ábrela y descubre lo que guarda.",
  firma: "Un árbol entero, decorado solo para ti 💙",

  dias: {
    // ---------------- Semana 1: semana de finales (1–5) ----------------
    1: {
      titulo: "Bienvenida a tu árbol",
      emoji: "🎄",
      mensaje: `¡Hola, Karlita!

Ya que te encanta la Navidad, pensé que merecías una cuenta regresiva de verdad. Este árbol es tuyo. Cada día de diciembre se enciende una esfera nueva y dentro hay algo para ti. A veces un detalle, a veces un plan, a veces solo unas palabras.

Sé que diciembre empieza con semana de finales, así que las primeras esferas van a ser tu equipo de apoyo. Tú concéntrate en los exámenes; de lo demás se encarga el árbol.

La única regla es abrir una esfera por día, sin hacer trampa. Y sí, lo hice yo. Y no, esta vez no estoy mintiendo 😌`,
    },
    2: {
      titulo: "Día de Tributario (y Penal)",
      emoji: "🥔",
      regalo: "Este trae regalo",
      mensaje: `Hoy es el día de Tributario y Penal, así que esta esfera tiene dos versiones.

Si la abres antes del examen, respira. Sabes más de lo que crees, eres increíble, brillante y ya estudiaste lo que había que estudiar. Lo vas a hacer excelente, tranquila, igual te voy a alentar durante todo el examen.

Si la abres después, ya pasó. Salga como salga, este examen no define lo que vales ni todo lo que te has esforzado. Hoy ya no se piensa más en eso, estoy orgulloso de todo el esfuerzo que pusiste.

Para cerrar el día, unas papitas. Las papitas nunca son mal plan.`,
    },
    3: {
      titulo: "Hoy toca Laboral",
      emoji: "🍫",
      regalo: "Este trae regalo",
      mensaje: `Sé que Laboral es el curso en el que más nota necesitas. Por eso hoy te toca combustible de primera, unas pastillas de chocolate de La Ibérica.

Te has preparado para esto. Has puesto horas, esfuerzo y paciencia, y eso se nota. Confía en todo lo que ya sabes.

Mucha suerte hoy. Vas a hacerlo muy muy bien 💙`,
  },
    4: {
      titulo: "Te acuerdas cuando hablamos de Haikyuu?",
      emoji: "🏐",
      mensaje: `Hoy solo te quedan dos exámenes. Dos. Ya estás a nada de la meta.

Alguna vez te has dado cuenta de que en la cancha pareces sacada de Haikyuu? Por más alto que esté, igual llegas y literalmente sales a volar en cada salto. La verdad es que impresiona bastante verte jugar así (y distrae un poco, también). Hoy toca lo mismo, dos saltos más y eres libre.

Respira, concéntrate y a darle. Tú puedes con estos dos.

Y cuando termine todo, toca partido para relajar y soltar el estrés. Ya fui a dos, así que avísame cuando sea el tercero… que nunca está de más una buena excusa para ir a verte 🏐`,
      
      vale: "Vale por ir a alentarte en tu próximo partido (esta vez con permiso oficial)",
    },
    5: {
      titulo: "Semana de finales superada",
      emoji: "🐶",
      regalo: "Para Akira",
      mensaje: `¡Terminaste la semana de finales!.

Y como seguro Akira te acompaño en todas esas horas de estudio, hoy el premio es para ella. Le mandé unos snacks para perritos. Dale uno de mi parte y diles que es de su fan número uno (y si Lucas o Diane se acercan con cara de pena, también puede probar uno).

A ti te toca descansar, dormir todo lo que no dormiste y no abrir un libro de derecho en un tiempo.

[Opcional: pídele una foto de Akira con su premio]`,
    },
    6: {
      titulo: "Función para dos",
      emoji: "🎬",
      mensaje: `El primer plan para vernos es ir al cine, tú y yo.

Tú eliges la película. Todavía no descubro cuál es tu tipo de peli, pero tengo toda la intención de averiguarlo. Yo me encargo de conseguir el mejor asiento, que obviamente es el que está a tu lado.

Prometo no hablar durante la función (bueno, casi nada) y compartir la canchita sin pelear 🍿`,
      vale: "Vale por una película en el cine. Tú eliges la peli, yo pongo la comida",
    },
    7: {
      titulo: "Para tus noches de serie",
      emoji: "🍪",
      regalo: "Este trae regalo",
      mensaje: `Unas Oreo, para disfrutar durante la maratón.

Mi recomendación de uso es un capítulo, una galleta. O un capítulo de Percy Jackson, dos galletas. Ya tu decides.`,
    },

    // ---------------- Semana 2: planes para vernos ----------------
    8: {
      titulo: "Hija de…",
      emoji: "🔱",
      mensaje: `Pregunta muy seria. Si fueras semidiosa, ¿de quién serías hija?

Yo apuesto por Atenea, porque eres lista, estratégica y un poquito intimidante cuando te lo propones.

Pero dime tu que opinas. Si no coincide con la mía, lo conversamos.`,
    },
    9: {
      titulo: "Arequipa se puso bonita",
      emoji: "✨",
      mensaje: `La ciudad ya está decorada y sería un desperdicio no verla con alguien que ama la Navidad tanto como tú.

Así que te invito a caminar por el centro a ver las luces y la Plaza de Armas iluminada, y a tomarnos probablemente demasiadas fotos.`,
      vale: "Vale por un paseo navideño por el centro de Arequipa",
    },
    10: {
      titulo: "Gomitas de emergencia",
      emoji: "🍬",
      regalo: "Este trae regalo",
      mensaje: `Unas gomitas Nano para estos días en los que necesitas azúcar urgente.

No es por nada, pero ya vamos casi a la mitad del árbol 🎄.`,
    },
    11: {
      titulo: "Algo que quería decirte",
      emoji: "💭",
      mensaje: `Hoy no hay dulces ni planes, solo unas palabras.

[Perate voy a pensar en algo]

Gracias por ser como eres. En serio.`,
    },
    12: {
      titulo: "Para que no dibujes en tu mano",
      emoji: "✏️",
      regalo: "Este trae regalo",
      mensaje: `Sé que cuando te estresas terminas dibujando en tu mano, así que te conseguí un lugar mejor, una libretita y unos plumones solo para eso.

Úsala para lo que quieras, para garabatos, descargar el estrés, dibujar a Akira…

Solo hay una condición, el primer dibujo me lo enseñas.`,
    },
    13: {
      titulo: "Feria navideña",
      emoji: "🎠",
      mensaje: `El plan oficial de Navidad es ir a la feria navideña.

Ver puestitos, comer algo rico, comprar algo que no necesitamos y volver con espíritu navideño al chin.`,
      vale: "Vale por una tarde en la feria navideña",
    },
    14: {
      titulo: "Vive a tu manera",
      emoji: "💼",
      mensaje: `Sé que estás pensando en cambiar de trabajo, y esas decisiones siempre dan un poquito de vértigo, entre lo conocido y lo que podría ser mejor.

Como en Go!, creo que la respuesta está en vivirlo a tu manera. Mereces un lugar donde valoren todo lo que das, donde aprendas y donde no termines el día agotada.

Decidas lo que decidas, vas a hacerlo bien. Y si quieres hablarlo, hacer una lista de pros y contras o simplemente quejarte un rato, aquí estoy.`,
      vale: "Vale por una tarde de café para planear tu siguiente paso (yo invito, tú decides)",
    },

    // ---------------- Semana 3: más personal ----------------
    15: {
      titulo: "Cuajada de mercado",
      emoji: "🥄",
      mensaje: `Hay planes y hay planes buenos de verdad, y ir al mercado por una cuajada está en la segunda categoría.

Te invito. Sin excusas.`,
      vale: "Vale por una cuajada en el mercado, invito yo",
    },
    16: {
      titulo: "Entre páginas",
      emoji: "📚",
      regalo: "Este trae regalo",
      mensaje: `Para tus libros, un separador.

Así, cada vez que dejes una lectura a medias, te vas a acordar de este árbol (y quizá un poquito de mí).

[Idea: un separador personalizado, por ejemplo con un dibujo de Akira o algo de Percy Jackson]`,
    },
    17: {
      titulo: "Antojo autorizado",
      emoji: "🍗",
      mensaje: `Hay días que solo se arreglan con KFC. Este vale es para uno de esos.

Lo puedes usar cuando quieras, después de un partido, después de un día de trabajo o porque sí.`,
      vale: "Vale por un KFC sin culpa, cuando tú digas",
    },
    18: {
      titulo: "Shopping sin comprar",
      emoji: "🛍️",
      mensaje: `Este plan es completamente necesario. Ir al mall, dar mil vueltas, probarnos cosas, opinar de todo… y salir con nada (o con un helado).

Lo importante es la compañía.`,
      vale: "Vale por una tarde de shopping (comprar es opcional)",
    },
    19: {
      titulo: "Octavo ciclo cerrado",
      emoji: "📜",
      mensaje: `Un ciclo más terminado. Y no cualquiera, el octavo, con finales, trabajo y vóley, todo a la vez.

A veces no te das cuenta de todo lo que haces, pero desde fuera se nota muchísimo. Quiero que sepas que estoy muy orgulloso de ti.

Ya falta menos para ser la abogada que vas a ser. Y cuando llegue ese día, también pienso estar ahí para celebrarlo.

[Añade un recuerdo de la universidad juntos si se te ocurre alguno]`,
    },
    20: {
      titulo: "Maratón a distancia",
      emoji: "🍿",
      regalo: "Este trae regalo",
      mensaje: `Una canchita de microondas para el plan de hoy, una maratón de anime a distancia.

Ponemos el mismo capítulo de Haikyuu a la misma hora, nos escribimos durante todo el episodio y comentamos como si estuviéramos en el mismo sillón. Tú escoges desde qué capítulo.`,
    },

    // ---------------- Los regalos bajo el árbol ----------------
    21: {
      titulo: "La salida de pasta",
      emoji: "🍝",
      regalo: "Plan especial",
      mensaje: `Llegamos a los regalos que están debajo del árbol, y este es uno de los grandes.

Sé que tu comida favorita es la pasta, así que te invito a Pasta Canteen. Sin apuro, con postre y con toda la conversación del mundo.

Elige el día. Yo me encargo del resto.`,
      vale: "Vale por una salida a Pasta Canteen, invito yo",
    },
    22: {
      titulo: "Cosas que me gustan de ti",
      emoji: "💙",
      mensaje: `Una lista corta (la versión larga no entraba en la postal).

— Cómo te emocionas cuando hablas de algo que te gusta.
— Que te lo tomas todo en serio en la cancha, pero te ríes de todo fuera de ella.
— Lo mucho que quieres a Akira y a Diane.
— Que dibujas hasta en tu mano cuando estás estresada.
— Que amas la Navidad tanto como para merecer un árbol entero.
— [Agrega 2 o 3 cosas tuyas, son las que más le van a llegar]`,
    },
    23: {
      titulo: "Una cajita para Nochebuena",
      emoji: "🎁",
      regalo: "Este trae regalo",
      mensaje: `Una cajita con un poco de todo lo que te gusta. Chocolate de La Ibérica, Oreo, gomitas y una carta escrita a mano.

La carta léela a solas 🤫

[Cómo te llega: en persona si se puede; si no, por delivery]`,
    },
    24: {
      titulo: "La estrella del árbol",
      emoji: "⭐",
      mensaje: `Feliz Nochebuena, Karla.

Si llegaste hasta aquí, abriste las 24 esferas. Gracias por dejarme acompañar tu diciembre.

Hice este árbol porque me importas más de lo que a veces sé decir en persona. Cada día pensando qué ponerte fue la mejor parte de mi mes.

No necesito que digas nada ahora. Solo quería que lo supieras. Y si te parece, me gustaría que el 2026 terminara y el 2027 empezara con muchos más planes juntos 💙

Feliz Navidad.

[Ajusta esta carta a tus palabras: tiene que sonar a ti]`,
    },
  },
};
