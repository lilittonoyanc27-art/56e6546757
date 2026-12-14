export type PlayerId = 'raz' | 'profesora';

export type GameMode =
  | 'vs-profesora'
  | 'equipo'
  | 'vs-ordenador'
  | 'copa';

export type DifficultyLevel = 'facil' | 'normal' | 'campeon';

export type GameId =
  | 'adivina-numero'
  | 'batalla-matematica'
  | 'numero-misterioso'
  | 'continua-secuencia'
  | 'copa-futbol'
  | 'ruleta-suerte'
  | 'quien-soy'
  | 'verdad-mentira'
  | 'carrera-campeones'
  | 'memory-battle'
  | 'precio-justo'
  | 'el-detective'
  | 'palabras-prohibidas'
  | 'preguntas-rapidas'
  | 'encuentra-diferencias'
  | 'tres-pistas'
  | 'rey-gramatica'
  | 'escape-room'
  | 'que-prefieres'
  | 'gran-final'
  | 'contrarreloj-numeros';

export interface BilingualText {
  es: string;
  hy: string;
}

export interface GameMeta {
  id: GameId;
  number: number;
  title: string;
  titleHy: string;
  subtitle: string;
  subtitleHy: string;
  category: 'numeros' | 'arena' | 'palabras' | 'especial';
  categoryLabel: string;
  categoryLabelHy: string;
  rulesEs: string[];
  rulesHy: string[];
  exampleEs: string;
  exampleHy: string;
}

export interface PlayerProfile {
  id: PlayerId;
  name: string;
  roleEs: string;
  roleHy: string;
  avatar: string;
  score: number;
  wins: number;
  streak: number;
  oralBonuses: number;
  achievements: string[];
}

export interface MatchRecord {
  id: string;
  date: string;
  gameId: GameId;
  gameTitle: string;
  mode: GameMode;
  razPoints: number;
  profPoints: number;
  winner: 'raz' | 'profesora' | 'empate' | 'equipo';
}

export interface ReviewWord {
  id: string;
  es: string;
  hy: string;
  note?: string;
  addedAt: string;
}

export interface CustomQuestion {
  id: string;
  gameId: GameId | 'general';
  promptEs: string;
  promptHy: string;
  hintEs: string;
  hintHy: string;
  answerEs: string;
  answerHy: string;
}

export interface CustomSecret {
  id: string;
  type: 'numero' | 'palabra' | 'personaje';
  author: PlayerId;
  value: string;
  cluesEs: string[];
  cluesHy: string[];
}

export interface AppSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  timerEnabled: boolean;
  timerSeconds: number;
  difficulty: DifficultyLevel;
  speechRate: number;
  showInlineHints: boolean;
}

export interface ChampionshipState {
  active: boolean;
  playlist: GameId[];
  currentIndex: number;
  razCupPoints: number;
  profCupPoints: number;
  completedGames: GameId[];
}

export interface AppState {
  mode: GameMode;
  activeTurn: PlayerId;
  raz: PlayerProfile;
  profesora: PlayerProfile;
  teamScore: number;
  history: MatchRecord[];
  reviewWords: ReviewWord[];
  customQuestions: CustomQuestion[];
  customSecrets: CustomSecret[];
  settings: AppSettings;
  championship: ChampionshipState;
}

export interface HablamosItem {
  questionEs: string;
  questionHy: string;
  keywords: BilingualText[];
  starterEs: string;
  starterHy: string;
  shortAnswerEs: string;
  shortAnswerHy: string;
  fullAnswerEs: string;
  fullAnswerHy: string;
  teacherAnswerEs: string;
  teacherAnswerHy: string;
}

export interface GameComponentProps {
  state: AppState;
  gameMeta: GameMeta;
  onAwardPoints: (player: PlayerId | 'equipo', points: number, reasonEs: string, reasonHy?: string) => void;
  onSwapRoles: () => void;
  onFinishRound: (razEarned: number, profEarned: number) => void;
  onOpenHablamos: () => void;
  onOpenRules: () => void;
  onBackToLobby: () => void;
  onAddCustomSecret: (secret: Omit<CustomSecret, 'id'>) => void;
}

export const ASSETS = {
  arenaBackdrop: '/src/assets/images/arena_hero_backdrop_1797237535293.jpg',
  razAvatar: '/src/assets/images/avatar_raz_champion_1797237535735.jpg',
  profAvatar: '/src/assets/images/avatar_profesora_coach_1797237535096.jpg',
  trophyCup: '/src/assets/images/trophy_champions_cup_1797237535680.jpg',
};

export const ACHIEVEMENTS_CATALOG: Record<string, BilingualText> = {
  primer_punto: { es: 'Primer Gol', hy: 'Առաջին գոլը' },
  genio_numeros: { es: 'Genio de los Números', hy: 'Թվերի հանճար' },
  racha_campeon: { es: 'Racha Imparable', hy: 'Անկասելի շարք' },
  maestro_orador: { es: 'Voz de Capitán', hy: 'Կապիտանի ձայն' },
  campeon_copa: { es: 'Campeón de la Copa', hy: 'Գավաթի չեմպիոն' },
  detective_pro: { es: 'Detective Experto', hy: 'Փորձառու դետեկտիվ' },
  rey_estadio: { es: 'Rey del Estadio', hy: 'Մարզադաշտի արքա' },
  escape_master: { es: 'Maestro del Escape', hy: 'Փախուստի վարպետ' },
};

