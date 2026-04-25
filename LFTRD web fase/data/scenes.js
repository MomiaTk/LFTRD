// ===== ESCENAS 
window.scenes = {

    start: {
        text: "La alarma sonó a las 6:12 a.m.",
        choices: [
            {
                text: "Continuar",
                next: "decision_1"
            }
        ]
    },

    decision_1: {
        text: "Hoy tienes que decidir qué hacer.",
        choices: [
            {
                text: "Ir a la cafetería",
                next: "cafe"
            },
            {
                text: "Ir a la universidad",
                next: "universidad"
            },
            {
                text: "Quedarte en casa",
                next: "casa"
            }
        ]
    },

    // ===== RUTA CAFÉ =====

cafe: {
    text: "El aire huele a café incluso antes de abrir la puerta.\n\nTodo ya está en movimiento.\nTazas. Vapor. Voces bajas.\n\nUn ritmo que conoces.\n\nY aun así… hoy se siente diferente.",
    choices: [
        { text: "Entrar", next: "cafe_barra" }
    ]
},

cafe_barra: {
    text: "Te colocas detrás de la barra.\n\nLeche fría.\nMáquina encendida.\n\nAquí todo tiene pasos.\n\nSi haces las cosas bien… el resultado llega.\n\nO al menos eso quieres creer.",
    choices: [
        { text: "Continuar", next: "cafe_cliente" }
    ]
},

cafe_cliente: {
    text: "— “Buenos días.”\n\nLo reconoces.\nSiempre pide lo mismo.\n\n— “Lo de siempre.”\n\nCappuccino.\n\nTe observa un momento.\n\n— “Siempre te queda mejor que a los demás.”",
    choices: [
        { text: "“Gracias, lo intento.”", next: "cafe_confianza" },
        { text: "“No es para tanto.”", next: "cafe_inseguridad" },
        { text: "No decir nada", next: "cafe_silencio" }
    ]
},

// RESPUESTAS

cafe_confianza: {
    text: "— “Se nota.”\n\nPor un momento…\nsientes que hiciste algo bien.",
    choices: [
        { text: "Preparar el café", next: "cafe_proceso" }
    ]
},

cafe_inseguridad: {
    text: "— “Bueno… igual está bueno.”\n\nSabes que lo hiciste bien.\n\nPero no se sintió así.",
    choices: [
        { text: "Preparar el café", next: "cafe_proceso" }
    ]
},

cafe_silencio: {
    text: "No dices nada.\n\nEl cliente mira su teléfono.\n\nA veces… es más fácil así.",
    choices: [
        { text: "Preparar el café", next: "cafe_proceso" }
    ]
},

// PROCESO

cafe_proceso: {
    text: "El espresso cae lentamente.\n\nLa leche gira.\n\nHay un punto exacto donde todo encaja.\n\nLo sabes.\nLo has hecho muchas veces.\n\nPero hoy…",
    choices: [
        { text: "Continuar", next: "cafe_error" }
    ]
},

cafe_error: {
    text: "Te distraes un segundo.\n\nEl espresso se pasa.\n\nSilencio.",
    choices: [
        { text: "Reaccionar", next: "cafe_jefe" }
    ]
},

// JEFE

cafe_jefe: {
    text: "Tu jefe se acerca.\n\nMira la taza.\nLuego a ti.\n\n— “No pasa nada.”\n\n— “Pero concéntrate.”",
    choices: [
        { text: "Rehacerlo", next: "cafe_rehacer" },
        { text: "Dudar", next: "cafe_duda" },
        { text: "Servirlo así", next: "cafe_servir" }
    ]
},

// DECISIONES FINALES

cafe_rehacer: {
    text: "Lo vuelves a hacer.\n\nMás lento.\nMás atento.\n\nSale mejor.\n\nNo perfecto…\npero mejor.",
    choices: [
        { text: "Continuar", next: "cafe_cierre" }
    ]
},

cafe_duda: {
    text: "Te quedas mirando unos segundos.\n\nLuego lo rehaces.\n\nSabes hacerlo…\npero dudas incluso cuando no deberías.",
    choices: [
        { text: "Continuar", next: "cafe_cierre" }
    ]
},

cafe_servir: {
    text: "Sirves el café.\n\nEl cliente lo prueba.\n\nNo dice nada.\n\nPero tú lo sabes.",
    choices: [
        { text: "Continuar", next: "cafe_cierre" }
    ]
},

// CIERRE

cafe_cierre: {
    text: "El flujo baja.\n\nTe apoyas en la barra.\n\nSabes hacer esto.\n\nSabes repetir un proceso… hasta hacerlo bien.\n\n\nPero…\n\n¿eso es suficiente?",
    choices: [
        { text: "Seguir pensando", next: "final_transicion" }
    ]
},

    // ===== RUTA UNIVERSIDAD =====

universidad: {
    text: "El aula está llena.\n\nO eso parece.\n\nHay voces, teclas, hojas moviéndose.\n\nPero nada se siente… conectado.",
    choices: [
        { text: "Sentarte", next: "uni_asiento" }
    ]
},

uni_asiento: {
    text: "Te sientas.\n\nPantalla al frente.\nProfesor hablando.\n\nTodo avanza.\n\nPero tú… no sabes si vas con ello.",
    choices: [
        { text: "Prestar atención", next: "uni_atencion" },
        { text: "Mirar alrededor", next: "uni_observar" },
        { text: "Distraerte", next: "uni_distraccion" }
    ]
},

// RAMAS

uni_atencion: {
    text: "Intentas concentrarte.\n\nApuntas algo.\n\nLuego otra cosa.\n\nTiene sentido.\n\nPero no sabes si es tuyo.",
    choices: [
        { text: "Seguir escuchando", next: "uni_frase" }
    ]
},

uni_observar: {
    text: "Miras a los demás.\n\nAlgunos atentos.\nOtros no.\n\nAlgunos seguros.\nOtros fingiendo.\n\nComo tú.",
    choices: [
        { text: "Volver a la clase", next: "uni_frase" }
    ]
},

uni_distraccion: {
    text: "Tu mente se va.\n\nPiensas en otras cosas.\n\nEn otras vidas.\n\nEn caminos que no estás tomando.",
    choices: [
        { text: "Volver", next: "uni_frase" }
    ]
},

// MOMENTO CLAVE

uni_frase: {
    text: "— “Muchos de ustedes no trabajarán en esto.”\n\nEl aula se queda en silencio.\n\nNadie responde.\n\nPero algo cambia.",
    choices: [
        { text: "Tomarlo en serio", next: "uni_presion" },
        { text: "Cuestionarlo", next: "uni_duda" },
        { text: "Ignorarlo", next: "uni_ignorar" }
    ]
},

// RESPUESTAS

uni_presion: {
    text: "Sientes presión.\n\nComo si tuvieras que demostrar algo.\n\nComo si este fuera el único camino válido.",
    choices: [
        { text: "Continuar", next: "uni_cierre" }
    ]
},

uni_duda: {
    text: "¿Entonces qué haces aquí?\n\nLa pregunta llega sin aviso.\n\nY no tienes respuesta.",
    choices: [
        { text: "Continuar", next: "uni_cierre" }
    ]
},

uni_ignorar: {
    text: "Decides no pensar en eso.\n\nSigues tomando notas.\n\nComo si nada hubiera pasado.",
    choices: [
        { text: "Continuar", next: "uni_cierre" }
    ]
},

// CIERRE

uni_cierre: {
    text: "La clase termina.\n\nLa gente se levanta.\n\nTodo sigue.\n\n\nAprendiste algo hoy.\n\nTal vez.\n\n\nPero…\n\n¿te estás acercando a algo?\n\n¿o solo avanzando?",
    choices: [
        { text: "Seguir pensando", next: "final_transicion" }
    ]
},

   // ===== RUTA CASA =====

casa: {
    text: "Te vuelves a acostar.\n\nSolo un momento más.\n\nLa alarma ya no suena.\n\nEl cuarto está en silencio.",
    choices: [
        { text: "Cerrar los ojos", next: "casa_ojos" },
        { text: "Tomar el celular", next: "casa_celular" },
        { text: "Levantarte", next: "casa_intento" }
    ]
},

// RAMAS INICIALES

casa_ojos: {
    text: "Cierras los ojos.\n\nNo estás dormido.\n\nPero tampoco despierto del todo.\n\nEl tiempo pasa… sin avisar.",
    choices: [
        { text: "Abrir los ojos", next: "casa_tiempo" }
    ]
},

casa_celular: {
    text: "Desbloqueas el celular.\n\nUn video.\nLuego otro.\n\nNada importante.\n\nPero no puedes parar.",
    choices: [
        { text: "Seguir viendo", next: "casa_scroll" },
        { text: "Dejarlo", next: "casa_tiempo" }
    ]
},

casa_intento: {
    text: "Te sientas en la cama.\n\nPor un segundo… parece que sí lo harás.\n\nQue te vas a levantar.",
    choices: [
        { text: "Levantarte de verdad", next: "casa_levantar" },
        { text: "Volver a acostarte", next: "casa_tiempo" }
    ]
},

// PROFUNDIZACIÓN

casa_scroll: {
    text: "Sigues bajando.\n\nRisas.\nGente.\nVidas.\n\nTodo parece avanzar.\n\nMenos tú.",
    choices: [
        { text: "Detenerte", next: "casa_tiempo" }
    ]
},

casa_levantar: {
    text: "Te levantas.\n\nDas unos pasos.\n\nPero algo pesa.\n\nComo si moverte costara más de lo normal.",
    choices: [
        { text: "Seguir", next: "casa_duda" },
        { text: "Volver a la cama", next: "casa_tiempo" }
    ]
},

// MOMENTO CLAVE

casa_tiempo: {
    text: "Miras la hora.\n\nYa pasó más tiempo del que pensabas.\n\nMucho más.",
    choices: [
        { text: "Pensar", next: "casa_pensar" }
    ]
},

casa_duda: {
    text: "Te quedas de pie.\n\nSin saber qué hacer después.\n\nDar el primer paso es fácil.\n\nEl segundo… no tanto.",
    choices: [
        { text: "Rendirse", next: "casa_tiempo" },
        { text: "Intentar seguir", next: "casa_pensar" }
    ]
},

// CIERRE

casa_pensar: {
    text: "No hiciste nada realmente.\n\nPero tampoco descansaste.\n\n\nEl día sigue ahí.\n\nEsperando.\n\n\nPero tú…\n\nsigues en el mismo lugar.",
    choices: [
        { text: "Seguir pensando", next: "final_transicion" }
    ]
},

    // ===== FINAL =====
    final_transicion: {
    text: "El día termina.\n\nNo de golpe…\n\nsino poco a poco.\n\nLa luz cambia.\nEl ruido baja.\n\nTodo se vuelve más lento.",
    choices: [
        { text: "Continuar", next: "final_cuarto" }
    ]
},

final_cuarto: {
    text: "Estás en tu cuarto.\n\nLa mochila está en el suelo.\n\nNo estás cansado exactamente.\n\nPero tampoco estás bien.",
    choices: [
        { text: "Mirar la mochila", next: "final_libreta" }
    ]
},

final_libreta: {
    text: "Algo sobresale.\n\nUna libreta.\n\nLa abres.\n\nPáginas vacías.\n\nHasta que encuentras una.",
    choices: [
        { text: "Leer", next: "final_frase" }
    ]
},

final_frase: {
    text: "“Si no eliges un camino…”\n\n“…cualquiera te va a elegir a ti.”",
    choices: [
        { text: "Pensar", next: "final_reflexion" }
    ]
},

final_reflexion: {
    text: "Sabes hacer cosas.\n\nSabes avanzar.\n\nSabes quedarte.\n\n\nPero no sabes…\n\nsi eso te está llevando a donde quieres.",
    choices: [
        { text: "Continuar", next: "final_titulo" }
    ]
},

final_titulo: {
    text: "Looking for the Right Direction\n\n\nNo es una historia sobre tener todo claro.\n\nEs una historia sobre buscar…\n\nincluso cuando no sabes qué estás buscando.",
    choices: [
        { text: "Reiniciar", next: "start" }
    ]
}
};
window.scenes = scenes;