// 1. CATALOGO DE LIBROS Y MANGAS (128 Titulos en 8 categorias)
const catalogo = [
    // 1 - Clasicos
    { id: 1, titulo: "El Principito", autor: "Antoine de Saint-Exupéry", categoria: "Clasicos", precio: 50000, imagen: "imagenes/el-principito.jpg", descripcion: "Fábula poética sobre un pequeño viajero que aprende el valor del afecto, la amistad y lo esencial más allá de las apariencias." },
    { id: 2, titulo: "La Divina Comedia", autor: "Dante Alighieri", categoria: "Clasicos", precio: 130000, imagen: "imagenes/la-divina-comedia.jpg", descripcion: "Viaje alegórico por el Infierno, el Purgatorio y el Paraíso que reflexiona sobre la justicia, la culpa y la redención." },
    { id: 3, titulo: "Noches Blancas y otros relatos", autor: "Fiodor Dostoviesky", categoria: "Clasicos", precio: 90000, imagen: "imagenes/noches-blancas-y-otros-relatos.jpg", descripcion: "Relatos breves cargados de melancolía y ternura sobre encuentros fugaces, sueños y soledad en San Petersburgo." },
    { id: 4, titulo: "Orgullo y Prejuicio", autor: "Jane Austen", categoria: "Clasicos", precio: 100000, imagen: "imagenes/orgullo-y-prejuicio.jpg", descripcion: "Comedia romántica y crítica social donde el orgullo y los prejuicios ponen a prueba a Elizabeth Bennet y Fitzwilliam Darcy." },
    { id: 5, titulo: "Diario de Ana Frank", autor: "Ana Frank", categoria: "Clasicos", precio: 110000, imagen: "imagenes/diario-de-ana-frank.jpg", descripcion: "Testimonio real y conmovedor de una adolescente oculta en Ámsterdam durante la Segunda Guerra Mundial." },
    { id: 6, titulo: "Don Quijote de la Mancha", autor: "Miguel de Cervantes", categoria: "Clasicos", precio: 140000, imagen: "imagenes/don-quijote-de-la-mancha.jpg", descripcion: "Sátira y epopeya sobre un hidalgo que lee demasiadas novelas de caballerías y sale a buscar justicia a su manera." },

    // 2 - Juveniles
    { id: 7, titulo: "Antes de Diciembre", autor: "Joana Marcus", categoria: "Juveniles", precio: 170000, imagen: "imagenes/antes-de-diciembre.jpg", descripcion: "Historia juvenil de romance, secretos y crecimiento personal marcada por la espera y los lazos que no se rompen." },
    { id: 8, titulo: "Rojo, Blanco y Sangre Azul", autor: "Casey McQuiston", categoria: "Juveniles", precio: 180000, imagen: "imagenes/rojo,-blanco-y-sangre-azul.jpg", descripcion: "Comedia romántica contemporánea entre el hijo de la presidenta de EE. UU. y un príncipe británico en medio del ojo público." },
    { id: 9, titulo: "Fleur", autor: "Ariana Godoy", categoria: "Juveniles", precio: 130000, imagen: "imagenes/fleur.jpg", descripcion: "Novela juvenil de emociones intensas, segundas oportunidades y descubrimientos en una trama llena de tensión." },
    { id: 10, titulo: "El Mesias de Dune", autor: "Frank Herbert", categoria: "Juveniles", precio: 180000, imagen: "imagenes/el-mesias-de-dune.jpg", descripcion: "Continuación de Dune centrada en el peso del poder, las profecías y las consecuencias políticas de un imperio." },
    { id: 11, titulo: "Las Ventajas de Ser Invisible", autor: "Stephen Chbosky", categoria: "Juveniles", precio: 150000, imagen: "imagenes/las-ventajas-de-ser-invisible.jpg", descripcion: "Cartas de un adolescente introvertido que intenta encajar, sanar heridas y encontrar su lugar junto a nuevos amigos." },
    { id: 12, titulo: "Perfectos Mentirosos", autor: "Alex Ramirez", categoria: "Juveniles", precio: 170000, imagen: "imagenes/perfectos-mentirosos.jpg", descripcion: "Misterio juvenil donde apariencias perfectas, rumores y alianzas esconden mentiras difíciles de sostener." },

    // 3 - Fantasia
    { id: 13, titulo: "El Principe Cruel", autor: "Holly Black", categoria: "Fantasia", precio: 180000, imagen: "imagenes/el-principe-cruel.jpg", descripcion: "Intriga en la corte feérica donde Jude lucha por sobrevivir y ganar poder entre traiciones, hechizos y alianzas peligrosas." },
    { id: 14, titulo: "Harry Potter 3 y El Pricionero de Azkaban", autor: "J.K. Rowling", categoria: "Fantasia", precio: 169000, imagen: "imagenes/harry-potter.jpg", descripcion: "Tercer año de Harry en Hogwarts, marcado por la fuga de Sirius Black, los dementores y verdades del pasado." },
    { id: 15, titulo: "La Biblioteca de la Medianoche", autor: "Matt Haig", categoria: "Fantasia", precio: 180000, imagen: "imagenes/la-biblioteca-de-la-medianoche.jpg", descripcion: "Entre la vida y la muerte, una biblioteca permite probar vidas alternativas para entender qué hace que valga la pena vivir." },
    { id: 16, titulo: "Fuego y Sangre", autor: "George R.R. Martin", categoria: "Fantasia", precio: 250000, imagen: "imagenes/fuego-y-sangre.jpg", descripcion: "Crónica de la dinastía Targaryen repleta de guerras civiles, dragones, ambición y luchas por el Trono de Hierro." },
    { id: 17, titulo: "Alicia en el Pais de las Maravillas", autor: "Lewis Carroll", categoria: "Fantasia", precio: 60000, imagen: "imagenes/alicia-en-el-pais-de-las-maravillas.jpg", descripcion: "Clásico surrealista donde una caída por una madriguera lleva a un mundo regido por la lógica del absurdo." },
    { id: 18, titulo: "El Mago de Oz", autor: "L. Frank Baum", categoria: "Fantasia", precio: 90000, imagen: "imagenes/el-mago-de-oz.jpg", descripcion: "Aventura fantástica en la que Dorothy y sus compañeros recorren un camino dorado en busca de hogar, valor y corazón." },

    // 4 - Thriller y Suspenso
    { id: 19, titulo: "El Psicoanalista", autor: "John Katzenbach", categoria: "Thriller y Suspenso", precio: 170000, imagen: "imagenes/el-psicoanalista.jpg", descripcion: "Thriller psicológico en el que un psicoanalista recibe una amenaza anónima: adivinar quién quiere arruinar su vida en quince días." },
    { id: 20, titulo: "It", autor: "Stephen King", categoria: "Thriller y Suspenso", precio: 250000, imagen: "imagenes/it.jpg", descripcion: "Terror clásico en Derry, donde un grupo de amigos enfrenta de niños y de adultos a una entidad que se alimenta del miedo." },
    { id: 21, titulo: "Jaque al Psicoanalista", autor: "John Katzenbach", categoria: "Thriller y Suspenso", precio: 180000, imagen: "imagenes/jaque-al-psicoanalista.jpg", descripcion: "Secuela de suspenso en la que el juego del gato y el ratón vuelve a arrastrar al doctor a un laberinto mortal." },
    { id: 22, titulo: "Hannibal", autor: "Thomas Harris", categoria: "Thriller y Suspenso", precio: 180000, imagen: "imagenes/hannibal.jpg", descripcion: "Novela oscura y tensa que sigue el reencuentro psicológico y peligroso entre Clarice Starling y Hannibal Lecter." },
    { id: 23, titulo: "El Silencio de la Ciudad Blanca", autor: "Eva García Sáenz de Urturi", categoria: "Thriller y Suspenso", precio: 180000, imagen: "imagenes/el-silencio-de-la-ciudad-blanca.jpg", descripcion: "Misterio policial en Vitoria donde crímenes rituales vinculados a la historia local ponen en jaque a la investigación." },
    { id: 24, titulo: "El Club de los Psicopatas", autor: "John Katzenbach", categoria: "Thriller y Suspenso", precio: 170000, imagen: "imagenes/el-club-de-los-psicopatas.jpg", descripcion: "Suspenso trepidante sobre una competencia letal donde cada participante tiene motivos ocultos para matar." },

    // 5 - Cuentos
    { id: 25, titulo: "Platero y Yo", autor: "Juan Ramón Jiménez", categoria: "Cuentos", precio: 90000, imagen: "imagenes/platero-y-yo.jpg", descripcion: "Poema en prosa que retrata la vida rural y los pequeños momentos cotidianos junto a un burrito blanco." },
    { id: 26, titulo: "El Principito", autor: "Antoine de Saint-Exupéry", categoria: "Cuentos", precio: 50000, imagen: "imagenes/el-principito.jpg", descripcion: "Fábula poética sobre un pequeño viajero que aprende el valor del afecto, la amistad y lo esencial más allá de las apariencias." },
    { id: 27, titulo: "Peter Pan", autor: "J.M. Barrie", categoria: "Cuentos", precio: 90000, imagen: "imagenes/peter-pan.jpg", descripcion: "Clásico de aventuras sobre el niño que no quiere crecer y la tierra de Nunca Jamás." },
    { id: 28, titulo: "Ana de las Tejas Verdes", autor: "Lucy Maud Montgomery", categoria: "Cuentos", precio: 120000, imagen: "imagenes/ana-de-las-tejas-verdes.jpg", descripcion: "Historia luminosa de una huérfana imaginativa y apasionada que transforma la vida en Avonlea." },
    { id: 29, titulo: "El Patito Feo", autor: "Hans Christian Andersen", categoria: "Cuentos", precio: 45000, imagen: "imagenes/el-patito-feo.jpg", descripcion: "Cuento tradicional sobre la aceptación, la diferencia y el proceso de descubrir la propia identidad." },
    { id: 30, titulo: "Cuentos de la Selva", autor: "Horacio Quiroga", categoria: "Cuentos", precio: 80000, imagen: "imagenes/cuentos-de-la-selva.jpg", descripcion: "Relatos ambientados en la selva misionera donde animales y humanos conviven entre el peligro y la enseñanza." },

    // 6 - Filosofia
    { id: 31, titulo: "Memento Mori:Recuerda tu Muerte", autor: "Michel de Montaigne", categoria: "Filosofia", precio: 130000, imagen: "imagenes/memento-mori-recuerda-tu-muerte.jpg", descripcion: "Reflexiones sobre la fugacidad de la vida, la humildad y la lucidez frente al paso del tiempo." },
    { id: 32, titulo: "Cien Años de Soledad", autor: "Gabriel García Márquez", categoria: "Filosofia", precio: 150000, imagen: "imagenes/cien-anos-de-soledad.jpg", descripcion: "Saga familiar de Macondo donde lo real y lo maravilloso se entrelazan para mostrar ciclos de amor y soledad." },
    { id: 33, titulo: "Romeo y Julieta", autor: "William Shakespeare", categoria: "Filosofia", precio: 90000, imagen: "imagenes/romeo-y-julieta.jpg", descripcion: "Tragedia emblemática sobre un amor juvenil condenado por el odio hereditario entre dos familias." },
    { id: 34, titulo: "El Arte de Tener Razón", autor: "Arthur Schopenhauer", categoria: "Filosofia", precio: 100000, imagen: "imagenes/el-arte-de-tener-razon.jpg", descripcion: "Guía irónica y afilada con estratagemas retóricas para defender una postura en debates y discusiones." },
    { id: 35, titulo: "El Origen de las Especies", autor: "Charles Darwin", categoria: "Filosofia", precio: 150000, imagen: "imagenes/el-origen-de-las-especies.jpg", descripcion: "Obra fundacional de la biología evolutiva que explica cómo las especies cambian y se adaptan por selección natural." },
    { id: 36, titulo: "Edipo Rey", autor: "Sófocles", categoria: "Filosofia", precio: 80000, imagen: "imagenes/edipo-rey.jpg", descripcion: "Tragedia griega sobre el destino, la verdad oculta y las consecuencias de intentar escapar de una profecía." },

    // 7 - Literatura y Ficcion
    { id: 37, titulo: "La Rebelion de la Granja", autor: "George Orwell", categoria: "Literatura y Ficcion", precio: 84000, imagen: "imagenes/rebelion-en-la-granja.jpg", descripcion: "Sátira política en la que los animales de una granja derrocan a los humanos y ven cómo su ideal se corrompe." },
    { id: 38, titulo: "El Cuento de la Criada", autor: "Margaret Atwood", categoria: "Literatura y Ficcion", precio: 180000, imagen: "imagenes/el-cuento-de-la-criada.jpg", descripcion: "Distopía inquietante sobre un régimen totalitario que somete a las mujeres y borra su libertad individual." },
    { id: 39, titulo: "La Cancion de Aquiles", autor: "Madeline Miller", categoria: "Literatura y Ficcion", precio: 180000, imagen: "imagenes/la-cancion-de-aquiles.jpg", descripcion: "Relectura épica y trágica de la Guerra de Troya centrada en el vínculo entre Aquiles y Patroclo." },
    { id: 40, titulo: "La Metamorfosis", autor: "Franz Kafka", categoria: "Literatura y Ficcion", precio: 80000, imagen: "imagenes/la-metamorfosis.jpg", descripcion: "Relato inquietante sobre un viajante que despierta convertido en insecto y el choque con su propia familia." },
    { id: 41, titulo: "Romper el Circulo", autor: "Collen Hoover", categoria: "Literatura y Ficcion", precio: 180000, imagen: "imagenes/romper-el-circulo.jpg", descripcion: "Drama contemporáneo sobre decisiones afectivas, memoria y el valor de romper patrones dolorosos." },
    { id: 42, titulo: "La Mascara de la Muerte Roja", autor: "Edgar Allan Poe", categoria: "Literatura y Ficcion", precio: 80000, imagen: "imagenes/la-mascara-de-la-muerte-roja.jpg", descripcion: "Cuento gótico donde una fiesta en aislamiento intenta ignorar una peste que termina colándose igual." },

    // 8 - Manga
    { id: 43, titulo: "Demon Slayer: Kimetsu no Yaiba", autor: "Koyoharu Gotouge", categoria: "Mangas", precio: 100000, imagen: "imagenes/demon-slayer.jpg", descripcion: "Shonen de acción y drama familiar en el que Tanjiro caza demonios para proteger a su hermana y devolverle su humanidad." },
    { id: 44, titulo: "One Piece", autor: "Eiichiro Oda", categoria: "Mangas", precio: 100000, imagen: "imagenes/one-piece.jpg", descripcion: "Aventura pirata de largo aliento llena de humor, lealtad, mundos insólitos y la búsqueda del legendario One Piece." },
    { id: 45, titulo: "Naruto", autor: "Masashi Kishimoto", categoria: "Mangas", precio: 100000, imagen: "imagenes/naruto.jpg", descripcion: "Historia de superación y amistad en una aldea ninja donde un joven marginado sueña con ser reconocido." },
    { id: 46, titulo: "Haikyuu", autor: "Haruichi Furudate", categoria: "Mangas", precio: 100000, imagen: "imagenes/haikyuu.jpg", descripcion: "Manga deportivo vibrante sobre voleibol, trabajo en equipo, rivalidades y el impulso de superar límites." },
    { id: 47, titulo: "Chainsaw Man", autor: "Tatsuki Fujimoto", categoria: "Mangas", precio: 100000, imagen: "imagenes/chainsaw-man.jpg", descripcion: "Acción cruda y caótica en un mundo donde los demonios nacen del miedo y un joven intenta vivir lo básico." },
    { id: 48, titulo: "Blue Lock", autor: "Muneyuki Kaneshiro / Yusuke Nomura", categoria: "Mangas", precio: 100000, imagen: "imagenes/blue-lock.jpg", descripcion: "Fútbol de alta presión en un proyecto extremo que busca formar al delantero más egoísta y letal del mundo." },
    { id: 49, titulo: "Hunter x Hunter", autor: "Yoshihiro Togashi", categoria: "Mangas", precio: 100000, imagen: "imagenes/hunter-x-hunter.jpg", descripcion: "Aventura con sistema de reglas complejo, pruebas exigentes y personajes que cambian de tono en cada arco." },
    { id: 50, titulo: "Nana", autor: "Ai Yazawa", categoria: "Mangas", precio: 110000, imagen: "imagenes/nana.jpg", descripcion: "Slice of life melancólico y con estilo sobre dos jóvenes llamadas Nana que cruzan sus vidas en Tokio." },
    { id: 51, titulo: "Death Note", autor: "Tsugumi Ohba / Takeshi Obata", categoria: "Mangas", precio: 100000, imagen: "imagenes/death-note.jpg", descripcion: "Thriller sobrenatural de estrategia mental entre un estudiante con un cuaderno mortal y un detective brillante." },
    { id: 52, titulo: "Jujutsu Kaisen", autor: "Gege Akutami", categoria: "Mangas", precio: 100000, imagen: "imagenes/jujutsu-kaisen.jpg", descripcion: "Fantasía oscura urbana donde hechiceros enfrentan maldiciones nacidas de las emociones humanas." },
    { id: 53, titulo: "Given", autor: "Natsuki Kizu", categoria: "Mangas", precio: 110000, imagen: "imagenes/given.jpg", descripcion: "Drama musical y romántico sobre sanación, duelo y la fuerza de expresarse a través de una banda." },
    { id: 54, titulo: "Dragon Ball", autor: "Akira Toriyama", categoria: "Mangas", precio: 100000, imagen: "imagenes/dragon-ball.jpg", descripcion: "Clásico de artes marciales y aventura cósmica que marcó generaciones con torneos, humor y combates." },

    // --- NUEVOS TITULOS (IDs 55 - 85) ---
    { id: 55, titulo: "Crimen y castigo", autor: "Fiódor Dostoyevski", categoria: "Clasicos", precio: 280000, imagen: "imagenes/crimen-y-castigo.jpg", descripcion: "Retrato psicológico profundo de un exestudiante que comete un crimen y queda atrapado por su propia conciencia." },
    { id: 56, titulo: "Los miserables", autor: "Victor Hugo", categoria: "Clasicos", precio: 280000, imagen: "imagenes/los-miserables.jpg", descripcion: "Gran fresco social sobre justicia, miseria, redención y revolución en la Francia del siglo XIX." },
    { id: 57, titulo: "Cumbres borrascosas", autor: "Emily Brontë", categoria: "Clasicos", precio: 168000, imagen: "imagenes/cumbres-borrascosas.jpg", descripcion: "Romance gótico y tempestuoso marcado por obsesiones, rencores y paisajes inhóspitos en los páramos." },
    { id: 58, titulo: "El retrato de Dorian Gray", autor: "Oscar Wilde", categoria: "Clasicos", precio: 80000, imagen: "imagenes/el-retrato-de-dorian-gray.jpg", descripcion: "Novela sobre vanidad y decadencia donde un retrato envejece y se corrompe en lugar de su dueño." },

    { id: 59, titulo: "Boulevard", autor: "Flor M. Salvador", categoria: "Juveniles", precio: 150000, imagen: "imagenes/boulevard.jpg", descripcion: "Romance juvenil de tono emotivo sobre dos personas que se acompañan en sus días grises y sus contradicciones." },
    { id: 60, titulo: "Aristóteles y Dante descubren los secretos del universo", autor: "Benjamin Alire Sáenz", categoria: "Juveniles", precio: 160000, imagen: "imagenes/aristoteles-y-dante.jpg", descripcion: "Historia de iniciación sensible y luminosa sobre amistad, identidad y primer amor en el desierto." },
    { id: 61, titulo: "La teoría de los Archipiélagos", autor: "Alice Kellen", categoria: "Juveniles", precio: 150000, imagen: "imagenes/la-teoria-de-los-archipielagos.jpg", descripcion: "Novela contemporánea sobre distancia, memoria y las piezas que quedan tras una historia compartida." },
    { id: 62, titulo: "Heartstopper", autor: "Alice Oseman", categoria: "Juveniles", precio: 130000, imagen: "imagenes/heartstopper.jpg", descripcion: "Novela gráfica cálida y cercana sobre afecto, salud mental, amistad y primeros amores." },

    { id: 63, titulo: "El Nombre del Viento", autor: "Patrick Rothfuss", categoria: "Fantasia", precio: 200000, imagen: "imagenes/el-nombre-del-viento.jpg", descripcion: "Fantasía épica contada en primera persona por un músico y arcano cuya leyenda supera los hechos." },
    { id: 64, titulo: "Una corte de Rosas y Espinas", autor: "Sarah J. Maas", categoria: "Fantasia", precio: 180000, imagen: "imagenes/una-corte-de-rosas-y-espinas.jpg", descripcion: "Fantasía romántica con cortes feéricas, pactos mortales y una protagonista arrastrada a un mundo antiguo." },
    { id: 65, titulo: "El Hobbit", autor: "J. R. R. Tolkien", categoria: "Fantasia", precio: 150000, imagen: "imagenes/el-hobbit.jpg", descripcion: "Bilbo Bolsón deja su comodidad para acompañar a un grupo de enanos en una travesía peligrosa hacia un dragón." },
    { id: 66, titulo: "La Vida Invisible de Addie LaRue", autor: "V. E. Schwab", categoria: "Fantasia", precio: 180000, imagen: "imagenes/la-vida-invisible.jpg", descripcion: "Historia de una mujer condenada al olvido por siglos hasta que alguien recuerda su nombre." },

    { id: 67, titulo: "La Paciente Silenciosa", autor: "Alex Michaelides", categoria: "Thriller y Suspenso", precio: 180000, imagen: "imagenes/paciente-silenciosa.jpg", descripcion: "Thriller psicológico centrado en una pintora que deja de hablar tras un crimen y un terapeuta obsesionado con el caso." },
    { id: 68, titulo: "Perdida (Gone Girl)", autor: "Gillian Flynn", categoria: "Thriller y Suspenso", precio: 180000, imagen: "imagenes/perdida.jpg", descripcion: "Suspenso sobre un matrimonio aparentemente perfecto que se quiebra tras una desaparición llena de giros." },
    { id: 69, titulo: "La Chica del Tren", autor: "Paula Hawkins", categoria: "Thriller y Suspenso", precio: 160000, imagen: "imagenes/la-chica-del-tren.jpg", descripcion: "Misterio urbano narrado desde la mirada fragmentada de una mujer que observa vidas ajenas desde el tren." },
    { id: 70, titulo: "Asesinato en el Orient Express", autor: "Agatha Christie", categoria: "Thriller y Suspenso", precio: 150000, imagen: "imagenes/asesinato-en-el.jpg", descripcion: "Clásico policial de Hércules Poirot donde un crimen en un tren nevado esconde coartadas entrelazadas." },

    { id: 71, titulo: "Final del Juego", autor: "Julio Cortázar", categoria: "Cuentos", precio: 100000, imagen: "imagenes/final-del-juego.jpg", descripcion: "Cuentos que cruzan lo cotidiano con lo fantástico y lo inquietante mediante giros precisos." },
    { id: 72, titulo: "Ficciones", autor: "Jorge Luis Borges", categoria: "Cuentos", precio: 140000, imagen: "imagenes/ficciones.jpg", descripcion: "Relatos breves llenos de laberintos, espejos, erudición y paradojas sobre el tiempo y la identidad." },
    { id: 73, titulo: "El Libro de la Selva", autor: "Rudyard Kipling", categoria: "Cuentos", precio: 100000, imagen: "imagenes/el-libro-de-la-selva.jpg", descripcion: "Clásico de aventuras sobre Mowgli y su aprendizaje entre la ley de la selva y el mundo humano." },
    { id: 74, titulo: "Cuentos de Amor, de Locura y de Muerte", autor: "Horacio Quiroga", categoria: "Cuentos", precio: 100000, imagen: "imagenes/cuentos-de-amor.jpg", descripcion: "Relatos intensos donde el amor, la locura y la naturaleza extrema llevan a los personajes al límite." },

    { id: 75, titulo: "El Mundo de Sofía", autor: "Jostein Gaarder", categoria: "Filosofia", precio: 250000, imagen: "imagenes/el-mundo-de-sofia.jpg", descripcion: "Recorrido ameno y narrativo por la historia de la filosofía a través de preguntas y cartas." },
    { id: 76, titulo: "Así Habló Zaratustra", autor: "Friedrich Nietzsche", categoria: "Filosofia", precio: 190000, imagen: "imagenes/asi-hablo.jpg", descripcion: "Obra poética y filosófica sobre la voluntad, los valores propios y la transformación humana." },
    { id: 77, titulo: "El Mito de Sísifo", autor: "Albert Camus", categoria: "Filosofia", precio: 150000, imagen: "imagenes/el-mito-de-sisifo.jpg", descripcion: "Ensayo central del absurdo que pregunta por qué seguir viviendo cuando el mundo no ofrece respuestas fáciles." },
    { id: 78, titulo: "Meditaciones", autor: "Marco Aurelio", categoria: "Filosofia", precio: 60000, imagen: "imagenes/meditaciones.jpg", descripcion: "Notas íntimas de un emperador romano sobre autocontrol, serenidad y deber frente a la adversidad." },

    { id: 79, titulo: "1984", autor: "George Orwell", categoria: "Literatura y Ficcion", precio: 110000, imagen: "imagenes/1984.jpg", descripcion: "Distopía sobre vigilancia total, manipulación del lenguaje y control del pensamiento." },
    { id: 80, titulo: "Fahrenheit 451", autor: "Ray Bradbury", categoria: "Literatura y Ficcion", precio: 120000, imagen: "imagenes/fah-451.jpg", descripcion: "Sociedad donde los libros están prohibidos y un bombero empieza a cuestionar lo que quema." },
    { id: 81, titulo: "Un Mundo Feliz", autor: "Aldous Huxley", categoria: "Literatura y Ficcion", precio: 140000, imagen: "imagenes/un-mundo-feliz.jpg", descripcion: "Fábula futurista sobre una estabilidad artificial lograda a costa de la libertad y la emoción." },
    { id: 82, titulo: "Flores para Algernon", autor: "Daniel Keyes", categoria: "Literatura y Ficcion", precio: 150000, imagen: "imagenes/flores-para.jpg", descripcion: "Historia conmovedora sobre inteligencia, memoria y dignidad a partir de un experimento científico." },

    { id: 83, titulo: "The Promised Neverland", autor: "Kaiu Shirai / Posuka Demizu", categoria: "Mangas", precio: 64000, imagen: "imagenes/neverland.jpg", descripcion: "Suspenso en un orfanato idílico donde unos niños descubren la verdad terrorífica que esconde el lugar." },
    { id: 84, titulo: "Monster", autor: "Naoki Urasawa", categoria: "Mangas", precio: 95000, imagen: "imagenes/monster.jpg", descripcion: "Thriller médico y policial sobre un cirujano que busca reparar un error del pasado tras un caso oscuro." },
    { id: 85, titulo: "Frieren: Beyond Journey's End", autor: "Kanehito Yamada / Tsukasa Abe", categoria: "Mangas", precio: 60000, imagen: "imagenes/frieren.jpg", descripcion: "Fantasía contemplativa sobre una elfa inmortal que aprende el valor del tiempo después de que termina su gesta." },

    // --- TANDA 86 - 128 ---
    { id: 86, titulo: "Emma", autor: "Jane Austen", precio: 300000, categoria: "Clasicos", imagen: "imagenes/emma.jpg", descripcion: "Comedia de costumbres sobre una joven bienintencionada pero propensa a equivocarse haciendo de casamentera." },
    { id: 87, titulo: "Moby Dick", autor: "Herman Melville", precio: 60000, categoria: "Clasicos", imagen: "imagenes/moby-dick.jpg", descripcion: "Obsesión marítima y épica en torno a la caza de una ballena blanca en alta mar." },
    { id: 88, titulo: "El gran Gatsby", autor: "F. Scott Fitzgerald", precio: 140000, categoria: "Clasicos", imagen: "imagenes/el-gran-gatsby.jpg", descripcion: "Retrato del sueño americano, el lujo y las ilusiones rotas en la costa de Nueva York." },
    { id: 89, titulo: "El viejo y el mar", autor: "Ernest Hemingway", precio: 140000, categoria: "Clasicos", imagen: "imagenes/el-viejo-y-el-mar.jpg", descripcion: "Relato austero y poderoso sobre resistencia, orgullo y dignidad en mar abierto." },
    { id: 90, titulo: "El conde de Montecristo", autor: "Alexandre Dumas", precio: 220000, categoria: "Clasicos", imagen: "imagenes/el-conde-de-montecristo.jpg", descripcion: "Aventura de venganza, justicia y paciencia tras una traición que arruina una vida." },
    { id: 91, titulo: "Anna Karénina", autor: "León Tolstói", precio: 180000, categoria: "Clasicos", imagen: "imagenes/anna-karenina.jpg", descripcion: "Drama coral sobre pasión, convenciones sociales, familia y destino en la Rusia aristocrática." },

    { id: 92, titulo: "Ciudades de papel", autor: "John Green", precio: 140000, categoria: "Juveniles", imagen: "imagenes/ciudades-de-papel.jpg", descripcion: "Novela juvenil sobre amistad, carretera y la diferencia entre idealizar a alguien y conocerlo." },
    { id: 93, titulo: "La hipótesis del amor", autor: "Ali Hazelwood", precio: 160000, categoria: "Juveniles", imagen: "imagenes/la-hipotesis-del-amor.jpg", descripcion: "Comedia romántica académica con falso noviazgo, humor y tensión entre dos investigadores." },
    { id: 94, titulo: "Todo lo que nunca fuimos", autor: "Alice Kellen", precio: 150000, categoria: "Juveniles", imagen: "imagenes/todo-lo-que-nunca-fuimos.jpg", descripcion: "Historia íntima sobre reencuentros, decisiones postergadas y lo que queda sin decir." },
    { id: 95, titulo: "Eleanor & Park", autor: "Rainbow Rowell", precio: 150000, categoria: "Juveniles", imagen: "imagenes/mil-veces-hasta-siempre.jpg", descripcion: "Romance juvenil ambientado en los años ochenta sobre dos inadaptados que se refugian en la música y los cómics." },
    { id: 96, titulo: "Al final mueren los dos", autor: "Adam Silvera", precio: 160000, categoria: "Juveniles", imagen: "imagenes/al-final-mueren-los-dos.jpg", descripcion: "Relato contrarreloj sobre dos desconocidos que comparten su último día con intensidad y ternura." },
    { id: 97, titulo: "Una educación mortal", autor: "Naomi Novik", precio: 170000, categoria: "Juveniles", imagen: "imagenes/una-educacion-mortal.jpg", descripcion: "Fantasía oscura en una escuela mágica letal donde sobrevivir exige astucia y alianzas." },

    { id: 98, titulo: "El temor de un hombre sabio", autor: "Patrick Rothfuss", precio: 170000, categoria: "Fantasia", imagen: "imagenes/el-temor-de-un-hombre-sabio.jpg", descripcion: "Segunda parte del viaje de Kvothe, entre estudios, duelos, rumores y caminos impredecibles." },
    { id: 99, titulo: "El reino del dragón de oro", autor: "Isabel Allende", precio: 80000, categoria: "Fantasia", imagen: "imagenes/el-reino-del-dragon-de-oro.jpg", descripcion: "Aventura con tintes mágicos y exploración en busca de una reliquia codiciada." },
    { id: 100, titulo: "Sin corazón (Heartless)", autor: "Marissa Meyer", precio: 200000, categoria: "Fantasia", imagen: "imagenes/heartless.jpg", descripcion: "Origen trágico ambientado en un reino caprichoso antes de que el caos lo domine todo." },
    { id: 101, titulo: "El imperio final", autor: "Brandon Sanderson", precio: 190000, categoria: "Fantasia", imagen: "imagenes/el-imperio-final.jpg", descripcion: "Fantasía épica en un mundo de ceniza donde un golpe de Estado intenta derrocar a un imperio inmortal." },
    { id: 102, titulo: "El reino de los malditos", autor: "Kerri Maniscalco", precio: 150000, categoria: "Fantasia", imagen: "imagenes/el-reino-de-los-malditos.jpg", descripcion: "Fantasía oscura con brujería, pactos y rivalidades en un territorio dividido." },
    { id: 103, titulo: "La guerra de la amapola", autor: "R. F. Kuang", precio: 190000, categoria: "Fantasia", imagen: "imagenes/la-guerra-de-la-amapola.jpg", descripcion: "Fantasía bélica inspirada en la historia china, marcada por el costo humano del poder y la guerra." },

    { id: 104, titulo: "La desaparición de Stephanie Mailer", autor: "Joël Dicker", precio: 140000, categoria: "Thriller y Suspenso", imagen: "imagenes/la-desaparicion.jpg", descripcion: "Misterio de pueblo pequeño donde un crimen sin resolver reabre heridas años después." },
    { id: 105, titulo: "El enigma de la habitación 622", autor: "Joël Dicker", precio: 140000, categoria: "Thriller y Suspenso", imagen: "imagenes/el-enigma-de-la-habitacion-622.jpg", descripcion: "Intriga en un hotel de lujo donde secretos de élite y un pasado oscuro salen a la luz." },
    { id: 106, titulo: "El caso Alaska Sanders", autor: "Joël Dicker", precio: 140000, categoria: "Thriller y Suspenso", imagen: "imagenes/el-caso-de.jpg", descripcion: "Investigación periodística y policial que retoma un caso cerrado para armar el rompecabezas final." },
    { id: 107, titulo: "Un animal salvaje", autor: "Joël Dicker", precio: 140000, categoria: "Thriller y Suspenso", imagen: "imagenes/un-animal-salvaje.jpg", descripcion: "Thriller de robo y engaño donde nada es lo que parece desde el primer golpe." },
    { id: 108, titulo: "El sabueso de los Baskerville", autor: "Arthur Conan Doyle", precio: 55000, categoria: "Thriller y Suspenso", imagen: "imagenes/el-sabueso-de-los-baskerville.jpg", descripcion: "Caso clásico de Sherlock Holmes envuelto en una leyenda de los páramos y pistas engañosas." },
    { id: 109, titulo: "El valle del terror", autor: "Arthur Conan Doyle", precio: 55000, categoria: "Thriller y Suspenso", imagen: "imagenes/el-valle-del-terror.jpg", descripcion: "Misterio de sociedades secretas y venganza que lleva la investigación fuera de Londres." },

    { id: 110, titulo: "Bestiario", autor: "Julio Cortázar", precio: 120000, categoria: "Cuentos", imagen: "imagenes/bestiario.jpg", descripcion: "Cuentos breves donde lo fantástico irrumpe en escenas cotidianas con precisión inquietante." },
    { id: 111, titulo: "Fábulas de Esopo", autor: "Esopo", precio: 90000, categoria: "Cuentos", imagen: "imagenes/fabulas-de-esopo.jpg", descripcion: "Historias cortas con moraleja que retratan defectos y virtudes humanas a través de animales." },
    { id: 112, titulo: "La muerte de Iván Ilich", autor: "León Tolstói", precio: 100000, categoria: "Cuentos", imagen: "imagenes/la-muerte-de.jpg", descripcion: "Novela corta sobre la confrontación con la enfermedad, la superficialidad y lo que importa al final." },
    { id: 113, titulo: "El libro de los seres casi imaginarios", autor: "Castar Henderson", precio: 140000, categoria: "Cuentos", imagen: "imagenes/el-libro-de-los-seres-casi-imaginarios.jpg", descripcion: "Catálogo imaginario de criaturas extrañas nacidas de la mitología y la invención literaria." },
    { id: 114, titulo: "El Gato Negro", autor: "Edgar Allan Poe", precio: 100000, categoria: "Cuentos", imagen: "imagenes/el-gato-negro.jpg", descripcion: "Relato de terror psicológico sobre culpa, obsesión y decadencia doméstica." },
    { id: 115, titulo: "Cuentos completos", autor: "Antología", precio: 140000, categoria: "Cuentos", imagen: "imagenes/cuentos-completos.jpg", descripcion: "Recopilación amplia de relatos para recorrer distintos tonos, épocas y voces narrativas." },

    { id: 116, titulo: "El arte de amar", autor: "Erich Fromm", precio: 35000, categoria: "Filosofia", imagen: "imagenes/el-arte-de-amar.jpg", descripcion: "Ensayo accesible sobre el amor como práctica consciente, compromiso y madurez afectiva." },
    { id: 117, titulo: "El Banquete", autor: "Platón", precio: 100000, categoria: "Filosofia", imagen: "imagenes/el-banquete.jpg", descripcion: "Diálogo filosófico en torno a un banquete donde distintos invitados debaten sobre la naturaleza del amor." },
    { id: 118, titulo: "Retórica", autor: "Aristóteles", precio: 250000, categoria: "Filosofia", imagen: "imagenes/retorica.jpg", descripcion: "Tratado clásico sobre persuasión, argumentación, emociones y construcción del discurso." },
    { id: 119, titulo: "Diálogos", autor: "Platón", precio: 300000, categoria: "Filosofia", imagen: "imagenes/dialogos.jpg", descripcion: "Conversaciones filosóficas que exploran justicia, virtud, conocimiento y política." },
    { id: 120, titulo: "Cartas a Lucilio", autor: "Séneca", precio: 100000, categoria: "Filosofia", imagen: "imagenes/cartas-a-lucilio.jpg", descripcion: "Cartas estoicas llenas de consejos prácticos sobre tiempo, libertad interior y calma." },
    { id: 121, titulo: "El existencialismo es un humanismo", autor: "Jean-Paul Sartre", precio: 120000, categoria: "Filosofia", imagen: "imagenes/es-humano.jpg", descripcion: "Defensa del existencialismo centrada en la responsabilidad personal y la libertad de elegir." },

    { id: 122, titulo: "El maestro y Margarita", autor: "Mijaíl Bulgákov", precio: 160000, categoria: "Literatura y Ficcion", imagen: "imagenes/el-maestro-y-margarita.jpg", descripcion: "Sátira fantástica donde el caos sobrenatural sacude una Moscú burocrática junto a una historia de amor." },
    { id: 123, titulo: "El idiota", autor: "Fiódor Dostoyevski", precio: 140000, categoria: "Literatura y Ficcion", imagen: "imagenes/el-idiota.jpg", descripcion: "Retrato de un hombre de bondad extrema enfrentado a la crueldad y las pasiones de su entorno." },
    { id: 124, titulo: "El fantasma de la ópera", autor: "Gaston Leroux", precio: 180000, categoria: "Literatura y Ficcion", imagen: "imagenes/el-fantasma-de-la-opera.jpg", descripcion: "Clásico gótico ambientado en la ópera de París, entre misterio, obsesión y tragedia." },
    { id: 125, titulo: "Mujercitas", autor: "Louisa May Alcott", precio: 190000, categoria: "Literatura y Ficcion", imagen: "imagenes/mujercitas.jpg", descripcion: "Retrato entrañable de las cuatro hermanas March mientras crecen, sueñan y enfrentan la vida." },
    { id: 126, titulo: "El túnel", autor: "Ernesto Sabato", precio: 110000, categoria: "Literatura y Ficcion", imagen: "imagenes/el-tunel.jpg", descripcion: "Novela breve y claustrofóbica sobre celos, aislamiento y el camino inevitable hacia una tragedia." },
    { id: 127, titulo: "El capitán Alatriste", autor: "Arturo Pérez-Reverte", precio: 75000, categoria: "Literatura y Ficcion", imagen: "imagenes/el-capitan.jpg", descripcion: "Aventuras históricas de espadachines, lealtad y duelos en la España del siglo XVII." },

    { id: 128, titulo: "Tokyo Ghoul", autor: "Sui Ishida", precio: 110000, categoria: "Mangas", imagen: "imagenes/tokyo-ghoul.jpg", descripcion: "Fantasía oscura urbana sobre identidad dividida, hambre y supervivencia en los márgenes de Tokio." }
];