export const GAMES_CATALOG: GameMeta[] = [
  {
    id: 'adivina-numero',
    number: 1,
    title: 'ADIVINA EL NÚMERO',
    titleHy: 'Գուշակիր թիվը',
    subtitle: 'Haz preguntas en español y descubre el número secreto.',
    subtitleHy: 'Տուր հարցեր իսպաներենով և բացահայտիր գաղտնի թիվը։',
    category: 'numeros',
    categoryLabel: 'Números y Lógica',
    categoryLabelHy: 'Թվեր և տրամաբանություն',
    rulesEs: [
      'Un jugador piensa o escribe un número secreto (se oculta en la pantalla).',
      'El otro jugador hace preguntas en español: ¿Es mayor que 20? ¿Es par?',
      'El primero responde en español: Sí, es mayor / No, es menor / Estás cerca.',
      '¡Cuando adivinas el número exacto, ganas puntos y cambias de papel!'
    ],
    rulesHy: [
      'Մեկ մասնակիցը մտապահում կամ գրում է գաղտնի թիվը (այն թաքցվում է էկրանին)։',
      'Մյուս մասնակիցը հարցեր է տալիս իսպաներենով․ ¿Es mayor que 20? ¿Es par?',
      'Առաջինը պատասխանում է իսպաներենով․ Այո, ավելի մեծ է / Ոչ, ավելի փոքր է / Մոտ ես։',
      'Երբ գուշակում ես ճիշտ թիվը, ստանում ես միավորներ և դերերը փոխվում են։'
    ],
    exampleEs: '— ¿Es mayor que treinta? — Sí, es mayor. — ¿Es el número treinta y siete? — ¡Correcto!',
    exampleHy: '— Երեսունից մե՞ծ է։ — Այո՛, մեծ է։ — Երեսունյո՞թն է։ — Ճի՛շտ է։'
  },
  {
    id: 'batalla-matematica',
    number: 2,
    title: 'BATALLA MATEMÁTICA',
    titleHy: 'Մաթեմատիկական մենամարտ',
    subtitle: 'Suma, resta, multiplica, divide y compara en español.',
    subtitleHy: 'Գումարիր, հանիր, բազմապատկիր, բաժանիր և համեմատիր իսպաներենով։',
    category: 'numeros',
    categoryLabel: 'Números y Lógica',
    categoryLabelHy: 'Թվեր և տրամաբանություն',
    rulesEs: [
      'Lee la operación matemática en voz alta en español.',
      'Calcula el resultado y di el número completo en español.',
      'Usa la tabla de signos (más, menos, por, dividido entre) si necesitas ayuda.',
      'Pulsa Ver respuesta para comprobar y sumar puntos.'
    ],
    rulesHy: [
      'Բարձրաձայն կարդա մաթեմատիկական օրինակը իսպաներենով։',
      'Հաշվիր արդյունքը և ամբողջությամբ ասա թիվը իսպաներենով։',
      'Օգտագործիր նշանների աղյուսակը (գումարած, հանած, բազմապատկած, բաժանած), եթե օգնություն է պետք։',
      'Սեղմիր «Տեսնել պատասխանը»՝ ստուգելու և միավոր ստանալու համար։'
    ],
    exampleEs: '¿Cuánto es siete más ocho? — Siete más ocho es igual a quince (15).',
    exampleHy: 'Որքա՞ն է յոթին գումարած ութ։ — Յոթին գումարած ութ հավասար է տասնհինգ (15)։'
  },
  {
    id: 'numero-misterioso',
    number: 3,
    title: 'EL NÚMERO MISTERIOSO',
    titleHy: 'Խորհրդավոր թիվը',
    subtitle: 'Más de 50 enigmas numéricos con pistas progresivas.',
    subtitleHy: '50-ից ավելի թվային հանելուկներ՝ աստիճանական հուշումներով։',
    category: 'numeros',
    categoryLabel: 'Números y Lógica',
    categoryLabelHy: 'Թվեր և տրամաբանություն',
    rulesEs: [
      'Lee las pistas una por una en voz alta.',
      'Piensa qué número cumple todas las condiciones.',
      'Di el número en español antes de pulsar Ver respuesta.',
      'Si adivinas con menos pistas, ¡el reto sabe aún mejor!'
    ],
    rulesHy: [
      'Կարդա հուշումները մեկ առ մեկ բարձրաձայն։',
      'Մտածիր՝ որ թիվն է համապատասխանում բոլոր պայմաններին։',
      'Ասա թիվը իսպաներենով՝ նախքան «Տեսնել պատասխանը» սեղմելը։',
      'Եթե ավելի քիչ հուշումով գուշակես, ավելի շատ միավոր կստանաս։'
    ],
    exampleEs: 'Soy mayor que 20, menor que 30, par y soy 6 por 4. Respuesta: veinticuatro (24).',
    exampleHy: 'Ես 20-ից մեծ եմ, 30-ից փոքր, զույգ եմ և 6 անգամ 4-ի արդյունքն եմ։ Պատասխան՝ քսանչորս (24)։'
  },
  {
    id: 'continua-secuencia',
    number: 4,
    title: 'CONTINÚA LA SECUENCIA',
    titleHy: 'Շարունակիր հաջորդականությունը',
    subtitle: 'Números, colores, días, meses, letras y objetos.',
    subtitleHy: 'Թվեր, գույներ, շաբաթվա օրեր, ամիսներ, տառեր և առարկաներ։',
    category: 'numeros',
    categoryLabel: 'Números y Lógica',
    categoryLabelHy: 'Թվեր և տրամաբանություն',
    rulesEs: [
      'Observa la serie y descubre la regla lógica.',
      'Di en español el elemento que sigue en la secuencia.',
      'Explica con palabras simples por qué es esa respuesta.',
      'Gana puntos extra por explicar la regla en español.'
    ],
    rulesHy: [
      'Ուշադիր նայիր շարքին և գտիր տրամաբանական օրինաչափությունը։',
      'Իսպաներենով ասա հաջորդ տարրը։',
      'Պարզ բառերով բացատրիր, թե ինչու է պատասխանը դա։',
      'Ստացիր հավելյալ միավորներ՝ օրինաչափությունը իսպաներեն բացատրելու համար։'
    ],
    exampleEs: 'Dos, cuatro, seis, ocho... — ¡Diez! Porque sumamos dos cada vez.',
    exampleHy: 'Երկու, չորս, վեց, ութ... — Տասը։ Որովհետև ամեն անգամ գումարում ենք երկու։'
  },
  {
    id: 'copa-futbol',
    number: 5,
    title: 'LA COPA DE FÚTBOL',
    titleHy: 'Ֆուտբոլի գավաթ',
    subtitle: 'Torneo de 6 fases, penaltis interactivos y Cristiano Ronaldo.',
    subtitleHy: '6 փուլով մրցաշար, ինտերակտիվ 11-մետրանոցներ և Կրիշտիանու Ռոնալդու։',
    category: 'arena',
    categoryLabel: 'Campeonato y Acción',
    categoryLabelHy: 'Առաջնություն և խաղ',
    rulesEs: [
      'Supera las 6 fases desde Entrenamiento hasta la Gran Final.',
      'Responde a retos de fútbol: posiciones, goles, camisetas y entrevistas.',
      'Cada respuesta correcta desbloquea un penalti interactivo.',
      'Elige la esquina, dispara y supera al rival virtual Cristiano Ronaldo.'
    ],
    rulesHy: [
      'Անցիր 6 փուլ՝ Մարզումից մինչև Մեծ եզրափակիչ։',
      'Պատասխանիր ֆուտբոլային առաջադրանքներին՝ դիրքեր, գոլեր, մարզաշապիկներ և հարցազրույցներ։',
      'Յուրաքանչյուր ճիշտ պատասխան բացում է ինտերակտիվ 11-մետրանոց հարված։',
      'Ընտրիր անկյունը, հարվածիր և հաղթիր վիրտուալ մրցակից Կրիշտիանու Ռոնալդուին։'
    ],
    exampleEs: '¿Cuántos jugadores tiene un equipo en el campo? — Once jugadores. ¡Gol de penalti!',
    exampleHy: 'Քանի՞ խաղացող ունի թիմը դաշտում։ — Տասնմեկ խաղացող։ Գո՜լ 11-մետրանոցից։'
  },
  {
    id: 'ruleta-suerte',
    number: 6,
    title: 'LA RULETA DE LA SUERTE',
    titleHy: 'Հաջողության անիվ',
    subtitle: '12 categorías, puntos dobles, turno extra y retos secretos.',
    subtitleHy: '12 թեմա, կրկնակի միավորներ, լրացուցիչ քայլ և գաղտնի առաջադրանքներ։',
    category: 'arena',
    categoryLabel: 'Campeonato y Acción',
    categoryLabelHy: 'Առաջնություն և խաղ',
    rulesEs: [
      'Pulsa Girar ruleta para elegir una categoría o sector especial.',
      'Responde al reto en español con ayuda de pistas si lo necesitas.',
      'Los sectores especiales dan puntos dobles, turno extra o pista gratis.',
      'Alterna turnos entre Raz 7 y Profesora.'
    ],
    rulesHy: [
      'Սեղմիր «Պտտել անիվը»՝ թեմա կամ հատուկ սեկտոր ընտրելու համար։',
      'Պատասխանիր առաջադրանքին իսպաներենով՝ անհրաժեշտության դեպքում օգտվելով հուշումից։',
      'Հատուկ սեկտորները տալիս են կրկնակի միավոր, լրացուցիչ քայլ կամ անվճար հուշում։',
      'Հերթով խաղացեք Ռազ 7-ի և ուսուցչուհու միջև։'
    ],
    exampleEs: 'Categoría Coches: Nombra tres colores de coches en español. — Rojo, negro y amarillo.',
    exampleHy: '«Ավտոմեքենաներ» բաժին․ Անվանիր մեքենայի երեք գույն իսպաներեն։ — Կարմիր, սև և դեղին։'
  },
  {
    id: 'quien-soy',
    number: 7,
    title: '¿QUIÉN SOY?',
    titleHy: 'Ո՞վ եմ ես',
    subtitle: 'Adivina personajes, deportistas, animales, profesiones y objetos.',
    subtitleHy: 'Գուշակիր կերպարներ, մարզիկներ, կենդանիներ, մասնագիտություններ և առարկաներ։',
    category: 'arena',
    categoryLabel: 'Campeonato y Acción',
    categoryLabelHy: 'Առաջնություն և խաղ',
    rulesEs: [
      'Lee las frases descriptivas en primera persona.',
      'Adivina quién o qué es el personaje secreto.',
      'También podéis crear vuestras propias adivinanzas en modo Secreto.',
      '¡Habla en español para explicar cómo lo has descubierto!'
    ],
    rulesHy: [
      'Կարդա նկարագրական նախադասությունները առաջին դեմքով։',
      'Գուշակիր՝ ով կամ ինչ է գաղտնի կերպարը։',
      'Կարող եք նաև ինքներդ ստեղծել ձեր հանելուկները՝ «Իմ հանելուկը» բաժնում։',
      'Իսպաներենով բացատրիր՝ ինչպես կռահեցիր։'
    ],
    exampleEs: 'Juego al fútbol, llevo el número siete, soy portugués. — ¡Eres Cristiano Ronaldo!',
    exampleHy: 'Ֆուտբոլ եմ խաղում, կրում եմ 7 համարը, պորտուգալացի եմ։ — Դու Կրիշտիանու Ռոնալդուն ես։'
  },
  {
    id: 'verdad-mentira',
    number: 8,
    title: 'VERDAD O MENTIRA',
    titleHy: 'Ճի՞շտ, թե՞ սուտ',
    subtitle: 'Decide si la frase es verdadera o falsa y explica por qué.',
    subtitleHy: 'Որոշիր՝ նախադասությունը ճիշտ է, թե սուտ, և բացատրիր ինչու։',
    category: 'arena',
    categoryLabel: 'Campeonato y Acción',
    categoryLabelHy: 'Առաջնություն և խաղ',
    rulesEs: [
      'Lee la afirmación en español.',
      'Elige Verdadero o Falso.',
      'Intenta corregir las frases falsas con una oración simple en español.',
      'Comprueba la explicación y suma puntos extra por hablar.'
    ],
    rulesHy: [
      'Կարդա նախադասությունը իսպաներենով։',
      'Ընտրիր՝ Ճիշտ է (Verdadero), թե Սուտ է (Falso)։',
      'Փորձիր ուղղել սուտ նախադասությունը պարզ իսպաներենով։',
      'Ստուգիր բացատրությունը և ստացիր լրացուցիչ միավոր խոսելու համար։'
    ],
    exampleEs: 'Una semana tiene diez días. — ¡Falso! Una semana tiene siete días.',
    exampleHy: 'Շաբաթն ունի տասը օր։ — Սո՛ւտ է։ Շաբաթն ունի յոթ օր։'
  },
  {
    id: 'carrera-campeones',
    number: 9,
    title: 'CARRERA DE CAMPEONES',
    titleHy: 'Չեմպիոնների մրցավազք',
    subtitle: 'Elige tu coche, supera obstáculos y llega primero a la meta.',
    subtitleHy: 'Ընտրիր մեքենադ, հաղթահարիր խոչընդոտները և առաջինը հասիր եզրագծին։',
    category: 'arena',
    categoryLabel: 'Campeonato y Acción',
    categoryLabelHy: 'Առաջնություն և խաղ',
    rulesEs: [
      'Cada jugador elige su coche, color y número favorito.',
      'Para avanzar en el circuito, resuelve un reto rápido en español.',
      '¡Atención a los turbos (+2 casillas) y a las curvas difíciles!',
      'El primer coche en cruzar la línea de meta gana la carrera.'
    ],
    rulesHy: [
      'Յուրաքանչյուր մասնակից ընտրում է իր մեքենան, գույնը և սիրելի համարը։',
      'Մրցուղով առաջ շարժվելու համար կատարիր իսպաներեն արագ առաջադրանք։',
      'Ուշադրություն դարձրու տուրբո բոնուսներին (+2 քայլ) և դժվար շրջադարձերին։',
      'Առաջին մեքենան, որ կհատի եզրագիծը, հաղթում է մրցավազքում։'
    ],
    exampleEs: '¡Arranca el motor! Di el color de tu coche: Mi coche número 7 es negro y naranja.',
    exampleHy: 'Միացրո՛ւ շարժիչը։ Ասա քո մեքենայի գույնը․ Իմ 7 համարի մեքենան սև և նարնջագույն է։'
  },
  {
    id: 'memory-battle',
    number: 10,
    title: 'MEMORY BATTLE',
    titleHy: 'Հիշողության մենամարտ',
    subtitle: 'Encuentra las parejas y pronuncia cada palabra en español.',
    subtitleHy: 'Գտիր համապատասխան զույգերը և արտասանիր ամեն բառը իսպաներենով։',
    category: 'palabras',
    categoryLabel: 'Palabras y Mente',
    categoryLabelHy: 'Բառեր և միտք',
    rulesEs: [
      'Elige un tema de cartas: dibujos, traducción, números, verbos, países o fútbol.',
      'Abre dos cartas por turno para encontrar una pareja correcta.',
      'Al encontrar una pareja, pronuncia la palabra en voz alta en español.',
      'Quien consiga más parejas gana la ronda.'
    ],
    rulesHy: [
      'Ընտրիր քարտերի թեման՝ նկարներ, թարգմանություն, թվեր, բայեր, երկրներ կամ ֆուտբոլ։',
      'Քո հերթին բացիր երկու քարտ՝ ճիշտ զույգը գտնելու համար։',
      'Զույգը գտնելուց հետո բարձրաձայն արտասանիր իսպաներեն բառը։',
      'Ով ավելի շատ զույգ հավաքի, հաղթում է փուլում։'
    ],
    exampleEs: 'El balón ⚽ + Balón -> ¡Pareja! Di: «El balón es redondo».',
    exampleHy: 'El balón ⚽ + Գնդակ -> Զո՛ւյգ է։ Ասա․ «Գնդակը կլոր է»։'
  },
  {
    id: 'precio-justo',
    number: 11,
    title: 'EL PRECIO JUSTO',
    titleHy: 'Ճիշտ գինը',
    subtitle: 'Adivina el precio en la tienda virtual con diálogos reales.',
    subtitleHy: 'Գուշակիր ապրանքի գինը վիրտուալ խանութում՝ իրական երկխոսությամբ։',
    category: 'palabras',
    categoryLabel: 'Palabras y Mente',
    categoryLabelHy: 'Բառեր և միտք',
    rulesEs: [
      'Observa el producto de la tienda: coches, zapatillas, camisetas o comida.',
      'El comprador dice un precio en español: ¿Cuesta cincuenta euros?',
      'El vendedor responde: Es más caro / Es más barato / ¡Has acertado!',
      'Usa el diálogo guiado para practicar como en una tienda real.'
    ],
    rulesHy: [
      'Նայիր խանութի ապրանքին՝ մեքենաներ, մարզակոշիկներ, մարզաշապիկներ կամ ուտելիք։',
      'Գնորդը գին է ասում իսպաներենով․ «Հիսուն եվրո՞ արժե»։',
      'Վաճառողը պատասխանում է․ Ավելի թանկ է / Ավելի էժան է / Գուշակեցի՛ր։',
      'Օգտագործիր պատրաստի երկխոսությունը՝ ինչպես իրական խանութում։'
    ],
    exampleEs: '— ¿Cuánto cuesta la camiseta? — ¿Cuarenta euros? — Es más caro. — ¿Sesenta? — ¡Has acertado!',
    exampleHy: '— Ի՞նչ արժե մարզաշապիկը։ — Քառասուն եվրո՞։ — Ավելի թանկ է։ — Վաթսո՞ւն։ — Գուշակեցի՛ր։'
  },
  {
    id: 'el-detective',
    number: 12,
    title: 'EL DETECTIVE',
    titleHy: 'Դետեկտիվը',
    subtitle: 'Resuelve 6 misterios cortos nivel A1 analizando cada pista.',
    subtitleHy: 'Բացահայտիր A1 մակարդակի 6 դետեկտիվ պատմություն՝ վերլուծելով հուշումները։',
    category: 'palabras',
    categoryLabel: 'Palabras y Mente',
    categoryLabelHy: 'Բառեր և միտք',
    rulesEs: [
      'Elegid uno de los 6 casos misteriosos y leed la historia juntos.',
      'Abrid las pistas una por una y responded las preguntas en español.',
      'Discutid vuestra teoría antes de abrir la solución secreta.',
      'Pulsa Ver respuesta solo cuando tengáis vuestro veredicto final.'
    ],
    rulesHy: [
      'Ընտրեք 6 դետեկտիվ գործերից մեկը և միասին կարդացեք պատմությունը։',
      'Բացեք հուշումները մեկ առ մեկ և պատասխանեք հարցերին իսպաներենով։',
      'Քննարկեք ձեր վարկածը՝ նախքան գաղտնի լուծումը բացելը։',
      'Սեղմեք «Տեսնել պատասխանը» միայն վերջնական որոշումից հետո։'
    ],
    exampleEs: 'Caso: El balón desaparecido. Pregunta: ¿Quién tiene las llaves del estadio?',
    exampleHy: 'Գործ՝ Անհետացած գնդակը։ Հարց՝ Ո՞ւմ մոտ են մարզադաշտի բանալիները։'
  },
  {
    id: 'palabras-prohibidas',
    number: 13,
    title: 'PALABRAS PROHIBIDAS',
    titleHy: 'Արգելված բառեր',
    subtitle: 'Explica la palabra secreta sin usar las palabras prohibidas.',
    subtitleHy: 'Բացատրիր գաղտնի բառը՝ առանց արգելված բառերը օգտագործելու։',
    category: 'palabras',
    categoryLabel: 'Palabras y Mente',
    categoryLabelHy: 'Բառեր և միտք',
    rulesEs: [
      'Solo la persona que explica mira la tarjeta secreta.',
      'Describe la palabra en español sin decir ni la palabra ni las prohibidas.',
      'Usa las estructuras de apoyo: Es redondo / Lo usamos para... / Está en...',
      'Si el compañero adivina, ambos celebran y cambian de papel.'
    ],
    rulesHy: [
      'Գաղտնի քարտին նայում է միայն բացատրողը։',
      'Նկարագրիր բառը իսպաներենով՝ առանց բառը կամ արգելված բառերը արտասանելու։',
      'Օգտագործիր օգնող կաղապարները․ Այն կլոր է / Օգտագործում ենք... / Գտնվում է...',
      'Եթե խաղընկերը գուշակի, միավոր եք ստանում և փոխում դերերը։'
    ],
    exampleEs: 'Palabra: BALÓN. Pista: Es redondo, es un objeto deportivo y lo usamos en el estadio.',
    exampleHy: 'Բառը՝ ԳՆԴԱԿ։ Հուշում՝ Կլոր է, մարզական առարկա է և օգտագործում ենք մարզադաշտում։'
  },
  {
    id: 'preguntas-rapidas',
    number: 14,
    title: 'PREGUNTAS RÁPIDAS',
    titleHy: 'Արագ հարցեր (Բլից)',
    subtitle: '155 preguntas rápidas nivel A1 con ejemplos cortos y completos.',
    subtitleHy: '155 արագ A1 հարց՝ կարճ և ընդարձակ պատասխանների օրինակներով։',
    category: 'palabras',
    categoryLabel: 'Palabras y Mente',
    categoryLabelHy: 'Բառեր և միտք',
    rulesEs: [
      'Lee la pregunta rápida y responde primero con tus propias palabras.',
      'El temporizador es totalmente opcional: puedes activarlo o quitarlo.',
      'Pulsa Ver respuesta para ver una respuesta corta y otra más completa.',
      'La profesora también responde y pregunta: ¿Y tú?'
    ],
    rulesHy: [
      'Կարդա արագ հարցը և նախ պատասխանիր քո բառերով։',
      'Ժամաչափը պարտադիր չէ․ կարող ես միացնել կամ անջատել։',
      'Սեղմիր «Տեսնել պատասխանը»՝ տեսնելու կարճ և ընդարձակ օրինակները։',
      'Ուսուցչուհին նույնպես պատասխանում է և հարցնում․ Իսկ դո՞ւ։'
    ],
    exampleEs: '¿Qué prefieres: fútbol o baloncesto? — Prefiero el fútbol porque es emocionante.',
    exampleHy: 'Ի՞նչ ես նախընտրում՝ ֆուտբո՞լ, թե՞ բասկետբոլ։ — Նախընտրում եմ ֆուտբոլ, որովհետև հետաքրքիր է։'
  },
  {
    id: 'encuentra-diferencias',
    number: 15,
    title: 'ENCUENTRA LAS DIFERENCIAS',
    titleHy: 'Գտիր տարբերությունները',
    subtitle: '7 escenarios visuales interactivos para describir en español.',
    subtitleHy: '7 ինտերակտիվ պատկերային տեսարան՝ իսպաներենով նկարագրելու համար։',
    category: 'especial',
    categoryLabel: 'Retos Especiales',
    categoryLabelHy: 'Հատուկ մարտահրավերներ',
    rulesEs: [
      'Compara la Imagen 1 y la Imagen 2 con mucha atención.',
      'Haz clic sobre cada diferencia que encuentres en la Imagen 2.',
      'Describe la diferencia en español usando: En la primera imagen hay... / En la segunda...',
      'Encuentra las 6 diferencias para completar la escena.'
    ],
    rulesHy: [
      'Ուշադիր համեմատիր Նկար 1-ը և Նկար 2-ը։',
      'Սեղմիր Նկար 2-ի վրա գտնված յուրաքանչյուր տարբերության վրա։',
      'Նկարագրիր տարբերությունը իսպաներենով․ Առաջին նկարում կա... / Երկրորդում...',
      'Գտիր բոլոր 6 տարբերությունները՝ տեսարանն ավարտելու համար։'
    ],
    exampleEs: 'En la primera imagen el coche es rojo, pero en la segunda imagen el coche es naranja.',
    exampleHy: 'Առաջին նկարում մեքենան կարմիր է, բայց երկրորդ նկարում մեքենան նարնջագույն է։'
  },
  {
    id: 'tres-pistas',
    number: 16,
    title: 'TRES PISTAS',
    titleHy: 'Երեք հուշում',
    subtitle: 'Más de 100 acertijos: adivina pronto y gana más puntos.',
    subtitleHy: '100-ից ավելի հանելուկ․ գուշակիր շուտ և ստացիր ավելի շատ միավոր։',
    category: 'especial',
    categoryLabel: 'Retos Especiales',
    categoryLabelHy: 'Հատուկ մարտահրավերներ',
    rulesEs: [
      'Empieza viendo solo la Pista 1 (vale 30 puntos).',
      'Si necesitas ayuda, abre la Pista 2 (20 puntos) o la Pista 3 (10 puntos).',
      'Di la palabra en español antes de pulsar Ver respuesta.',
      'Cuanto antes aciertes, más puntos ganas.'
    ],
    rulesHy: [
      'Սկսիր՝ տեսնելով միայն 1-ին հուշումը (արժե 30 միավոր)։',
      'Եթե օգնություն է պետք, բացիր 2-րդ հուշումը (20 միավոր) կամ 3-րդը (10 միավոր)։',
      'Ասա բառը իսպաներենով՝ նախքան «Տեսնել պատասխանը» սեղմելը։',
      'Որքան շուտ գուշակես, այնքան շատ միավոր կստանաս։'
    ],
    exampleEs: '1. Tiene cuatro ruedas. 2. Puede ser rápido. 3. Necesita un conductor. — ¡El coche!',
    exampleHy: '1. Ունի չորս անիվ։ 2. Կարող է արագ լինել։ 3. Վարորդի կարիք ունի։ — Ավտոմեքենան։'
  },
  {
    id: 'rey-gramatica',
    number: 17,
    title: 'EL REY DE LA GRAMÁTICA',
    titleHy: 'Քերականության արքան',
    subtitle: '12 temas esenciales de A1 con ejemplos reales y explicaciones claras.',
    subtitleHy: 'A1 մակարդակի 12 հիմնական թեմա՝ կենդանի օրինակներով և պարզ բացատրությամբ։',
    category: 'especial',
    categoryLabel: 'Retos Especiales',
    categoryLabelHy: 'Հատուկ մարտահրավերներ',
    rulesEs: [
      'Elige un tema de gramática o juega en modo Mezclado.',
      'Completa la frase eligiendo la opción correcta y léela en voz alta.',
      'Si fallas, no pasa nada: verás una explicación sencilla en español y armenio.',
      '¡Sin estrés ni exámenes, solo práctica inteligente!'
    ],
    rulesHy: [
      'Ընտրիր քերականության թեման կամ խաղա «Խառը» ռեժիմով։',
      'Լրացրու նախադասությունը՝ ընտրելով ճիշտ տարբերակը, և բարձրաձայն կարդա։',
      'Եթե սխալվես, ոչինչ․ կտեսնես պարզ բացատրություն իսպաներենով և հայերենով։',
      'Առանց լարվածության ու քննության՝ միայն խելացի պրակտիկա։'
    ],
    exampleEs: 'A mí me ___ los videojuegos. — ¡gustan! (plural: los videojuegos).',
    exampleHy: 'Ինձ դուր են գալիս վիդեոխաղերը։ — gustan (հոգնակի թիվ՝ los videojuegos)։'
  },
  {
    id: 'escape-room',
    number: 18,
    title: 'ESCAPE ROOM',
    titleHy: 'Փախուստի սենյակ',
    subtitle: '5 habitaciones secretas: códigos, notas y acertijos en equipo.',
    subtitleHy: '5 գաղտնի սենյակ․ կոդեր, նամակներ և հանելուկներ՝ թիմով լուծելու համար։',
    category: 'especial',
    categoryLabel: 'Retos Especiales',
    categoryLabelHy: 'Հատուկ մարտահրավերներ',
    rulesEs: [
      'Elegid una habitación: Estadio, Aeropuerto, Garaje, Hotel o Sala de Juegos.',
      'Resuelve los 5 candados en orden: código numérico, cálculo, nota, objeto y clave.',
      'Trabajad juntos hablando en español para abrir la puerta final.',
      'Podéis pedir pistas en cualquier candado sin perder puntos.'
    ],
    rulesHy: [
      'Ընտրեք սենյակը՝ Մարզադաշտ, Օդանավակայան, Ավտոտնակ, Հյուրանոց կամ Խաղասենյակ։',
      'Բացեք 5 կողպեքները հերթականությամբ՝ թվային կոդ, հաշվարկ, նամակ, առարկա և գաղտնաբառ։',
      'Միասին խոսեք իսպաներենով՝ վերջնական դուռը բացելու համար։',
      'Ցանկացած կողպեքի համար կարող եք հուշում վերցնել՝ առանց միավոր կորցնելու։'
    ],
    exampleEs: 'Candado 1: El número de camiseta de Cristiano multiplicado por diez. Código: 70.',
    exampleHy: 'Կողպեք 1․ Կրիշտիանուի մարզաշապիկի համարը բազմապատկած տասով։ Կոդը՝ 70։'
  },
  {
    id: 'que-prefieres',
    number: 19,
    title: '¿QUÉ PREFIERES?',
    titleHy: 'Ի՞նչ ես նախընտրում',
    subtitle: 'Elige una opción y defiende tu opinión en español.',
    subtitleHy: 'Ընտրիր տարբերակներից մեկը և հիմնավորիր կարծիքդ իսպաներենով։',
    category: 'especial',
    categoryLabel: 'Retos Especiales',
    categoryLabelHy: 'Հատուկ մարտահրավերներ',
    rulesEs: [
      'Lee las dos opciones y elige la que más te guste.',
      'No hay respuestas incorrectas: aquí ganas puntos por explicar tu opinión.',
      'Usa las frases: Prefiero... porque... / Me gusta más... / ¿Y tú?',
      'Escucha también la elección de la profesora.'
    ],
    rulesHy: [
      'Կարդա երկու տարբերակները և ընտրիր քեզ ավելի դուր եկածը։',
      'Սխալ պատասխան չկա․ այստեղ միավոր ես ստանում կարծիքդ բացատրելու համար։',
      'Օգտագործիր արտահայտությունները․ Նախընտրում եմ... որովհետև... / Ավելի շատ եմ սիրում... / Իսկ դո՞ւ։',
      'Լսիր նաև ուսուցչուհու ընտրությունը։'
    ],
    exampleEs: '¿Prefieres Ferrari o Lamborghini? — Prefiero Lamborghini porque es súper rápido.',
    exampleHy: 'Նախընտրում ես Ֆերարի՞, թե՞ Լամբորգինի։ — Նախընտրում եմ Լամբորգինի, որովհետև շատ արագ է։'
  },
  {
    id: 'gran-final',
    number: 20,
    title: 'LA GRAN FINAL',
    titleHy: 'ՄԵԾ ԵԶՐԱՓԱԿԻՉ',
    subtitle: 'El campeonato definitivo que combina todos los desafíos.',
    subtitleHy: 'Վճռորոշ առաջնություն, որը միավորում է բոլոր խաղերի մարտահրավերները։',
    category: 'especial',
    categoryLabel: 'Retos Especiales',
    categoryLabelHy: 'Հատուկ մարտահրավերներ',
    rulesEs: [
      'Supera 10 rondas variadas de todos los juegos del campeonato.',
      'Incluye matemáticas, números, fútbol, enigmas, gramática, diálogos y más.',
      'Cada ronda suma puntos al marcador de la Gran Final.',
      'Al terminar, ¡ceremonia de entrega de la Copa de Campeones!'
    ],
    rulesHy: [
      'Անցիր 10 բազմազան փուլ՝ առաջնության բոլոր խաղերից։',
      'Ներառում է մաթեմատիկա, թվեր, ֆուտբոլ, հանելուկներ, քերականություն, երկխոսություններ և այլն։',
      'Յուրաքանչյուր փուլ միավոր է ավելացնում Մեծ եզրափակչի տախտակին։',
      'Ավարտին՝ Չեմպիոնների գավաթի հանդիսավոր հանձնման արարողություն։'
    ],
    exampleEs: 'Ronda 1: Matemáticas · Ronda 2: Fútbol · Ronda 3: Tres Pistas... ¡Hasta el trofeo!',
    exampleHy: 'Փուլ 1՝ Մաթեմատիկա · Փուլ 2՝ Ֆուտբոլ · Փուլ 3՝ Երեք հուշում... Մինչև գավաթը։'
  },
  {
    id: 'contrarreloj-numeros',
    number: 21,
    title: 'CONTRARRELOJ DE NÚMEROS',
    titleHy: 'Թվերի արագության մրցույթ',
    subtitle: 'Competición contra el reloj: ¿quién dice los números en español más rápido?',
    subtitleHy: 'Մրցույթ ժամանակի դեմ․ ո՞վ ավելի արագ կասի թվերը իսպաներենով։',
    category: 'numeros',
    categoryLabel: 'Números y Lógica',
    categoryLabelHy: 'Թվեր և տրամաբանություն',
    rulesEs: [
      'Elige el modo: Carrera (10, 15 o 20 números por tiempo) o Sprint (cuántos números en 30 segundos).',
      'Pulsa Empezar y di en voz alta cada número en español lo más rápido posible.',
      'Pulsa ¡Dicho! (o la barra Espaciadora) para pasar al siguiente número al instante.',
      'Cuando termine el primer jugador, cambia los papeles y compara los tiempos para coronar al más rápido.'
    ],
    rulesHy: [
      'Ընտրիր ռեժիմը՝ Մրցավազք (10, 15 կամ 20 թիվ՝ ժամանակով) կամ Սպրինտ (քանի թիվ 30 վայրկյանում)։',
      'Սեղմիր «Սկսել» և հնարավորինս արագ բարձրաձայն ասա յուրաքանչյուր թիվը իսպաներենով։',
      'Սեղմիր «Ասացի՛» (կամ Space ստեղնը)՝ անմիջապես հաջորդ թվին անցնելու համար։',
      'Առաջին մասնակցի ավարտից հետո փոխեք դերերը և համեմատեք ժամանակները՝ ամենաարագ չեմպիոնին որոշելու համար։'
    ],
    exampleEs: '47 → «cuarenta y siete» · 19 → «diecinueve» · 82 → «ochenta y dos» · Tiempo final: 12.40 s.',
    exampleHy: '47 → «cuarenta y siete» · 19 → «diecinueve» · 82 → «ochenta y dos» · Վերջնական ժամանակը՝ 12.40 վրկ։'
  },
];

