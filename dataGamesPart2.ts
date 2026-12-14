// Datasets for Games 9-13: Carrera de Campeones, Memory Battle, El Precio Justo, El Detective, Palabras Prohibidas

import { BilingualText } from './types';

// GAME 9: CARRERA DE CAMPEONES
export interface RaceTrack {
  id: string;
  nameEs: string;
  nameHy: string;
  length: number;
  boosts: number[];
  obstacles: number[];
  themeAccent: string;
}

export const RACE_TRACKS: RaceTrack[] = [
  { id: 'madrid', nameEs: 'Circuito de Madrid', nameHy: 'Մադրիդի մրցուղի', length: 10, boosts: [3, 7], obstacles: [5], themeAccent: '#F97316' },
  { id: 'gta', nameEs: 'Autopista Nocturna GTA', nameHy: 'GTA Գիշերային մայրուղի', length: 10, boosts: [2, 6], obstacles: [4, 8], themeAccent: '#EAB308' },
  { id: 'estadio', nameEs: 'Ruta del Estadio', nameHy: 'Մարզադաշտի ուղի', length: 10, boosts: [4, 8], obstacles: [6], themeAccent: '#10B981' },
  { id: 'sol', nameEs: 'Carretera del Sol', nameHy: 'Արևի մայրուղի', length: 12, boosts: [3, 6, 9], obstacles: [5, 10], themeAccent: '#F59E0B' },
  { id: 'final', nameEs: 'Gran Premio Final', nameHy: 'Եզրափակիչ Գրան Պրի', length: 12, boosts: [2, 7, 10], obstacles: [4, 8, 11], themeAccent: '#EF4444' },
];

export interface RaceCarOption {
  id: string;
  name: string;
  colorEs: string;
  colorHy: string;
  hex: string;
}

export const RACE_CARS: RaceCarOption[] = [
  { id: 'lambo', name: 'Lamborghini Huracán', colorEs: 'Naranja', colorHy: 'Նարնջագույն', hex: '#F97316' },
  { id: 'ferrari', name: 'Ferrari SF90', colorEs: 'Rojo', colorHy: 'Կարմիր', hex: '#EF4444' },
  { id: 'bugatti', name: 'Bugatti Chiron', colorEs: 'Dorado', colorHy: 'Ոսկեգույն', hex: '#EAB308' },
  { id: 'porsche', name: 'Porsche 911 GT3', colorEs: 'Azul', colorHy: 'Կապույտ', hex: '#3B82F6' },
  { id: 'bmw', name: 'BMW M4', colorEs: 'Negro', colorHy: 'Սև', hex: '#71717A' },
  { id: 'mercedes', name: 'Mercedes AMG', colorEs: 'Verde', colorHy: 'Կանաչ', hex: '#10B981' },
];

export interface RaceChallenge {
  id: string;
  typeEs: string;
  typeHy: string;
  promptEs: string;
  promptHy: string;
  hintEs: string;
  hintHy: string;
  answerEs: string;
  answerHy: string;
  choicesEs: string[];
}