// 2. ESTADO DE CARRITO Y GUARDADOS
let carrito = JSON.parse(localStorage.getItem("tintas_carrito") || "[]");
let guardados = JSON.parse(localStorage.getItem("tintas_guardados") || "[]");
let categoriaActual = "Todos";
let ordenActual = "relevancia";
let soloGuardados = false;
let libroSeleccionado = null;
let cantidadModal = 1;
let temporizadorCompra = null;
let temporizadorToast = null;

// Referencias al HTML
const contenedorLibros = document.getElementById("catalogo-libros");
const tituloSeccion = document.getElementById("titulo-seccion");
const btnInicio = document.getElementById("btn-inicio");
const btnCategorias = document.getElementById("btn-categorias");
const listaCategorias = document.getElementById("lista-categoria");
const botonesCategorias = document.querySelectorAll("#lista-categoria button");
const btnGuardados = document.getElementById("btn-guardados");
const contadorGuardados = document.getElementById("contador-guardados");
const btnSubir = document.getElementById("btn-subir");
const inputBuscador = document.getElementById("buscador");
const contadorResultados = document.getElementById("contador-resultados");
const selectOrden = document.getElementById("ordenar-catalogo");

const panelCarrito = document.getElementById("panel-carrito");
const btnAbrirCarrito = document.getElementById("btn-abrir-carrito");
const btnCerrarCarrito = document.getElementById("btn-cerrar-carrito");
const btnVaciarCarrito = document.getElementById("btn-vaciar-carrito");
const btnComprar = document.getElementById("btn-comprar");
const itemsCarrito = document.getElementById("items-carrito");
const contadorCarrito = document.getElementById("contador-carrito");
const precioTotal = document.getElementById("precio-total");