export const DEFAULT_APP_STATE: AppState = {
  mode: 'vs-profesora',
  activeTurn: 'raz',
  raz: {
    id: 'raz',
    name: 'RAZ 7',
    roleEs: 'Capitán · 13 años',
    roleHy: 'Կապիտան · 13 տարեկան',
    avatar: ASSETS.razAvatar,
    score: 0,
    wins: 0,
    streak: 0,
    oralBonuses: 0,
    achievements: ['primer_punto'],
  },
  profesora: {
    id: 'profesora',
    name: 'PROFESORA',
    roleEs: 'Entrenadora y Rival',
    roleHy: 'Մարզիչ և մրցակից',
    avatar: ASSETS.profAvatar,
    score: 0,
    wins: 0,
    streak: 0,
    oralBonuses: 0,
    achievements: ['primer_punto'],
  },
  teamScore: 0,
  history: [],
  reviewWords: [
    { id: 'w1', es: 'mayor que', hy: 'ավելի մեծ քան', addedAt: new Date().toISOString() },
    { id: 'w2', es: 'delantero', hy: 'հարձակվող', addedAt: new Date().toISOString() },
    { id: 'w3', es: 'dividido entre', hy: 'բաժանած', addedAt: new Date().toISOString() },
  ],
  customQuestions: [],
  customSecrets: [],
  settings: {
    soundEnabled: true,
    musicEnabled: false,
    timerEnabled: false,
    timerSeconds: 45,
    difficulty: 'normal',
    speechRate: 0.92,
    showInlineHints: false,
  },
  championship: {
    active: false,
    playlist: ['adivina-numero', 'batalla-matematica', 'copa-futbol', 'tres-pistas', 'gran-final'],
    currentIndex: 0,
    razCupPoints: 0,
    profCupPoints: 0,
    completedGames: [],
  },
};