export const RACE_CHALLENGES: RaceChallenge[] = [
  { id: 'rc1', typeEs: 'Número', typeHy: 'Թիվ', promptEs: 'Di en español el número 77.', promptHy: 'Իսպաներեն ասա 77 թիվը։', hintEs: 'Setenta y...', hintHy: 'Setenta y...', answerEs: 'Setenta y siete.', answerHy: 'Յոթանասունյոթ։', choicesEs: ['Setenta y siete', 'Sesenta y siete'] },
  { id: 'rc2', typeEs: 'Cálculo', typeHy: 'Հաշվարկ', promptEs: '¿Cuánto es doce por tres?', promptHy: 'Որքա՞ն է տասներկու անգամ երեք։', hintEs: 'Diez por tres más seis.', hintHy: 'Տասը անգամ երեք գումարած վեց։', answerEs: 'Treinta y seis (36).', answerHy: 'Երեսունվեց (36)։', choicesEs: ['Treinta y seis', 'Treinta y dos'] },
  { id: 'rc3', typeEs: 'Color', typeHy: 'Գույն', promptEs: '¿De qué color es el semáforo cuando puedes avanzar?', promptHy: 'Ի՞նչ գույնի է լուսացույցը, երբ կարող ես առաջ գնալ։', hintEs: 'Como el campo de fútbol.', hintHy: 'Ֆուտբոլի դաշտի գույնն է։', answerEs: 'Verde.', answerHy: 'Կանաչ։', choicesEs: ['Verde', 'Rojo'] },
  { id: 'rc4', typeEs: 'Frase', typeHy: 'Նախադասություն', promptEs: 'Haz una frase simple con la palabra COCHE.', promptHy: 'Կազմիր պարզ նախադասություն COCHE (մեքենա) բառով։', hintEs: 'Mi coche es... / Me gusta el coche...', hintHy: 'Իմ մեքենան... / Ինձ դուր է գալիս մեքենան...', answerEs: 'Mi coche es muy rápido y moderno.', answerHy: 'Իմ մեքենան շատ արագ և ժամանակակից է։', choicesEs: ['Mi coche es rápido', 'Mi coche es verde'] },
  { id: 'rc5', typeEs: 'Palabra', typeHy: 'Բառ', promptEs: '¿Cómo se dice «վարորդ» en español?', promptHy: 'Ինչպե՞ս է «վարորդ» բառը իսպաներենով։', hintEs: 'Empieza por C (o P de piloto).', hintHy: 'Սկսվում է C տառով (կամ P՝ piloto)։', answerEs: 'El conductor / el piloto.', answerHy: 'Վարորդը / մրցարշավորդը։', choicesEs: ['El conductor', 'El portero'] },
  { id: 'rc6', typeEs: 'Pregunta', typeHy: 'Հարց', promptEs: '¿Dónde guardamos el coche en casa?', promptHy: 'Տանը որտե՞ղ ենք պահում մեքենան։', hintEs: 'Empieza por G.', hintHy: 'Սկսվում է G տառով։', answerEs: 'En el garaje.', answerHy: 'Ավտոտնակում։', choicesEs: ['En el garaje', 'En el estadio'] },
  { id: 'rc7', typeEs: 'Cálculo', typeHy: 'Հաշվարկ', promptEs: 'Vas a 80 km/h y aceleras 40 km/h más. ¿A qué velocidad vas?', promptHy: 'Գնում ես 80 կմ/ժ արագությամբ և արագացնում ես ևս 40-ով։ Ի՞նչ արագությամբ ես գնում։', hintEs: 'Ochenta más cuarenta.', hintHy: 'Ութսունին գումարած քառասուն։', answerEs: 'Ciento veinte kilómetros por hora (120).', answerHy: 'Հարյուր քսան կմ/ժ (120)։', choicesEs: ['Ciento veinte', 'Cien'] },
  { id: 'rc8', typeEs: 'Número', typeHy: 'Թիվ', promptEs: 'Di en español el número 49.', promptHy: 'Իսպաներեն ասա 49 թիվը։', hintEs: 'Cuarenta y...', hintHy: 'Cuarenta y...', answerEs: 'Cuarenta y nueve.', answerHy: 'Քառասունինը։', choicesEs: ['Cuarenta y nueve', 'Cincuenta y nueve'] },
  { id: 'rc9', typeEs: 'Frase', typeHy: 'Նախադասություն', promptEs: 'Di dos palabras relacionadas con las carreras.', promptHy: 'Ասա մրցավազքի հետ կապված երկու բառ իսպաներենով։', hintEs: 'Velocidad, motor, ruedas, meta, pista...', hintHy: 'Արագություն, շարժիչ, անիվներ, եզրագիծ, ուղի...', answerEs: 'Velocidad y motor (o ruedas y meta).', answerHy: 'Արագություն և շարժիչ (կամ անիվներ և եզրագիծ)։', choicesEs: ['Motor y velocidad', 'Mesa y silla'] },
  { id: 'rc10', typeEs: 'Color', typeHy: 'Գույն', promptEs: '¿De qué color es la bandera de la meta en las carreras?', promptHy: 'Ի՞նչ գույների է մրցավազքի եզրագծի դրոշը։', hintEs: 'Dos colores clásicos: claro y oscuro.', hintHy: 'Երկու դասական գույն՝ բաց և մուգ։', answerEs: 'Blanca y negra.', answerHy: 'Սպիտակ և սև։', choicesEs: ['Blanca y negra', 'Roja y verde'] },
  { id: 'rc11', typeEs: 'Pregunta', typeHy: 'Հարց', promptEs: '¿Qué ciudad te gustaría explorar en un coche rápido?', promptHy: 'Ո՞ր քաղաքը կուզեիր ուսումնասիրել արագ մեքենայով։', hintEs: 'Me gustaría explorar...', hintHy: 'Ես կուզեի ուսումնասիրել...', answerEs: 'Me gustaría conducir por Madrid, Barcelona o Los Ángeles.', answerHy: 'Ես կուզեի մեքենա վարել Մադրիդում, Բարսելոնայում կամ Լոս Անջելեսում։', choicesEs: ['Madrid o Barcelona', 'Ereván'] },
  { id: 'rc12', typeEs: 'Cálculo', typeHy: 'Հաշվարկ', promptEs: '¿Cuánto es cincuenta dividido entre cinco?', promptHy: 'Որքա՞ն է հիսունը բաժանած հինգի։', hintEs: 'Cinco por diez es cincuenta.', hintHy: 'Հինգ անգամ տասը հիսուն է։', answerEs: 'Diez (10).', answerHy: 'Տասը (10)։', choicesEs: ['Diez', 'Quince'] },
];

export const RACE_EXPRESSIONS: BilingualText[] = [
  { es: '¡Arranca el motor!', hy: 'Միացրո՛ւ շարժիչը։' },
  { es: '¡A toda velocidad!', hy: 'Ամբողջ արագությամբ։' },
  { es: '¡Turbo activado! (+2)', hy: 'Տուրբոն միացված է (+2)։' },
  { es: '¡Cuidado con la curva!', hy: 'Զգո՛ւյշ շրջադարձում։' },
  { es: '¡Adelantamiento perfecto!', hy: 'Հրաշալի վազանց։' },
  { es: '¡Meta a la vista!', hy: 'Եզրագիծը արդեն երևում է։' },
];

// GAME 10: MEMORY BATTLE — 6 themed card decks
export interface MemoryPair {
  id: string;
  aEs: string;
  bEs: string;
  speak: string;
  hy: string;
}

export interface MemoryDeck {
  id: string;
  titleEs: string;
  titleHy: string;
  pairs: MemoryPair[];
}