const modalLibro = document.getElementById("modal-libro");
const btnCerrarModalLibro = document.getElementById("cerrar-modal-libro");
const btnAgregarModal = document.getElementById("modal-agregar");
const btnGuardarModal = document.getElementById("modal-guardar");
const btnMenosModal = document.getElementById("modal-menos");
const btnMasModal = document.getElementById("modal-mas");
const spanCantidadModal = document.getElementById("modal-cantidad");
const toastEl = document.getElementById("toast");

function formatearGs(numero) {
    return Number(numero || 0).toLocaleString("es-PY");
}

function guardarCarrito() {
    localStorage.setItem("tintas_carrito", JSON.stringify(carrito));
}

function guardarDeseados() {
    localStorage.setItem("tintas_guardados", JSON.stringify(guardados));
}

function mostrarToast(mensaje) {
    if (!toastEl) return;
    toastEl.textContent = mensaje;
    toastEl.classList.add("visible");
    clearTimeout(temporizadorToast);
    temporizadorToast = setTimeout(() => {
        toastEl.classList.remove("visible");
    }, 1600);
}

function actualizarContadorGuardados() {
    if (contadorGuardados) contadorGuardados.textContent = String(guardados.length);
    btnGuardados?.classList.toggle("activo", soloGuardados);
}

function sincronizarBotonGuardarModal() {
    if (!btnGuardarModal || !libroSeleccionado) return;
    const estaGuardado = guardados.includes(libroSeleccionado.id);
    btnGuardarModal.textContent = estaGuardado ? "♥ Guardado" : "♡ Guardar";
    btnGuardarModal.classList.toggle("guardado", estaGuardado);
}

function alternarGuardado(idLibro) {
    const idx = guardados.indexOf(idLibro);
    let agregado = false;
    if (idx >= 0) {
        guardados.splice(idx, 1);
    } else {
        guardados.push(idLibro);
        agregado = true;
    }
    guardarDeseados();
    actualizarContadorGuardados();
    sincronizarBotonGuardarModal();
    renderizarLibros(categoriaActual);
    mostrarToast(agregado ? "Guardado en deseados ♥" : "Quitado de guardados");
}

// 3. DIBUJAR TARJETAS EN LA GRILLA
function renderizarLibros(categoriaSeleccionada = categoriaActual) {
    categoriaActual = categoriaSeleccionada;
    if (!contenedorLibros) return;

    const texto = (inputBuscador?.value || "").toLowerCase().trim();

    const filtrados = catalogo.filter((item) => {
        const coincideCat = categoriaActual === "Todos" || item.categoria === categoriaActual;
        const coincideGuardado = !soloGuardados || guardados.includes(item.id);
        const coincideTexto =
            !texto ||
            item.titulo.toLowerCase().includes(texto) ||
            item.autor.toLowerCase().includes(texto);
        return coincideCat && coincideGuardado && coincideTexto;
    });

    if (ordenActual === "precio-asc") {
        filtrados.sort((a, b) => a.precio - b.precio);
    } else if (ordenActual === "precio-desc") {
        filtrados.sort((a, b) => b.precio - a.precio);
    } else if (ordenActual === "titulo-asc") {
        filtrados.sort((a, b) => a.titulo.localeCompare(b.titulo, "es"));
    }

    if (tituloSeccion) {
        if (soloGuardados) {
            tituloSeccion.textContent =
                categoriaActual === "Todos" ? "Guardados" : `Guardados · ${categoriaActual}`;
        } else {
            tituloSeccion.textContent =
                categoriaActual === "Todos" ? "Todos los Libros y Mangas" : categoriaActual;
        }
    }

    if (contadorResultados) {
        contadorResultados.textContent = texto
            ? `${filtrados.length} ${filtrados.length === 1 ? "libro encontrado" : "libros encontrados"}`
            : "";
    }

    contenedorLibros.innerHTML = "";

    if (!filtrados.length) {
        contenedorLibros.innerHTML = soloGuardados
            ? "<p>Todavía no tenés libros guardados.</p>"
            : "<p>No se encontraron libros con ese criterio.</p>";
        return;
    }

    filtrados.forEach((libro) => {
        const tarjeta = document.createElement("article");
        tarjeta.className = "libro";

        const portada = document.createElement("div");
        portada.className = "libro-portada";

        const badge = document.createElement("span");
        badge.className = "libro-badge";
        badge.textContent = libro.categoria;

        const estaGuardado = guardados.includes(libro.id);
        const btnFav = document.createElement("button");
        btnFav.type = "button";
        btnFav.className = `btn-favorito ${estaGuardado ? "guardado" : ""}`;
        btnFav.textContent = estaGuardado ? "♥" : "♡";
        btnFav.title = estaGuardado ? "Quitar de guardados" : "Guardar libro";
        btnFav.addEventListener("click", (e) => {
            e.stopPropagation();
            alternarGuardado(libro.id);
        });

        const img = document.createElement("img");
        img.src = libro.imagen;
        img.alt = libro.titulo;
        img.addEventListener("click", () => abrirDetalleLibro(libro));

        portada.append(img, badge, btnFav);

        const contenido = document.createElement("div");
        contenido.className = "libro-contenido";

        const h3 = document.createElement("h3");
        h3.textContent = libro.titulo;
        h3.addEventListener("click", () => abrirDetalleLibro(libro));

        const autor = document.createElement("p");
        autor.className = "autor";
        autor.textContent = libro.autor;

        const precio = document.createElement("p");
        precio.className = "precio";
        precio.textContent = `Gs. ${formatearGs(libro.precio)}`;

        const boton = document.createElement("button");
        boton.type = "button";
        boton.textContent = "Agregar al carrito";
        boton.addEventListener("click", () => agregarAlCarrito(libro.id, 1));

        contenido.append(h3, autor, precio, boton);
        tarjeta.append(portada, contenido);
        contenedorLibros.appendChild(tarjeta);
    });
}