export const MEMORY_DECKS: MemoryDeck[] = [
  {
    id: 'imagen',
    titleEs: 'Palabra y Dibujo',
    titleHy: 'Բառ և պատկեր',
    pairs: [
      { id: 'im1', aEs: '⚽', bEs: 'El balón', speak: 'El balón', hy: 'Գնդակը' },
      { id: 'im2', aEs: '🚗', bEs: 'El coche', speak: 'El coche', hy: 'Ավտոմեքենան' },
      { id: 'im3', aEs: '🏆', bEs: 'El trofeo', speak: 'El trofeo', hy: 'Գավաթը' },
      { id: 'im4', aEs: '✈️', bEs: 'El avión', speak: 'El avión', hy: 'Ինքնաթիռը' },
      { id: 'im5', aEs: '🍕', bEs: 'La pizza', speak: 'La pizza', hy: 'Պիցցան' },
      { id: 'im6', aEs: '🦁', bEs: 'El león', speak: 'El león', hy: 'Առյուծը' },
      { id: 'im7', aEs: '🎮', bEs: 'El videojuego', speak: 'El videojuego', hy: 'Վիդեոխաղը' },
      { id: 'im8', aEs: '⌚', bEs: 'El reloj', speak: 'El reloj', hy: 'Ժամացույցը' },
    ],
  },
  {
    id: 'traduccion',
    titleEs: 'Español y Armenio',
    titleHy: 'Իսպաներեն և հայերեն',
    pairs: [
      { id: 'tr1', aEs: 'Siempre', bEs: 'Միշտ', speak: 'Siempre', hy: 'Միշտ' },
      { id: 'tr2', aEs: 'Rápido', bEs: 'Արագ', speak: 'Rápido', hy: 'Արագ' },
      { id: 'tr3', aEs: 'Estadio', bEs: 'Մարզադաշտ', speak: 'Estadio', hy: 'Մարզադաշտ' },
      { id: 'tr4', aEs: 'Campeón', bEs: 'Չեմպիոն', speak: 'Campeón', hy: 'Չեմպիոն' },
      { id: 'tr5', aEs: 'Amigo', bEs: 'Ընկեր', speak: 'Amigo', hy: 'Ընկեր' },
      { id: 'tr6', aEs: 'Mochila', bEs: 'Ուսապարկ', speak: 'Mochila', hy: 'Ուսապարկ' },
      { id: 'tr7', aEs: 'Llave', bEs: 'Բանալի', speak: 'Llave', hy: 'Բանալի' },
      { id: 'tr8', aEs: 'Ciudad', bEs: 'Քաղաք', speak: 'Ciudad', hy: 'Քաղաք' },
    ],
  },
  {
    id: 'numeros',
    titleEs: 'Número y Escritura',
    titleHy: 'Թիվ և գրելաձև',
    pairs: [
      { id: 'nm1', aEs: '15', bEs: 'quince', speak: 'quince', hy: 'տասնհինգ' },
      { id: 'nm2', aEs: '24', bEs: 'veinticuatro', speak: 'veinticuatro', hy: 'քսանչորս' },
      { id: 'nm3', aEs: '37', bEs: 'treinta y siete', speak: 'treinta y siete', hy: 'երեսունյոթ' },
      { id: 'nm4', aEs: '40', bEs: 'cuarenta', speak: 'cuarenta', hy: 'քառասուն' },
      { id: 'nm5', aEs: '55', bEs: 'cincuenta y cinco', speak: 'cincuenta y cinco', hy: 'հիսունհինգ' },
      { id: 'nm6', aEs: '70', bEs: 'setenta', speak: 'setenta', hy: 'յոթանասուն' },
      { id: 'nm7', aEs: '88', bEs: 'ochenta y ocho', speak: 'ochenta y ocho', hy: 'ութսունութ' },
      { id: 'nm8', aEs: '100', bEs: 'cien', speak: 'cien', hy: 'հարյուր' },
    ],
  },
  {
    id: 'verbos',
    titleEs: 'Verbo y Acción',
    titleHy: 'Բայ և գործողություն',
    pairs: [
      { id: 'vb1', aEs: 'Correr', bEs: '🏃 Վազել', speak: 'Correr', hy: 'Վազել' },
      { id: 'vb2', aEs: 'Comer', bEs: '🍽️ Ուտել', speak: 'Comer', hy: 'Ուտել' },
      { id: 'vb3', aEs: 'Jugar', bEs: '⚽ Խաղալ', speak: 'Jugar', hy: 'Խաղալ' },
      { id: 'vb4', aEs: 'Dormir', bEs: '😴 Քնել', speak: 'Dormir', hy: 'Քնել' },
      { id: 'vb5', aEs: 'Leer', bEs: '📖 Կարդալ', speak: 'Leer', hy: 'Կարդալ' },
      { id: 'vb6', aEs: 'Conducir', bEs: '🏎️ Վարել', speak: 'Conducir', hy: 'Վարել' },
      { id: 'vb7', aEs: 'Nadar', bEs: '🏊 Լողալ', speak: 'Nadar', hy: 'Լողալ' },
      { id: 'vb8', aEs: 'Viajar', bEs: '✈️ Ճամփորդել', speak: 'Viajar', hy: 'Ճանապարհորդել' },
    ],
  },
  {
    id: 'paises',
    titleEs: 'País y Bandera',
    titleHy: 'Երկիր և դրոշ',
    pairs: [
      { id: 'pa1', aEs: '🇦🇲', bEs: 'Armenia', speak: 'Armenia', hy: 'Հայաստան' },
      { id: 'pa2', aEs: '🇪🇸', bEs: 'España', speak: 'España', hy: 'Իսպանիա' },
      { id: 'pa3', aEs: '🇵🇹', bEs: 'Portugal', speak: 'Portugal', hy: 'Պորտուգալիա' },
      { id: 'pa4', aEs: '🇦🇷', bEs: 'Argentina', speak: 'Argentina', hy: 'Արգենտինա' },
      { id: 'pa5', aEs: '🇧🇷', bEs: 'Brasil', speak: 'Brasil', hy: 'Բրազիլիա' },
      { id: 'pa6', aEs: '🇮🇹', bEs: 'Italia', speak: 'Italia', hy: 'Իտալիա' },
      { id: 'pa7', aEs: '🇫🇷', bEs: 'Francia', speak: 'Francia', hy: 'Ֆրանսիա' },
      { id: 'pa8', aEs: '🇯🇵', bEs: 'Japón', speak: 'Japón', hy: 'Ճապոնիա' },
    ],
  },
  {
    id: 'futbol',
    titleEs: 'Término de Fútbol',
    titleHy: 'Ֆուտբոլային եզրույթներ',
    pairs: [
      { id: 'ft1', aEs: 'Portero', bEs: 'Դարպասապահ', speak: 'Portero', hy: 'Դարպասապահ' },
      { id: 'ft2', aEs: 'Delantero', bEs: 'Հարձակվող', speak: 'Delantero', hy: 'Հարձակվող' },
      { id: 'ft3', aEs: 'Árbitro', bEs: 'Մրցավար', speak: 'Árbitro', hy: 'Մրցավար' },
      { id: 'ft4', aEs: 'Entrenador', bEs: 'Մարզիչ', speak: 'Entrenador', hy: 'Մարզիչ' },
      { id: 'ft5', aEs: 'Camiseta', bEs: 'Մարզաշապիկ', speak: 'Camiseta', hy: 'Մարզաշապիկ' },
      { id: 'ft6', aEs: 'Portería', bEs: 'Դարպաս', speak: 'Portería', hy: 'Դարպաս' },
      { id: 'ft7', aEs: 'Botas', bEs: 'Խաղակոշիկ', speak: 'Botas', hy: 'Խաղակոշիկ' },
      { id: 'ft8', aEs: 'Partido', bEs: 'Հանդիպում', speak: 'Partido', hy: 'Հանդիպում / խաղ' },
    ],
  },
];