// 4. LOGICA DEL CARRITO
function agregarAlCarrito(idLibro, cantidad = 1) {
    const libroEncontrado = catalogo.find((item) => item.id === idLibro);
    if (!libroEncontrado) return;

    const existente = carrito.find((item) => item.id === libroEncontrado.id);
    if (existente) {
        existente.cantidad = (existente.cantidad || 1) + cantidad;
    } else {
        carrito.push({
            id: libroEncontrado.id,
            titulo: libroEncontrado.titulo,
            precio: libroEncontrado.precio,
            cantidad
        });
    }

    guardarCarrito();
    actualizarCarrito();
    mostrarToast("Agregado al carrito ✓");
}

function cambiarCantidadCarrito(indice, delta) {
    const item = carrito[indice];
    if (!item) return;

    const nuevaCantidad = (item.cantidad || 1) + delta;
    if (nuevaCantidad <= 0) {
        carrito.splice(indice, 1);
    } else {
        item.cantidad = nuevaCantidad;
    }

    guardarCarrito();
    actualizarCarrito();
}

function eliminarDelCarrito(indice) {
    carrito.splice(indice, 1);
    guardarCarrito();
    actualizarCarrito();
}

function actualizarCarrito() {
    const totalUnidades = carrito.reduce((acc, item) => acc + (item.cantidad || 1), 0);
    if (contadorCarrito) contadorCarrito.textContent = String(totalUnidades);

    if (!carrito.length) {
        if (itemsCarrito) itemsCarrito.innerHTML = "<p>Tu Carrito esta Vacio.</p>";
        if (precioTotal) precioTotal.textContent = "0";
        return;
    }

    let total = 0;
    if (itemsCarrito) itemsCarrito.innerHTML = "";

    carrito.forEach((item, index) => {
        const cant = item.cantidad || 1;
        const subtotal = Number(item.precio || 0) * cant;
        total += subtotal;

        const fila = document.createElement("div");
        fila.className = "item-carrito";

        const info = document.createElement("div");
        info.className = "item-carrito-info";
        info.innerHTML = `
           <span>${item.titulo}</span>
           <strong>Gs. ${formatearGs(subtotal)}</strong>
        `;

        const controles = document.createElement("div");
        controles.className = "item-carrito-controles";

        const btnMenos = document.createElement("button");
        btnMenos.type = "button";
        btnMenos.className = "btn-carrito-cant";
        btnMenos.textContent = "−";
        btnMenos.addEventListener("click", () => cambiarCantidadCarrito(index, -1));

        const spanCant = document.createElement("span");
        spanCant.className = "carrito-cant-valor";
        spanCant.textContent = String(cant);

        const btnMas = document.createElement("button");
        btnMas.type = "button";
        btnMas.className = "btn-carrito-cant";
        btnMas.textContent = "+";
        btnMas.addEventListener("click", () => cambiarCantidadCarrito(index, 1));

        const btnQuitar = document.createElement("button");
        btnQuitar.type = "button";
        btnQuitar.className = "item-carrito-quitar";
        btnQuitar.textContent = "Quitar";
        btnQuitar.addEventListener("click", () => eliminarDelCarrito(index));

        controles.append(btnMenos, spanCant, btnMas, btnQuitar);
        fila.append(info, controles);
        itemsCarrito?.appendChild(fila);
    });

    if (precioTotal) precioTotal.textContent = formatearGs(total);
}