// GAME 11: EL PRECIO JUSTO
export interface ShopItem {
  id: string;
  emoji: string;
  nameEs: string;
  nameHy: string;
  categoryEs: string;
  categoryHy: string;
  price: number;
  minRange: number;
  maxRange: number;
  hintEs: string;
  hintHy: string;
}

export const SHOP_ITEMS: ShopItem[] = [
  { id: 'sp1', emoji: '⚽', nameEs: 'Balón oficial de la Champions', nameHy: 'Չեմպիոնների լիգայի պաշտոնական գնդակ', categoryEs: 'Fútbol', categoryHy: 'Ֆուտբոլ', price: 45, minRange: 10, maxRange: 100, hintEs: 'Cuesta entre cuarenta y cincuenta euros.', hintHy: 'Արժե քառասունից հիսուն եվրո։' },
  { id: 'sp2', emoji: '👕', nameEs: 'Camiseta oficial número 7', nameHy: '7 համարի պաշտոնական մարզաշապիկ', categoryEs: 'Ropa deportiva', categoryHy: 'Մարզական հագուստ', price: 85, minRange: 30, maxRange: 150, hintEs: 'Cuesta entre ochenta y noventa euros.', hintHy: 'Արժե ութսունից իննսուն եվրո։' },
  { id: 'sp3', emoji: '👟', nameEs: 'Zapatillas deportivas pro', nameHy: 'Պրոֆեսիոնալ մարզակոշիկներ', categoryEs: 'Calzado', categoryHy: 'Կոշիկ', price: 120, minRange: 50, maxRange: 200, hintEs: 'Cuesta más de cien euros.', hintHy: 'Արժե հարյուր եվրոյից ավելի։' },
  { id: 'sp4', emoji: '🍕', nameEs: 'Pizza familiar de queso', nameHy: 'Ընտանեկան պանրով պիցցա', categoryEs: 'Comida', categoryHy: 'Ուտելիք', price: 14, minRange: 5, maxRange: 30, hintEs: 'Cuesta menos de veinte euros.', hintHy: 'Արժե քսան եվրոյից պակաս։' },
  { id: 'sp5', emoji: '🎮', nameEs: 'Videojuego GTA Edición Especial', nameHy: 'GTA հատուկ թողարկման վիդեոխաղ', categoryEs: 'Gaming', categoryHy: 'Խաղեր', price: 60, minRange: 20, maxRange: 100, hintEs: 'Es un número redondo entre cincuenta y setenta.', hintHy: 'Կլոր թիվ է՝ հիսունի և յոթանասունի միջև։' },
  { id: 'sp6', emoji: '🎧', nameEs: 'Auriculares gaming negros', nameHy: 'Սև խաղային ականջակալներ', categoryEs: 'Tecnología', categoryHy: 'Տեխնիկա', price: 75, minRange: 25, maxRange: 150, hintEs: 'Cuesta setenta y algo euros.', hintHy: 'Արժե յոթանասունից մի փոքր ավելի եվրո։' },
  { id: 'sp7', emoji: '🎒', nameEs: 'Mochila deportiva', nameHy: 'Մարզական ուսապարկ', categoryEs: 'Accesorios', categoryHy: 'Աքսեսուարներ', price: 35, minRange: 10, maxRange: 80, hintEs: 'Cuesta entre treinta y cuarenta euros.', hintHy: 'Արժե երեսունից քառասուն եվրո։' },
  { id: 'sp8', emoji: '🧤', nameEs: 'Guantes de portero', nameHy: 'Դարպասապահի ձեռնոցներ', categoryEs: 'Fútbol', categoryHy: 'Ֆուտբոլ', price: 28, minRange: 10, maxRange: 60, hintEs: 'Un poco menos de treinta euros.', hintHy: 'Երեսուն եվրոյից մի քիչ պակաս։' },
  { id: 'sp9', emoji: '🏎️', nameEs: 'Coche deportivo en miniatura 1:18', nameHy: 'Սպորտային մեքենայի մոդել 1:18', categoryEs: 'Coches', categoryHy: 'Մեքենաներ', price: 52, minRange: 15, maxRange: 100, hintEs: 'Un poco más de cincuenta euros.', hintHy: 'Հիսուն եվրոյից մի քիչ ավելի։' },
  { id: 'sp10', emoji: '🕶️', nameEs: 'Gafas de sol modernas', nameHy: 'Ժամանակակից արևային ակնոց', categoryEs: 'Moda', categoryHy: 'Նորաձևություն', price: 22, minRange: 5, maxRange: 50, hintEs: 'Entre veinte y veinticinco euros.', hintHy: 'Քսանից քսանհինգ եվրո։' },
  { id: 'sp11', emoji: '⌚', nameEs: 'Reloj deportivo inteligente', nameHy: 'Խելացի սպորտային ժամացույց', categoryEs: 'Tecnología', categoryHy: 'Տեխնիկա', price: 180, minRange: 80, maxRange: 300, hintEs: 'Menos de doscientos euros.', hintHy: 'Երկու հարյուր եվրոյից պակաս։' },
  { id: 'sp12', emoji: '🍔', nameEs: 'Menú hamburguesa con patatas', nameHy: 'Համբուրգերի մենյու կարտոֆիլով', categoryEs: 'Comida', categoryHy: 'Ուտելիք', price: 11, minRange: 4, maxRange: 25, hintEs: 'Como los jugadores de un equipo de fútbol.', hintHy: 'Ինչպես ֆուտբոլի թիմի խաղացողների քանակը։' },
  { id: 'sp13', emoji: '🚲', nameEs: 'Bicicleta de montaña', nameHy: 'Լեռնային հեծանիվ', categoryEs: 'Transporte', categoryHy: 'Տրանսպորտ', price: 340, minRange: 150, maxRange: 500, hintEs: 'Entre trescientos y cuatrocientos euros.', hintHy: 'Երեք հարյուրից չորս հարյուր եվրո։' },
  { id: 'sp14', emoji: '📱', nameEs: 'Funda de móvil carbono', nameHy: 'Կարբոնե հեռախոսի պատյան', categoryEs: 'Tecnología', categoryHy: 'Տեխնիկա', price: 16, minRange: 5, maxRange: 40, hintEs: 'Cuatro por cuatro euros.', hintHy: 'Չորս անգամ չորս եվրո։' },
  { id: 'sp15', emoji: '🍦', nameEs: 'Helado gigante de chocolate', nameHy: 'Շոկոլադե մեծ պաղպաղակ', categoryEs: 'Comida', categoryHy: 'Ուտելիք', price: 5, minRange: 1, maxRange: 15, hintEs: 'Menos de diez euros.', hintHy: 'Տասը եվրոյից պակաս։' },
  { id: 'sp16', emoji: '🎟️', nameEs: 'Entrada VIP para el estadio', nameHy: 'Մարզադաշտի VIP տոմս', categoryEs: 'Fútbol', categoryHy: 'Ֆուտբոլ', price: 250, minRange: 100, maxRange: 450, hintEs: 'La mitad de quinientos euros.', hintHy: 'Հինգ հարյուր եվրոյի կեսը։' },
];