// 5. MODAL DE DETALLE DEL LIBRO
function abrirDetalleLibro(libro) {
    if (!modalLibro) return;
    libroSeleccionado = libro;
    cantidadModal = 1;

    const img = document.getElementById("modal-img");
    const titulo = document.getElementById("modal-titulo");
    const autor = document.getElementById("modal-autor");
    const categoria = document.getElementById("modal-categoria");
    const precio = document.getElementById("modal-precio");
    const descripcion = document.getElementById("modal-descripcion");

    if (img) {
        img.src = libro.imagen;
        img.alt = libro.titulo;
    }
    if (titulo) titulo.textContent = libro.titulo;
    if (autor) autor.textContent = `Autor: ${libro.autor}`;
    if (categoria) categoria.textContent = libro.categoria;
    if (precio) precio.textContent = `Gs. ${formatearGs(libro.precio)}`;
    if (spanCantidadModal) spanCantidadModal.textContent = String(cantidadModal);
    if (descripcion) {
        descripcion.textContent =
            libro.descripcion && libro.descripcion.trim()
                ? libro.descripcion
                : "Sinopsis próximamente disponible.";
    }

    sincronizarBotonGuardarModal();
    modalLibro.classList.add("activo");
    modalLibro.setAttribute("aria-hidden", "false");
}