export const SHOP_DIALOGUES: BilingualText[] = [
  { es: '— Hola, ¿cuánto cuesta este producto?', hy: '— Բարև ձեզ, ի՞նչ արժե այս ապրանքը։' },
  { es: '— Adivina el precio. ¿Cuánto crees que cuesta?', hy: '— Գուշակիր գինը։ Քո կարծիքով որքա՞ն արժե։' },
  { es: '— ¿Cuesta cincuenta euros?', hy: '— Հիսուն եվրո՞ արժե։' },
  { es: '— Es más caro / Cuesta más.', hy: '— Ավելի թանկ է / Ավելի շատ արժե։' },
  { es: '— Es más barato / Cuesta menos.', hy: '— Ավելի էժան է / Ավելի քիչ արժե։' },
  { es: '— ¡Has acertado! ¡Es el precio justo!', hy: '— Գուշակեցի՛ր։ Ճիշտ գինն է։' },
];

// GAME 12: EL DETECTIVE — 6 A1 mystery stories
export interface DetectiveCase {
  id: string;
  titleEs: string;
  titleHy: string;
  storyEs: string;
  storyHy: string;
  cluesEs: string[];
  cluesHy: string[];
  questionsEs: string[];
  questionsHy: string[];
  solutionEs: string;
  solutionHy: string;
}