function cerrarDetalleLibro() {
    if (!modalLibro) return;
    modalLibro.classList.remove("activo");
    modalLibro.setAttribute("aria-hidden", "true");
}

// 6. NAVEGACION, BUSCADOR, ORDEN, MODAL, SUBIR Y COMPRA ANIMADA
btnInicio?.addEventListener("click", () => {
    soloGuardados = false;
    listaCategorias?.classList.remove("activo");
    if (inputBuscador) inputBuscador.value = "";
    actualizarContadorGuardados();
    renderizarLibros("Todos");
});

btnCategorias?.addEventListener("click", (e) => {
    e.stopPropagation();
    listaCategorias?.classList.toggle("activo");
});

botonesCategorias.forEach((boton) => {
    boton.addEventListener("click", () => {
        const cat = boton.dataset.categorias || "Todos";
        renderizarLibros(cat);
        listaCategorias?.classList.remove("activo");
    });
});

btnGuardados?.addEventListener("click", () => {
    soloGuardados = !soloGuardados;
    actualizarContadorGuardados();
    renderizarLibros(categoriaActual);
});

document.addEventListener("click", (e) => {
    if (!e.target.closest?.(".dropdown-categorias")) {
        listaCategorias?.classList.remove("activo");
    }
});

inputBuscador?.addEventListener("input", () => renderizarLibros(categoriaActual));

selectOrden?.addEventListener("change", () => {
    ordenActual = selectOrden.value;
    renderizarLibros(categoriaActual);
});

window.addEventListener("scroll", () => {
    btnSubir?.classList.toggle("visible", window.scrollY > 380);
});

btnSubir?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

btnAbrirCarrito?.addEventListener("click", () => {
    panelCarrito?.classList.add("abierto");
});

btnCerrarCarrito?.addEventListener("click", () => {
    panelCarrito?.classList.remove("abierto");
});

btnVaciarCarrito?.addEventListener("click", () => {
    if (!carrito.length) {
        mostrarToast("El carrito ya está vacío");
        return;
    }

    carrito = [];
    guardarCarrito();
    actualizarCarrito();
    mostrarToast("Carrito vaciado");
});

btnComprar?.addEventListener("click", () => {
    if (!carrito.length) {
        const textoOriginal = btnComprar.textContent;
        btnComprar.textContent = "Carrito vacío";
        setTimeout(() => {
            btnComprar.textContent = textoOriginal;
        }, 1200);
        return;
    }

    carrito = [];
    guardarCarrito();
    actualizarCarrito();

    btnComprar.textContent = "Gracias por su compra ✓";
    btnComprar.classList.add("comprado");

    clearTimeout(temporizadorCompra);
    temporizadorCompra = setTimeout(() => {
        btnComprar.classList.remove("comprado");
        btnComprar.textContent = "Comprar";
        panelCarrito?.classList.remove("abierto");
    }, 1800);
});

btnMenosModal?.addEventListener("click", () => {
    if (cantidadModal > 1) {
        cantidadModal -= 1;
        if (spanCantidadModal) spanCantidadModal.textContent = String(cantidadModal);
    }
});

btnMasModal?.addEventListener("click", () => {
    cantidadModal += 1;
    if (spanCantidadModal) spanCantidadModal.textContent = String(cantidadModal);
});

btnCerrarModalLibro?.addEventListener("click", cerrarDetalleLibro);
modalLibro?.addEventListener("click", (e) => {
    if (e.target === modalLibro) cerrarDetalleLibro();
});

btnAgregarModal?.addEventListener("click", () => {
    if (!libroSeleccionado) return;
    agregarAlCarrito(libroSeleccionado.id, cantidadModal);
    cerrarDetalleLibro();
});

btnGuardarModal?.addEventListener("click", () => {
    if (!libroSeleccionado) return;
    alternarGuardado(libroSeleccionado.id);
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        cerrarDetalleLibro();
        panelCarrito?.classList.remove("abierto");
        listaCategorias?.classList.remove("activo");
    }
});

// Carga inicial
actualizarContadorGuardados();
renderizarLibros("Todos");
actualizarCarrito();