export const DETECTIVE_CASES: DetectiveCase[] = [
  {
    id: 'det1',
    titleEs: 'El balón desaparecido',
    titleHy: 'Անհետացած գնդակը',
    storyEs: 'Es sábado por la mañana en el estadio. El partido empieza a las diez, pero el balón dorado de la final no está en el vestuario. Solo tres personas tienen llave: Carlos (el portero), Marta (la entrenadora) y Luis (el periodista).',
    storyHy: 'Շաբաթ առավոտ է մարզադաշտում։ Խաղը սկսվում է ժամը տասին, բայց եզրափակչի ոսկե գնդակը հանդերձարանում չէ։ Միայն երեք հոգի բանալի ունի՝ Կառլոսը (դարպասապահը), Մարտան (մարզիչը) և Լուիսը (լրագրողը)։',
    cluesEs: [
      'Pista 1: Carlos llega al estadio a las nueve y media, después del robo.',
      'Pista 2: Marta tiene una bolsa pequeña, solo con su libreta y un silbato.',
      'Pista 3: En el suelo del vestuario hay una tarjeta de prensa y huellas grandes hacia la sala de televisión.'
    ],
    cluesHy: [
      'Հուշում 1․ Կառլոսը մարզադաշտ է գալիս ինն անց կեսին՝ գողությունից հետո։',
      'Հուշում 2․ Մարտան փոքր պայուսակ ունի՝ մեջը միայն նոթատետր և սուլիչ։',
      'Հուշում 3․ Հանդերձարանի հատակին կա մամուլի քարտ և հետքեր դեպի հեռուստատեսային սենյակ։'
    ],
    questionsEs: [
      '¿A qué hora empieza el partido?',
      '¿Por qué no puede ser Carlos?',
      '¿Quién tomó el balón y dónde está?'
    ],
    questionsHy: [
      'Ժամը քանիսի՞ն է սկսվում խաղը։',
      'Ինչո՞ւ չի կարող լինել Կառլոսը։',
      'Ո՞վ է վերցրել գնդակը և որտե՞ղ է այն։'
    ],
    solutionEs: '¡Fue Luis, el periodista! Tomó el balón para hacer una foto en la sala de televisión y olvidó devolverlo.',
    solutionHy: 'Դա լրագրող Լուիսն էր։ Նա վերցրել էր գնդակը հեռուստատեսային սենյակում նկարելու համար և մոռացել էր վերադարձնել։',
  },
  {
    id: 'det2',
    titleEs: 'El coche misterioso',
    titleHy: 'Խորհրդավոր ավտոմեքենան',
    storyEs: 'En un garaje privado hay cuatro coches: un Ferrari rojo, un BMW negro, un Porsche azul y un Lamborghini naranja. Alguien conduce uno de los coches por la noche sin permiso.',
    storyHy: 'Մասնավոր ավտոտնակում կա չորս մեքենա՝ կարմիր Ֆերարի, սև BMW, կապույտ Պորշե և նարնջագույն Լամբորգինի։ Ինչ-որ մեկը գիշերը առանց թույլտվության վարում է մեքենաներից մեկը։',
    cluesEs: [
      'Pista 1: El motor del Ferrari y del Porsche está completamente frío.',
      'Pista 2: En la salida del garaje hay pintura naranja en una columna.',
      'Pista 3: El coche usado es italiano y tiene el número siete en la puerta.'
    ],
    cluesHy: [
      'Հուշում 1․ Ֆերարիի և Պորշեի շարժիչները լիովին սառն են։',
      'Հուշում 2․ Ավտոտնակի ելքի սյան վրա նարնջագույն ներկ կա։',
      'Հուշում 3․ Օգտագործված մեքենան իտալական է և դռան վրա 7 համարն ունի։'
    ],
    questionsEs: [
      '¿Cuántos coches hay en el garaje?',
      '¿Qué dos coches tienen el motor frío?',
      '¿Qué coche salió por la noche?'
    ],
    questionsHy: [
      'Քանի՞ մեքենա կա ավտոտնակում։',
      'Ո՞ր երկու մեքենաների շարժիչներն են սառը։',
      'Ո՞ր մեքենան է դուրս եկել գիշերը։'
    ],
    solutionEs: '¡El Lamborghini naranja! Es italiano, dejó pintura naranja y su motor todavía está caliente.',
    solutionHy: 'Նարնջագույն Լամբորգինին։ Այն իտալական է, նարնջագույն հետք է թողել, և շարժիչը դեռ տաք է։',
  },
  {
    id: 'det3',
    titleEs: 'La maleta perdida',
    titleHy: 'Կորած ճամպրուկը',
    storyEs: 'En el aeropuerto de Madrid, un equipo de fútbol pierde una maleta importante con las camisetas de la final. Hay cuatro maletas en la oficina de objetos perdidos: roja, azul, negra y amarilla.',
    storyHy: 'Մադրիդի օդանավակայանում ֆուտբոլի թիմը կորցնում է եզրափակչի մարզաշապիկներով կարևոր ճամպրուկը։ Կորած իրերի գրասենյակում չորս ճամպրուկ կա՝ կարմիր, կապույտ, սև և դեղին։',
    cluesEs: [
      'Pista 1: La maleta del equipo no es clara (no es amarilla).',
      'Pista 2: La maleta roja pesa solo tres kilos; las camisetas pesan quince kilos.',
      'Pista 3: La maleta del equipo tiene una pegatina de un avión y el color de la noche.'
    ],
    cluesHy: [
      'Հուշում 1․ Թիմի ճամպրուկը բաց գույնի չէ (դեղին չէ)։',
      'Հուշում 2․ Կարմիր ճամպրուկը կշռում է ընդամենը 3 կգ, իսկ մարզաշապիկները՝ 15 կգ։',
      'Հուշում 3․ Թիմի ճամպրուկի վրա ինքնաթիռի պիտակ կա և գիշերվա գույնն ունի։'
    ],
    questionsEs: [
      '¿Qué hay dentro de la maleta perdida?',
      '¿Cuánto pesan las camisetas?',
      '¿De qué color es la maleta correcta?'
    ],
    questionsHy: [
      'Ի՞նչ կա կորած ճամպրուկի մեջ։',
      'Որքա՞ն են կշռում մարզաշապիկները։',
      'Ի՞նչ գույնի է ճիշտ ճամպրուկը։'
    ],
    solutionEs: '¡Es la maleta negra! Pesa quince kilos y tiene el color de la noche.',
    solutionHy: 'Սև ճամպրուկն է։ Այն կշռում է 15 կգ և ունի գիշերվա գույնը։',
  },
  {
    id: 'det4',
    titleEs: 'El número secreto',
    titleHy: 'Գաղտնի թիվը',
    storyEs: 'El entrenador cierra la caja de las medallas con un código de dos cifras y escribe una nota secreta para el capitán del equipo.',
    storyHy: 'Մարզիչը փակում է մեդալների արկղը երկնիշ կոդով և գաղտնի նամակ է գրում թիմի ավագի համար։',
    cluesEs: [
      'Pista 1: La primera cifra es el número de días de una semana.',
      'Pista 2: La segunda cifra es la mitad de ocho.',
      'Pista 3: El código es mayor que setenta y es un número par.'
    ],
    cluesHy: [
      'Հուշում 1․ Առաջին թվանշանը շաբաթվա օրերի քանակն է։',
      'Հուշում 2․ Երկրորդ թվանշանը ութի կեսն է։',
      'Հուշում 3․ Կոդը յոթանասունից մեծ է և զույգ թիվ է։'
    ],
    questionsEs: [
      '¿Cuántos días tiene una semana?',
      '¿Cuál es la mitad de ocho?',
      '¿Cuál es el código completo en español?'
    ],
    questionsHy: [
      'Քանի՞ օր ունի շաբաթը։',
      'Ո՞րն է ութի կեսը։',
      'Ո՞րն է ամբողջական կոդը իսպաներենով։'
    ],
    solutionEs: '¡El código es 74 (setenta y cuatro)! Siete días y cuatro (la mitad de ocho).',
    solutionHy: 'Կոդը 74 է (setenta y cuatro)։ Յոթ օր և չորս (ութի կեսը)։',
  },
  {
    id: 'det5',
    titleEs: 'El trofeo desaparecido',
    titleHy: 'Անհետացած գավաթը',
    storyEs: 'Después de la cena del hotel, la Copa de Campeones desaparece de la mesa del restaurante. Hay tres lugares donde buscar: la piscina, la recepción y la habitación 207.',
    storyHy: 'Հյուրանոցի ընթրիքից հետո Չեմպիոնների գավաթը անհետանում է ռեստորանի սեղանից։ Կա երեք տեղ փնտրելու համար՝ լողավազանը, ընդունարանը և 207 սենյակը։',
    cluesEs: [
      'Pista 1: La piscina está cerrada desde las ocho de la tarde.',
      'Pista 2: En la recepción dicen que nadie dejó el trofeo allí.',
      'Pista 3: En el ascensor alguien pulsó el piso dos y dejó una servilleta del restaurante.'
    ],
    cluesHy: [
      'Հուշում 1․ Լողավազանը փակ է երեկոյան ժամը ութից։',
      'Հուշում 2․ Ընդունարանում ասում են, որ ոչ ոք այնտեղ գավաթ չի թողել։',
      'Հուշում 3․ Վերելակում ինչ-որ մեկը սեղմել է երկրորդ հարկը և թողել է ռեստորանի անձեռոցիկ։'
    ],
    questionsEs: [
      '¿Por qué no está en la piscina?',
      '¿Qué piso pulsaron en el ascensor?',
      '¿Dónde está el trofeo?'
    ],
    questionsHy: [
      'Ինչո՞ւ գավաթը լողավազանում չէ։',
      'Ո՞ր հարկն են սեղմել վերելակում։',
      'Որտե՞ղ է գավաթը։'
    ],
    solutionEs: '¡Está en la habitación 207 (piso dos)! El capitán la llevó allí para guardarla segura.',
    solutionHy: 'Այն 207 սենյակում է (երկրորդ հարկում)։ Ավագը տարել է այնտեղ՝ ապահով պահելու համար։',
  },
  {
    id: 'det6',
    titleEs: 'El jugador desconocido',
    titleHy: 'Անծանոթ խաղացողը',
    storyEs: 'Un futbolista misterioso llega al entrenamiento con gafas de sol y gorra negra. Nadie sabe quién es, pero habla con el entrenador sobre el próximo partido.',
    storyHy: 'Խորհրդավոր ֆուտբոլիստը մարզման է գալիս արևային ակնոցով և սև գլխարկով։ Ոչ ոք չգիտի՝ ով է նա, բայց նա մարզչի հետ խոսում է հաջորդ խաղի մասին։',
    cluesEs: [
      'Pista 1: Habla portugués y también muy buen español.',
      'Pista 2: Su coche deportivo tiene las letras CR en la matrícula.',
      'Pista 3: En su bolsa deportiva hay una camiseta con el número siete.'
    ],
    cluesHy: [
      'Հուշում 1․ Նա խոսում է պորտուգալերեն և շատ լավ իսպաներեն։',
      'Հուշում 2․ Նրա սպորտային մեքենայի համարանիշի վրա CR տառերն են։',
      'Հուշում 3․ Նրա մարզական պայուսակում կա 7 համարով մարզաշապիկ։'
    ],
    questionsEs: [
      '¿Qué lleva el jugador para esconderse?',
      '¿Qué idiomas habla?',
      '¿Quién es el jugador desconocido?'
    ],
    questionsHy: [
      'Ի՞նչ է կրում խաղացողը՝ թաքնվելու համար։',
      'Ի՞նչ լեզուներով է խոսում։',
      'Ո՞վ է անծանոթ խաղացողը։'
    ],
    solutionEs: '¡Es Cristiano Ronaldo! Vino por sorpresa para entrenar con Raz 7.',
    solutionHy: 'Կրիշտիանու Ռոնալդուն է։ Նա անակնկալ եկել էր Ռազ 7-ի հետ մարզվելու։',
  },
];

// GAME 13: PALABRAS PROHIBIDAS
export interface ForbiddenWordCard {
  id: string;
  wordEs: string;
  wordHy: string;
  forbiddenEs: string[];
  forbiddenHy: string[];
  sampleClueEs: string;
  sampleClueHy: string;
}

export const FORBIDDEN_CARDS: ForbiddenWordCard[] = [
  { id: 'fw1', wordEs: 'BALÓN', wordHy: 'Գնդակ', forbiddenEs: ['fútbol', 'gol', 'pie'], forbiddenHy: ['ֆուտբոլ', 'գոլ', 'ոտք'], sampleClueEs: 'Es redondo. Lo usamos para jugar. Es un objeto deportivo.', sampleClueHy: 'Կլոր է։ Օգտագործում ենք խաղալու համար։ Մարզական առարկա է։' },
  { id: 'fw2', wordEs: 'COCHE', wordHy: 'Ավտոմեքենա', forbiddenEs: ['ruedas', 'conducir', 'Ferrari'], forbiddenHy: ['անիվներ', 'վարել', 'Ֆերարի'], sampleClueEs: 'Es un transporte rápido con motor que está en el garaje.', sampleClueHy: 'Շարժիչով արագ տրանսպորտ է, որը գտնվում է ավտոտնակում։' },
  { id: 'fw3', wordEs: 'ESTADIO', wordHy: 'Մարզադաշտ', forbiddenEs: ['fútbol', 'partido', 'campo'], forbiddenHy: ['ֆուտբոլ', 'խաղ', 'դաշտ'], sampleClueEs: 'Es un lugar enorme con muchas personas que miran un deporte.', sampleClueHy: 'Հսկայական վայր է՝ շատ մարդկանցով, որոնք սպորտ են դիտում։' },
  { id: 'fw4', wordEs: 'PIZZA', wordHy: 'Պիցցա', forbiddenEs: ['queso', 'Italia', 'tomate'], forbiddenHy: ['պանիր', 'Իտալիա', 'լոլիկ'], sampleClueEs: 'Es una comida redonda, caliente y muy popular los fines de semana.', sampleClueHy: 'Կլոր, տաք և հանգստյան օրերին շատ սիրված ուտելիք է։' },
  { id: 'fw5', wordEs: 'AVIÓN', wordHy: 'Ինքնաթիռ', forbiddenEs: ['volar', 'cielo', 'alas'], forbiddenHy: ['թռչել', 'երկինք', 'թևեր'], sampleClueEs: 'Es un transporte muy grande que sale del aeropuerto.', sampleClueHy: 'Շատ մեծ տրանսպորտ է, որը մեկնում է օդանավակայանից։' },
  { id: 'fw6', wordEs: 'PORTERO', wordHy: 'Դարպասապահ', forbiddenEs: ['manos', 'gol', 'portería'], forbiddenHy: ['ձեռքեր', 'գոլ', 'դարպաս'], sampleClueEs: 'Es el jugador número uno del equipo y lleva guantes.', sampleClueHy: 'Թիմի 1 համարի խաղացողն է և ձեռնոցներ է կրում։' },
  { id: 'fw7', wordEs: 'RELOJ', wordHy: 'Ժամացույց', forbiddenEs: ['hora', 'tiempo', 'minutos'], forbiddenHy: ['ժամ', 'ժամանակ', 'րոպե'], sampleClueEs: 'Tiene números del uno al doce y lo llevas en la mano o en la pared.', sampleClueHy: 'Ունի թվեր մեկից տասներկու և կրում ես ձեռքիդ կամ պատին։' },
  { id: 'fw8', wordEs: 'HELADO', wordHy: 'Պաղպաղակ', forbiddenEs: ['frío', 'verano', 'chocolate'], forbiddenHy: ['սառը', 'ամառ', 'շոկոլադ'], sampleClueEs: 'Es un postre dulce que se derrite cuando hace calor.', sampleClueHy: 'Քաղցր աղանդեր է, որը հալվում է շոգին։' },
  { id: 'fw9', wordEs: 'TELÉFONO', wordHy: 'Հեռախոս', forbiddenEs: ['llamar', 'pantalla', 'móvil'], forbiddenHy: ['զանգել', 'էկրան', 'բջջային'], sampleClueEs: 'Lo llevas en el bolsillo para enviar mensajes y ver vídeos.', sampleClueHy: 'Գրպանումդ ես տանում՝ հաղորդագրություն գրելու և վիդեո դիտելու համար։' },
  { id: 'fw10', wordEs: 'LEÓN', wordHy: 'Առյուծ', forbiddenEs: ['rey', 'selva', 'gato'], forbiddenHy: ['արքա', 'ջունգլի', 'կատու'], sampleClueEs: 'Es un animal grande, amarillo y muy fuerte de África.', sampleClueHy: 'Աֆրիկայի մեծ, դեղին և շատ ուժեղ կենդանի է։' },
  { id: 'fw11', wordEs: 'DOMINGO', wordHy: 'Կիրակի', forbiddenEs: ['sábado', 'semana', 'descansar'], forbiddenHy: ['շաբաթ', 'շաբաթ (7 օր)', 'հանգստանալ'], sampleClueEs: 'Es el último día antes del lunes y no hay colegio.', sampleClueHy: 'Երկուշաբթիից առաջ վերջին օրն է, և դպրոց չկա։' },
  { id: 'fw12', wordEs: 'ESPAÑA', wordHy: 'Իսպանիա', forbiddenEs: ['Madrid', 'español', 'país'], forbiddenHy: ['Մադրիդ', 'իսպաներեն', 'երկիր'], sampleClueEs: 'Está en Europa, tiene mucha playa y clubes famosos como el Real y el Barça.', sampleClueHy: 'Եվրոպայում է, ունի շատ լողափեր և հայտնի ակումբներ՝ Ռեալ և Բարսա։' },
  { id: 'fw13', wordEs: 'VIDEOJUEGO', wordHy: 'Վիդեոխաղ', forbiddenEs: ['jugar', 'consola', 'GTA'], forbiddenHy: ['խաղալ', 'կոնսոլ', 'GTA'], sampleClueEs: 'Es una diversión moderna con pantalla, mando y misiones.', sampleClueHy: 'Ժամանակակից զվարճանք է՝ էկրանով, վահանակով և առաքելություններով։' },
  { id: 'fw14', wordEs: 'TROFEO', wordHy: 'Գավաթ', forbiddenEs: ['copa', 'ganar', 'oro'], forbiddenHy: ['գավաթ', 'հաղթել', 'ոսկի'], sampleClueEs: 'Es el premio brillante que levanta el mejor equipo en la final.', sampleClueHy: 'Փայլուն մրցանակ է, որը եզրափակչում բարձրացնում է լավագույն թիմը։' },
  { id: 'fw15', wordEs: 'MOCHILA', wordHy: 'Ուսապարկ', forbiddenEs: ['colegio', 'libros', 'bolsa'], forbiddenHy: ['դպրոց', 'գրքեր', 'պայուսակ'], sampleClueEs: 'La llevas en la espalda para guardar tus cosas y tu botella de agua.', sampleClueHy: 'Մեջքիդ ես կրում՝ իրերդ և ջրի շիշդ պահելու համար։' },
  { id: 'fw16', wordEs: 'BICICLETA', wordHy: 'Հեծանիվ', forbiddenEs: ['ruedas', 'pedales', 'dos'], forbiddenHy: ['անիվներ', 'ոտնակներ', 'երկու'], sampleClueEs: 'Es un transporte deportivo sin motor para ir por el parque.', sampleClueHy: 'Առանց շարժիչի սպորտային տրանսպորտ է՝ այգում քշելու համար։' },
  { id: 'fw17', wordEs: 'CAMISETA', wordHy: 'Մարզաշապիկ', forbiddenEs: ['ropa', 'número', 'vestir'], forbiddenHy: ['հագուստ', 'համար', 'հագնել'], sampleClueEs: 'La llevan los jugadores en el partido y tiene colores del equipo.', sampleClueHy: 'Խաղացողները հագնում են խաղի ժամանակ և ունի թիմի գույները։' },
  { id: 'fw18', wordEs: 'MÉDICO', wordHy: 'Բժիշկ', forbiddenEs: ['hospital', 'enfermo', 'medicina'], forbiddenHy: ['հիվանդանոց', 'հիվանդ', 'դեղ'], sampleClueEs: 'Es una profesión muy importante; lleva bata blanca y ayuda a las personas.', sampleClueHy: 'Շատ կարևոր մասնագիտություն է․ սպիտակ խալաթ է կրում և օգնում մարդկանց։' },
];

export const EXPLANATION_FRAMES: BilingualText[] = [
  { es: 'Es un objeto / animal / lugar / deporte...', hy: 'Այն առարկա / կենդանի / վայր / սպորտ է...' },
  { es: 'Es grande / pequeño / redondo / rápido.', hy: 'Այն մեծ / փոքր / կլոր / արագ է։' },
  { es: 'Lo usamos para...', hy: 'Այն օգտագործում ենք ... համար։' },
  { es: 'Está en...', hy: 'Գտնվում է ...-ում։' },
  { es: 'Tiene color...', hy: 'Ունի ... գույն։' },
  { es: 'Empieza por la letra...', hy: 'Սկսվում է ... տառով։' },
];
