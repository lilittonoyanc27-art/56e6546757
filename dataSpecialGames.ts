// Datasets for Games 15, 17, 18, 19 + Hablamos Juntos + Student Support System

import { BilingualText, HablamosItem } from './types';

// GAME 15: ENCUENTRA LAS DIFERENCIAS — 7 interactive SVG scenes
export interface DiffHotspot {
  id: string;
  x: number; // % 0-100
  y: number; // % 0-100
  labelEs: string;
  labelHy: string;
  descEs: string;
  descHy: string;
}

export interface DiffScene {
  id: 'estadio' | 'garaje' | 'aeropuerto' | 'supermercado' | 'hotel' | 'ciudad' | 'habitacion';
  titleEs: string;
  titleHy: string;
  differences: DiffHotspot[];
}

export const DIFF_USEFUL_PHRASES: BilingualText[] = [
  { es: 'En la primera imagen hay...', hy: 'Առաջին նկարում կա...' },
  { es: 'En la segunda imagen no hay...', hy: 'Երկրորդ նկարում չկա...' },
  { es: 'El coche es rojo, pero aquí es naranja.', hy: 'Մեքենան կարմիր է, բայց այստեղ նարնջագույն է։' },
  { es: 'La camiseta es naranja.', hy: 'Մարզաշապիկը նարնջագույն է։' },
  { es: 'Hay tres personas.', hy: 'Կա երեք մարդ։' },
  { es: 'Aquí hay un balón.', hy: 'Այստեղ գնդակ կա։' },
];

export const DIFF_SCENES: DiffScene[] = [
  {
    id: 'estadio',
    titleEs: 'El estadio de fútbol',
    titleHy: 'Ֆուտբոլի մարզադաշտ',
    differences: [
      { id: 'e1', x: 50, y: 74, labelEs: 'El balón', labelHy: 'Գնդակը', descEs: 'En la primera imagen hay un balón en el centro; en la segunda no está.', descHy: 'Առաջին նկարում կենտրոնում գնդակ կա, երկրորդում չկա։' },
      { id: 'e2', x: 25, y: 66, labelEs: 'Color de camiseta', labelHy: 'Մարզաշապիկի գույնը', descEs: 'El jugador lleva camiseta naranja en la imagen 1 y azul en la imagen 2.', descHy: 'Խաղացողը 1-ին նկարում նարնջագույն մարզաշապիկ ունի, 2-րդում՝ կապույտ։' },
      { id: 'e3', x: 50, y: 18, labelEs: 'El marcador', labelHy: 'Հաշվատախտակը', descEs: 'El marcador muestra 3-1 en la primera imagen y 7-0 en la segunda.', descHy: 'Հաշվատախտակը առաջինում ցույց է տալիս 3-1, երկրորդում՝ 7-0։' },
      { id: 'e4', x: 82, y: 20, labelEs: 'El foco derecho', labelHy: 'Աջ լուսարձակը', descEs: 'En la segunda imagen falta una luz del foco derecho.', descHy: 'Երկրորդ նկարում աջ լուսարձակի լույսը չի վառվում։' },
      { id: 'e5', x: 76, y: 68, labelEs: 'El trofeo', labelHy: 'Գավաթը', descEs: 'En la segunda imagen aparece un trofeo dorado al lado de la portería.', descHy: 'Երկրորդ նկարում դարպասի կողքին ոսկե գավաթ է հայտնվել։' },
      { id: 'e6', x: 16, y: 24, labelEs: 'La nube / luna', labelHy: 'Լուսինը', descEs: 'En la primera imagen hay luna llena; en la segunda no hay luna.', descHy: 'Առաջին նկարում լուսին կա, երկրորդում լուսին չկա։' },
    ],
  },
  {
    id: 'garaje',
    titleEs: 'El garaje con coches',
    titleHy: 'Ավտոտնակը մեքենաներով',
    differences: [
      { id: 'g1', x: 32, y: 68, labelEs: 'Color del coche 1', labelHy: '1-ին մեքենայի գույնը', descEs: 'En la primera imagen el coche es rojo; en la segunda es naranja.', descHy: 'Առաջին նկարում մեքենան կարմիր է, երկրորդում՝ նարնջագույն։' },
      { id: 'g2', x: 72, y: 70, labelEs: 'Número en la puerta', labelHy: 'Դռան համարը', descEs: 'El coche deportivo tiene número 7 en la imagen 1 y número 9 en la imagen 2.', descHy: 'Սպորտային մեքենան 1-ին նկարում 7 համարն ունի, 2-րդում՝ 9։' },
      { id: 'g3', x: 50, y: 22, labelEs: 'El reloj de pared', labelHy: 'Պատի ժամացույցը', descEs: 'En la primera imagen hay un reloj en la pared; en la segunda falta.', descHy: 'Առաջին նկարում պատին ժամացույց կա, երկրորդում չկա։' },
      { id: 'g4', x: 15, y: 42, labelEs: 'La rueda extra', labelHy: 'Պահեստային անիվը', descEs: 'En la imagen 1 hay dos ruedas en la estantería; en la 2 hay tres.', descHy: '1-ին նկարում դարակին երկու անիվ կա, 2-րդում՝ երեք։' },
      { id: 'g5', x: 84, y: 38, labelEs: 'Caja de herramientas', labelHy: 'Գործիքների արկղը', descEs: 'La caja de herramientas es amarilla en la imagen 1 y verde en la 2.', descHy: 'Գործիքների արկղը 1-ին նկարում դեղին է, 2-րդում՝ կանաչ։' },
      { id: 'g6', x: 52, y: 84, labelEs: 'El cono de carrera', labelHy: 'Մրցավազքի կոնը', descEs: 'En la segunda imagen hay un cono naranja en el suelo.', descHy: 'Երկրորդ նկարում հատակին նարնջագույն կոն կա։' },
    ],
  },
  {
    id: 'aeropuerto',
    titleEs: 'El aeropuerto',
    titleHy: 'Օդանավակայան',
    differences: [
      { id: 'a1', x: 64, y: 34, labelEs: 'El avión', labelHy: 'Ինքնաթիռը', descEs: 'En la imagen 1 el avión es blanco; en la imagen 2 tiene cola dorada.', descHy: '1-ին նկարում ինքնաթիռը սպիտակ է, 2-րդում՝ ոսկեգույն պոչով։' },
      { id: 'a2', x: 24, y: 74, labelEs: 'La maleta', labelHy: 'Ճամպրուկը', descEs: 'En la primera imagen la maleta es roja; en la segunda es azul.', descHy: 'Առաջին նկարում ճամպրուկը կարմիր է, երկրորդում՝ կապույտ։' },
      { id: 'a3', x: 46, y: 20, labelEs: 'Puerta de embarque', labelHy: 'Նստեցման դարպասը', descEs: 'La pantalla dice Puerta 7 en la imagen 1 y Puerta 12 en la imagen 2.', descHy: 'Էկրանին գրված է Դարպաս 7 առաջինում և Դարպաս 12 երկրորդում։' },
      { id: 'a4', x: 82, y: 68, labelEs: 'La planta', labelHy: 'Բույսը', descEs: 'En la segunda imagen desaparece la planta verde de la esquina.', descHy: 'Երկրորդ նկարում անկյունի կանաչ բույսը չկա։' },
      { id: 'a5', x: 18, y: 24, labelEs: 'El sol', labelHy: 'Արևը', descEs: 'En la imagen 1 hay sol por la ventana; en la imagen 2 hay una nube.', descHy: '1-ին նկարում պատուհանից արև է երևում, 2-րդում՝ ամպ։' },
      { id: 'a6', x: 52, y: 75, labelEs: 'Número de personas', labelHy: 'Մարդկանց քանակը', descEs: 'En la primera imagen hay una persona; en la segunda hay dos.', descHy: 'Առաջին նկարում մեկ մարդ կա, երկրորդում՝ երկու։' },
    ],
  },
  {
    id: 'supermercado',
    titleEs: 'El supermercado',
    titleHy: 'Սուպերմարկետ',
    differences: [
      { id: 's1', x: 24, y: 38, labelEs: 'Las manzanas', labelHy: 'Խնձորները', descEs: 'En la imagen 1 las manzanas son rojas; en la imagen 2 son verdes.', descHy: '1-ին նկարում խնձորները կարմիր են, 2-րդում՝ կանաչ։' },
      { id: 's2', x: 52, y: 38, labelEs: 'El cartel de precio', labelHy: 'Գնապիտակը', descEs: 'El precio es 5€ en la imagen 1 y 9€ en la imagen 2.', descHy: 'Գինը առաջինում 5€ է, երկրորդում՝ 9€։' },
      { id: 's3', x: 76, y: 40, labelEs: 'Botellas de agua', labelHy: 'Ջրի շշերը', descEs: 'En la primera imagen hay tres botellas; en la segunda hay solo dos.', descHy: 'Առաջին նկարում երեք շիշ կա, երկրորդում՝ միայն երկու։' },
      { id: 's4', x: 34, y: 76, labelEs: 'El carrito', labelHy: 'Սայլակը', descEs: 'En la segunda imagen hay un balón dentro del carrito.', descHy: 'Երկրորդ նկարում սայլակի մեջ գնդակ կա։' },
      { id: 's5', x: 78, y: 74, labelEs: 'La caja registradora', labelHy: 'Դրամարկղը', descEs: 'El monitor de la caja es verde en la imagen 1 y naranja en la 2.', descHy: 'Դրամարկղի էկրանը 1-ին նկարում կանաչ է, 2-րդում՝ նարնջագույն։' },
      { id: 's6', x: 50, y: 15, labelEs: 'La lámpara', labelHy: 'Լամպը', descEs: 'En la segunda imagen falta la lámpara del centro.', descHy: 'Երկրորդ նկարում մեջտեղի լամպը չկա։' },
    ],
  },
  {
    id: 'hotel',
    titleEs: 'El hotel',
    titleHy: 'Հյուրանոց',
    differences: [
      { id: 'h1', x: 50, y: 18, labelEs: 'Estrellas del hotel', labelHy: 'Հյուրանոցի աստղերը', descEs: 'En la imagen 1 el hotel tiene cinco estrellas; en la imagen 2 tiene cuatro.', descHy: '1-ին նկարում հյուրանոցը հինգ աստղ ունի, 2-րդում՝ չորս։' },
      { id: 'h2', x: 22, y: 66, labelEs: 'El sofá', labelHy: 'Բազմոցը', descEs: 'El sofá es gris en la imagen 1 y naranja en la imagen 2.', descHy: 'Բազմոցը 1-ին նկարում մոխրագույն է, 2-րդում՝ նարնջագույն։' },
      { id: 'h3', x: 52, y: 58, labelEs: 'La llave en recepción', labelHy: 'Ընդունարանի բանալին', descEs: 'En la segunda imagen hay una llave dorada encima de la recepción.', descHy: 'Երկրորդ նկարում ընդունարանի վրա ոսկե բանալի կա։' },
      { id: 'h4', x: 80, y: 56, labelEs: 'El ascensor', labelHy: 'Վերելակը', descEs: 'El ascensor indica piso 7 en la imagen 1 y piso 3 en la 2.', descHy: 'Վերելակը 1-ին նկարում 7-րդ հարկն է ցույց տալիս, 2-րդում՝ 3-րդ։' },
      { id: 'h5', x: 24, y: 34, labelEs: 'El cuadro', labelHy: 'Նկարը պատին', descEs: 'En la segunda imagen el cuadro de la pared tiene un círculo dorado.', descHy: 'Երկրորդ նկարում պատի նկարում ոսկե շրջան կա։' },
      { id: 'h6', x: 66, y: 78, labelEs: 'La alfombra', labelHy: 'Գորգը', descEs: 'La alfombra es roja en la primera imagen y azul en la segunda.', descHy: 'Գորգը առաջին նկարում կարմիր է, երկրորդում՝ կապույտ։' },
    ],
  },
  {
    id: 'ciudad',
    titleEs: 'La ciudad',
    titleHy: 'Քաղաք',
    differences: [
      { id: 'c1', x: 20, y: 40, labelEs: 'Edificio izquierdo', labelHy: 'Ձախ շենքը', descEs: 'En la imagen 2 una ventana del edificio izquierdo está apagada.', descHy: '2-րդ նկարում ձախ շենքի պատուհաններից մեկը անջատված է։' },
      { id: 'c2', x: 46, y: 78, labelEs: 'El taxi / coche', labelHy: 'Տաքսին / մեքենան', descEs: 'En la primera imagen el coche es amarillo; en la segunda es rojo.', descHy: 'Առաջին նկարում մեքենան դեղին է, երկրորդում՝ կարմիր։' },
      { id: 'c3', x: 74, y: 66, labelEs: 'El semáforo', labelHy: 'Լուսացույցը', descEs: 'El semáforo está en verde en la imagen 1 y en rojo en la imagen 2.', descHy: 'Լուսացույցը 1-ին նկարում կանաչ է, 2-րդում՝ կարմիր։' },
      { id: 'c4', x: 84, y: 24, labelEs: 'El helicóptero', labelHy: 'Ուղղաթիռը', descEs: 'En la segunda imagen vuela un helicóptero en el cielo.', descHy: 'Երկրորդ նկարում երկնքում ուղղաթիռ է թռչում։' },
      { id: 'c5', x: 54, y: 32, labelEs: 'Torre central', labelHy: 'Կենտրոնական աշտարակը', descEs: 'En la primera imagen la torre tiene antena; en la segunda no.', descHy: 'Առաջին նկարում աշտարակը ալեհավաք ունի, երկրորդում՝ ոչ։' },
      { id: 'c6', x: 16, y: 74, labelEs: 'El árbol', labelHy: 'Ծառը', descEs: 'En la imagen 1 hay un árbol verde; en la imagen 2 no hay árbol.', descHy: '1-ին նկարում կանաչ ծառ կա, 2-րդում ծառ չկա։' },
    ],
  },
  {
    id: 'habitacion',
    titleEs: 'La habitación de adolescente',
    titleHy: 'Դեռահասի սենյակ',
    differences: [
      { id: 'r1', x: 26, y: 32, labelEs: 'Póster CR7', labelHy: 'CR7 պաստառը', descEs: 'El póster tiene el número 7 en la imagen 1 y el número 10 en la 2.', descHy: 'Պաստառի վրա 1-ին նկարում 7 է, 2-րդում՝ 10։' },
      { id: 'r2', x: 72, y: 52, labelEs: 'Pantalla del ordenador', labelHy: 'Համակարգչի էկրանը', descEs: 'La pantalla es azul en la primera imagen y naranja en la segunda.', descHy: 'Էկրանը առաջին նկարում կապույտ է, երկրորդում՝ նարնջագույն։' },
      { id: 'r3', x: 24, y: 72, labelEs: 'La cama', labelHy: 'Մահճակալը', descEs: 'La manta es gris en la imagen 1 y verde en la imagen 2.', descHy: 'Վերմակը 1-ին նկարում մոխրագույն է, 2-րդում՝ կանաչ։' },
      { id: 'r4', x: 52, y: 80, labelEs: 'El balón en el suelo', labelHy: 'Հատակի գնդակը', descEs: 'En la primera imagen hay un balón; en la segunda no hay balón.', descHy: 'Առաջին նկարում գնդակ կա, երկրորդում գնդակ չկա։' },
      { id: 'r5', x: 76, y: 26, labelEs: 'Los auriculares', labelHy: 'Ականջակալները', descEs: 'En la segunda imagen hay unos auriculares dorados en la estantería.', descHy: 'Երկրորդ նկարում դարակին ոսկեգույն ականջակալներ կան։' },
      { id: 'r6', x: 50, y: 30, labelEs: 'La ventana', labelHy: 'Պատուհանը', descEs: 'En la imagen 1 es de día; en la imagen 2 es de noche con estrellas.', descHy: '1-ին նկարում ցերեկ է, 2-րդում՝ գիշեր աստղերով։' },
    ],
  },
];

// GAME 17: EL REY DE LA GRAMÁTICA — All 12 A1 topics
export interface GrammarItem {
  id: string;
  topicId: string;
  topicEs: string;
  topicHy: string;
  sentenceEs: string;
  sentenceHy: string;
  options: string[];
  correct: string;
  hintEs: string;
  hintHy: string;
  explainEs: string;
  explainHy: string;
}

export const GRAMMAR_TOPICS: { id: string; es: string; hy: string }[] = [
  { id: 'todos', es: 'Todos los temas', hy: 'Բոլոր թեմաները' },
  { id: 'ser_estar', es: 'Ser y estar', hy: 'Ser և estar' },
  { id: 'tener_hay', es: 'Tener y hay', hy: 'Tener և hay' },
  { id: 'presente', es: 'Presente', hy: 'Ներկա ժամանակ' },
  { id: 'gustar', es: 'Gustar', hy: 'Gustar (դուր գալ)' },
  { id: 'personales', es: 'Pronombres personales', hy: 'Անձնական դերանուններ' },
  { id: 'posesivos', es: 'Posesivos', hy: 'Ստացական դերանուններ' },
  { id: 'genero', es: 'Masculino y femenino', hy: 'Արական և իգական սեռ' },
  { id: 'numero', es: 'Singular y plural', hy: 'Եզակի և հոգնակի' },
  { id: 'articulos', es: 'Artículos', hy: 'Հոդեր' },
  { id: 'adjetivos', es: 'Adjetivos', hy: 'Ածականների համաձայնեցում' },
  { id: 'interrogativos', es: 'Interrogativos', hy: 'Հարցական բառեր' },
  { id: 'preposiciones', es: 'Preposiciones de lugar', hy: 'Տեղի նախդիրներ' },
];

export const GRAMMAR_ITEMS: GrammarItem[] = [
  // Ser y estar
  { id: 'gr1', topicId: 'ser_estar', topicEs: 'Ser y estar', topicHy: 'Ser և estar', sentenceEs: 'Yo ___ futbolista y estudiante.', sentenceHy: 'Ես ֆուտբոլիստ և աշակերտ եմ։', options: ['soy', 'estoy', 'es'], correct: 'soy', hintEs: 'Para profesiones o quién eres usamos SER.', hintHy: 'Մասնագիտության կամ ինքնության համար օգտագործում ենք SER։', explainEs: 'Usamos «soy» (ser) para decir quiénes somos o nuestra profesión.', explainHy: '«Soy» (ser) օգտագործում ենք՝ ասելու համար, թե ով ենք մենք։' },
  { id: 'gr2', topicId: 'ser_estar', topicEs: 'Ser y estar', topicHy: 'Ser և estar', sentenceEs: 'Mi coche deportivo ___ rojo.', sentenceHy: 'Իմ սպորտային մեքենան կարմիր է։', options: ['es', 'está', 'son'], correct: 'es', hintEs: 'El color es una característica permanente.', hintHy: 'Գույնը մշտական հատկանիշ է։', explainEs: 'Para colores y descripciones usamos «es» (ser).', explainHy: 'Գույների և նկարագրությունների համար օգտագործում ենք «es» (ser)։' },
  { id: 'gr3', topicId: 'ser_estar', topicEs: 'Ser y estar', topicHy: 'Ser և estar', sentenceEs: 'El balón ___ en el campo de fútbol.', sentenceHy: 'Գնդակը ֆուտբոլի դաշտում է։', options: ['está', 'es', 'son'], correct: 'está', hintEs: 'Para indicar dónde está algo usamos ESTAR.', hintHy: 'Տեղը ցույց տալու համար օգտագործում ենք ESTAR։', explainEs: 'Siempre usamos «estar» para decir dónde se encuentra una persona o cosa.', explainHy: 'Մարդու կամ առարկայի գտնվելու վայրի համար միշտ օգտագործում ենք «estar»։' },
  { id: 'gr4', topicId: 'ser_estar', topicEs: 'Ser y estar', topicHy: 'Ser և estar', sentenceEs: 'Hoy nosotros ___ muy contentos.', sentenceHy: 'Այսօր մենք շատ ուրախ ենք։', options: ['estamos', 'somos', 'está'], correct: 'estamos', hintEs: 'Es un estado de ánimo hoy.', hintHy: 'Այսօրվա տրամադրություն է։', explainEs: 'Para emociones del momento (contento, cansado) usamos «estar».', explainHy: 'Պահի տրամադրության համար օգտագործում ենք «estar»։' },

  // Tener y hay
  { id: 'gr5', topicId: 'tener_hay', topicEs: 'Tener y hay', topicHy: 'Tener և hay', sentenceEs: 'Nosotros ___ dos balones nuevos.', sentenceHy: 'Մենք ունենք երկու նոր գնդակ։', options: ['tenemos', 'hay', 'tiene'], correct: 'tenemos', hintEs: 'Nosotros + tener.', hintHy: 'Մենք (nosotros) + ունենալ (tener)։', explainEs: 'Con «nosotros» decimos «tenemos» (posesión).', explainHy: '«Nosotros»-ի հետ ասում ենք «tenemos» (ունենք)։' },
  { id: 'gr6', topicId: 'tener_hay', topicEs: 'Tener y hay', topicHy: 'Tener և hay', sentenceEs: 'En el estadio ___ muchas personas.', sentenceHy: 'Մարզադաշտում շատ մարդիկ կան։', options: ['hay', 'tienen', 'es'], correct: 'hay', hintEs: 'Para decir que algo existe en un lugar.', hintHy: 'Ասելու համար, որ մի տեղ ինչ-որ բան կա։', explainEs: '«Hay» sirve tanto para singular como para plural (կա / կան).', explainHy: '«Hay»-ը նշանակում է «կա / կան» և չի փոխվում հոգնակիում։' },
  { id: 'gr7', topicId: 'tener_hay', topicEs: 'Tener y hay', topicHy: 'Tener և hay', sentenceEs: 'Raz ___ trece años.', sentenceHy: 'Ռազը տասներեք տարեկան է։', options: ['tiene', 'es', 'hay'], correct: 'tiene', hintEs: 'En español la edad se dice con TENER.', hintHy: 'Իսպաներենում տարիքը ասում են TENER (ունենալ) բայով։', explainEs: 'En español decimos «tener años» (literalmente «ունենալ տարի»).', explainHy: 'Իսպաներենում տարիքի համար միշտ ասում ենք «tiene años»։' },
  { id: 'gr8', topicId: 'tener_hay', topicEs: 'Tener y hay', topicHy: 'Tener և hay', sentenceEs: 'En mi garaje ___ un coche naranja.', sentenceHy: 'Իմ ավտոտնակում մեկ նարնջագույն մեքենա կա։', options: ['hay', 'tengo', 'están'], correct: 'hay', hintEs: 'Expresa existencia en un lugar.', hintHy: 'Ցույց է տալիս, որ այնտեղ մեքենա կա։', explainEs: '«En un lugar + hay + un/una...».', explainHy: 'Տեղի հետ («ավտոտնակում կա») օգտագործում ենք «hay»։' },

  // Presente
  { id: 'gr9', topicId: 'presente', topicEs: 'Presente', topicHy: 'Ներկա ժամանակ', sentenceEs: 'Yo ___ al fútbol los sábados.', sentenceHy: 'Ես շաբաթ օրերին ֆուտբոլ եմ խաղում։', options: ['juego', 'juega', 'jugamos'], correct: 'juego', hintEs: 'Verbo jugar con YO.', hintHy: 'Jugar բայը YO (ես) դեմքով։', explainEs: 'Con «yo» el verbo jugar cambia a «juego».', explainHy: '«Yo»-ի հետ jugar բայը դառնում է «juego»։' },
  { id: 'gr10', topicId: 'presente', topicEs: 'Presente', topicHy: 'Ներկա ժամանակ', sentenceEs: 'Cristiano Ronaldo ___ muchos goles.', sentenceHy: 'Կրիշտիանու Ռոնալդուն շատ գոլեր է խփում։', options: ['marca', 'marco', 'marcan'], correct: 'marca', hintEs: 'Él (3ª persona singular).', hintHy: 'Նա (եզակի երրորդ դեմք)։', explainEs: 'Para él/ella, los verbos en -ar terminan en -a (marca).', explainHy: '«Նա» դեմքի համար -ar բայերը վերջանում են -a-ով (marca)։' },
  { id: 'gr11', topicId: 'presente', topicEs: 'Presente', topicHy: 'Ներկա ժամանակ', sentenceEs: 'Nosotros ___ español en clase.', sentenceHy: 'Մենք դասին իսպաներեն ենք խոսում։', options: ['hablamos', 'hablo', 'hablan'], correct: 'hablamos', hintEs: 'Nosotros siempre termina en -mos.', hintHy: 'Nosotros-ը միշտ վերջանում է -mos-ով։', explainEs: 'Hablar -> nosotros hablamos.', explainHy: 'Hablar -> nosotros hablamos (մենք խոսում ենք)։' },
  { id: 'gr12', topicId: 'presente', topicEs: 'Presente', topicHy: 'Ներկա ժամանակ', sentenceEs: '¿Dónde ___ tú?', sentenceHy: 'Որտե՞ղ ես ապրում դու։', options: ['vives', 'vivo', 'vive'], correct: 'vives', hintEs: 'Con TÚ casi siempre termina en -s.', hintHy: '«Դու»-ի հետ գրեթե միշտ վերջանում է -s-ով։', explainEs: 'Vivir -> tú vives.', explainHy: 'Vivir -> tú vives (դու ապրում ես)։' },

  // Gustar
  { id: 'gr13', topicId: 'gustar', topicEs: 'Gustar', topicHy: 'Gustar (դուր գալ)', sentenceEs: 'A mí me ___ los videojuegos.', sentenceHy: 'Ինձ դուր են գալիս վիդեոխաղերը։', options: ['gustan', 'gusta', 'gusto'], correct: 'gustan', hintEs: '«Los videojuegos» está en plural.', hintHy: '«Վիդեոխաղերը» հոգնակի թիվ է։', explainEs: 'Con plural (los videojuegos) usamos «gustan».', explainHy: 'Հոգնակի առարկայի հետ օգտագործում ենք «gustan»։' },
  { id: 'gr14', topicId: 'gustar', topicEs: 'Gustar', topicHy: 'Gustar (դուր գալ)', sentenceEs: 'A Raz le ___ el fútbol.', sentenceHy: 'Ռազին դուր է գալիս ֆուտբոլը։', options: ['gusta', 'gustan', 'gustas'], correct: 'gusta', hintEs: '«El fútbol» es singular.', hintHy: '«Ֆուտբոլը» եզակի թիվ է։', explainEs: 'Con singular o con un verbo usamos «gusta».', explainHy: 'Եզակի բառի կամ բայի հետ օգտագործում ենք «gusta»։' },
  { id: 'gr15', topicId: 'gustar', topicEs: 'Gustar', topicHy: 'Gustar (դուր գալ)', sentenceEs: '¿A ti ___ gustan las matemáticas?', sentenceHy: 'Քեզ դո՞ւր են գալիս մաթեմատիկան։', options: ['te', 'me', 'le'], correct: 'te', hintEs: 'A ti -> ...', hintHy: 'Քեզ (a ti) -> ...', explainEs: 'A mí ME, a ti TE, a él/ella LE.', explainHy: 'Ինձ՝ me, քեզ՝ te, նրան՝ le։' },

  // Pronombres personales
  { id: 'gr16', topicId: 'personales', topicEs: 'Pronombres personales', topicHy: 'Անձնական դերանուններ', sentenceEs: '___ eres un gran campeón.', sentenceHy: 'Դու մեծ չեմպիոն ես։', options: ['Tú', 'Yo', 'Él'], correct: 'Tú', hintEs: 'El verbo es «eres».', hintHy: 'Բայը «eres» (ես) է։', explainEs: '«Eres» siempre va con «tú».', explainHy: '«Eres»-ը միշտ օգտագործվում է «tú» (դու)-ի հետ։' },
  { id: 'gr17', topicId: 'personales', topicEs: 'Pronombres personales', topicHy: 'Անձնական դերանուններ', sentenceEs: '___ jugamos juntos en equipo.', sentenceHy: 'Մենք միասին խաղում ենք թիմում։', options: ['Nosotros', 'Ellos', 'Yo'], correct: 'Nosotros', hintEs: 'Jugamos termina en -mos.', hintHy: 'Jugamos-ը նշանակում է «խաղում ենք»։', explainEs: '«Nosotros» significa «մենք».', explainHy: '«Nosotros» նշանակում է «մենք»։' },

  // Posesivos
  { id: 'gr18', topicId: 'posesivos', topicEs: 'Posesivos', topicHy: 'Ստացական դերանուններ', sentenceEs: '___ amigos son muy simpáticos.', sentenceHy: 'Իմ ընկերները շատ համակրելի են։', options: ['Mis', 'Mi', 'Tu'], correct: 'Mis', hintEs: '«Amigos» está en plural.', hintHy: '«Ընկերները» հոգնակի է։', explainEs: 'Mi amigo (singular) -> Mis amigos (plural).', explainHy: 'Եզակի՝ mi amigo, հոգնակի՝ mis amigos։' },
  { id: 'gr19', topicId: 'posesivos', topicEs: 'Posesivos', topicHy: 'Ստացական դերանուններ', sentenceEs: '¿Cuál es ___ número favorito?', sentenceHy: 'Ո՞րն է քո սիրելի թիվը։', options: ['tu', 'tus', 'mis'], correct: 'tu', hintEs: 'Número es singular y preguntamos a ti.', hintHy: '«Թիվը» եզակի է, և հարցնում ենք քեզ։', explainEs: '«Tu» (sin tilde) significa «քո» en singular.', explainHy: '«Tu» նշանակում է «քո» եզակի գոյականի հետ։' },

  // Género
  { id: 'gr20', topicId: 'genero', topicEs: 'Masculino y femenino', topicHy: 'Արական և իգական սեռ', sentenceEs: '___ camiseta del equipo es dorada.', sentenceHy: 'Թիմի մարզաշապիկը ոսկեգույն է։', options: ['La', 'El', 'Los'], correct: 'La', hintEs: 'Camiseta termina en -a.', hintHy: 'Camiseta-ն վերջանում է -a-ով։', explainEs: 'La mayoría de las palabras en -a son femeninas y usan «la».', explainHy: '-a վերջավորությամբ բառերի մեծ մասը իգական է («la»)։' },
  { id: 'gr21', topicId: 'genero', topicEs: 'Masculino y femenino', topicHy: 'Արական և իգական սեռ', sentenceEs: '___ estadio está lleno hoy.', sentenceHy: 'Մարզադաշտը այսօր լիքն է։', options: ['El', 'La', 'Las'], correct: 'El', hintEs: 'Estadio termina en -o.', hintHy: 'Estadio-ն վերջանում է -o-ով։', explainEs: 'La mayoría de las palabras en -o son masculinas y usan «el».', explainHy: '-o վերջավորությամբ բառերի մեծ մասը արական է («el»)։' },

  // Singular y plural
  { id: 'gr22', topicId: 'numero', topicEs: 'Singular y plural', topicHy: 'Եզակի և հոգնակի', sentenceEs: 'En el campo hay dos ___.', sentenceHy: 'Դաշտում կա երկու գնդակ։', options: ['balones', 'balóns', 'balón'], correct: 'balones', hintEs: 'Las palabras terminadas en consonante añaden -es.', hintHy: 'Բաղաձայնով վերջացող բառերին ավելանում է -es։', explainEs: 'Balón termina en -n, así que el plural es «balones».', explainHy: 'Balón-ը վերջանում է բաղաձայնով, ուստի հոգնակին «balones» է։' },
  { id: 'gr23', topicId: 'numero', topicEs: 'Singular y plural', topicHy: 'Եզակի և հոգնակի', sentenceEs: 'Tengo tres ___ deportivos.', sentenceHy: 'Ես ունեմ երեք սպորտային մեքենա։', options: ['coches', 'coche', 'cochies'], correct: 'coches', hintEs: 'Coche termina en vocal -e.', hintHy: 'Coche-ն վերջանում է ձայնավորով։', explainEs: 'Las palabras terminadas en vocal añaden -s: coche -> coches.', explainHy: 'Ձայնավորով վերջացող բառերին պարզապես ավելանում է -s։' },

  // Artículos
  { id: 'gr24', topicId: 'articulos', topicEs: 'Artículos', topicHy: 'Հոդեր', sentenceEs: 'Quiero comprar ___ bicicleta nueva.', sentenceHy: 'Ուզում եմ գնել մի նոր հեծանիվ։', options: ['una', 'un', 'unos'], correct: 'una', hintEs: 'Bicicleta es femenino singular.', hintHy: 'Bicicleta-ն իգական եզակի է։', explainEs: 'Para femenino singular indefinido usamos «una».', explainHy: 'Իգական եզակի անորոշ հոդը «una» է։' },
  { id: 'gr25', topicId: 'articulos', topicEs: 'Artículos', topicHy: 'Հոդեր', sentenceEs: '___ jugadores corren rápido.', sentenceHy: 'Խաղացողները արագ են վազում։', options: ['Los', 'El', 'Las'], correct: 'Los', hintEs: 'Jugadores es masculino plural.', hintHy: 'Jugadores-ը արական հոգնակի է։', explainEs: 'El jugador -> Los jugadores.', explainHy: 'Եզակի՝ el jugador, հոգնակի՝ los jugadores։' },

  // Adjetivos
  { id: 'gr26', topicId: 'adjetivos', topicEs: 'Adjetivos', topicHy: 'Ածականների համաձայնեցում', sentenceEs: 'La pizza italiana está muy ___.', sentenceHy: 'Իտալական պիցցան շատ համեղ է։', options: ['rica', 'rico', 'ricos'], correct: 'rica', hintEs: 'La pizza es femenino singular.', hintHy: 'La pizza-ն իգական եզակի է։', explainEs: 'El adjetivo concuerda con el sustantivo: la pizza rica.', explainHy: 'Ածականը համաձայնում է գոյականի սեռի հետ՝ la pizza rica։' },
  { id: 'gr27', topicId: 'adjetivos', topicEs: 'Adjetivos', topicHy: 'Ածականների համաձայնեցում', sentenceEs: 'Los coches deportivos son muy ___.', sentenceHy: 'Սպորտային մեքենաները շատ արագ են։', options: ['rápidos', 'rápido', 'rápida'], correct: 'rápidos', hintEs: 'Los coches es masculino plural.', hintHy: 'Los coches-ը արական հոգնակի է։', explainEs: 'Plural masculino -> rápidos.', explainHy: 'Արական հոգնակիի հետ՝ rápidos։' },

  // Interrogativos
  { id: 'gr28', topicId: 'interrogativos', topicEs: 'Interrogativos', topicHy: 'Հարցական բառեր', sentenceEs: '¿___ jugadores hay en el campo?', sentenceHy: 'Քանի՞ խաղացող կա դաշտում։', options: ['Cuántos', 'Dónde', 'Quién'], correct: 'Cuántos', hintEs: 'Preguntamos por una cantidad.', hintHy: 'Հարցնում ենք քանակի մասին։', explainEs: '«Cuántos» significa «քանի» para masculino plural.', explainHy: '«Cuántos» նշանակում է «քանի՞»։' },
  { id: 'gr29', topicId: 'interrogativos', topicEs: 'Interrogativos', topicHy: 'Հարցական բառեր', sentenceEs: '¿___ es tu futbolista favorito?', sentenceHy: 'Ո՞վ է քո սիրելի ֆուտբոլիստը։', options: ['Quién', 'Dónde', 'Cuándo'], correct: 'Quién', hintEs: 'Preguntamos por una persona.', hintHy: 'Հարցնում ենք մարդու մասին։', explainEs: '«Quién» significa «ով».', explainHy: '«Quién» նշանակում է «ո՞վ»։' },
  { id: 'gr30', topicId: 'interrogativos', topicEs: 'Interrogativos', topicHy: 'Հարցական բառեր', sentenceEs: '¿___ está el trofeo dorado?', sentenceHy: 'Որտե՞ղ է ոսկե գավաթը։', options: ['Dónde', 'Qué', 'Cuánto'], correct: 'Dónde', hintEs: 'Preguntamos por un lugar.', hintHy: 'Հարցնում ենք տեղի մասին։', explainEs: '«Dónde» significa «որտեղ».', explainHy: '«Dónde» նշանակում է «որտե՞ղ»։' },

  // Preposiciones de lugar
  { id: 'gr31', topicId: 'preposiciones', topicEs: 'Preposiciones de lugar', topicHy: 'Տեղի նախդիրներ', sentenceEs: 'El trofeo está ___ de la mesa.', sentenceHy: 'Գավաթը սեղանի վրա է։', options: ['encima', 'dentro', 'entre'], correct: 'encima', hintEs: 'Sobre la superficie de la mesa.', hintHy: 'Սեղանի մակերեսի վրա։', explainEs: '«Encima de» significa «վրա».', explainHy: '«Encima de» նշանակում է «վրա»։' },
  { id: 'gr32', topicId: 'preposiciones', topicEs: 'Preposiciones de lugar', topicHy: 'Տեղի նախդիրներ', sentenceEs: 'El número 15 está ___ 14 y 16.', sentenceHy: '15 թիվը 14-ի և 16-ի միջև է։', options: ['entre', 'debajo', 'detrás'], correct: 'entre', hintEs: 'En medio de dos números.', hintHy: 'Երկու թվերի մեջտեղում։', explainEs: '«Entre» significa «միջև».', explainHy: '«Entre» նշանակում է «միջև»։' },
  { id: 'gr33', topicId: 'preposiciones', topicEs: 'Preposiciones de lugar', topicHy: 'Տեղի նախդիրներ', sentenceEs: 'Las botas están ___ de la mochila.', sentenceHy: 'Խաղակոշիկները ուսապարկի ներսում են։', options: ['dentro', 'encima', 'delante'], correct: 'dentro', hintEs: 'En el interior de la mochila.', hintHy: 'Ուսապարկի մեջ / ներսում։', explainEs: '«Dentro de» significa «ներսում / մեջ».', explainHy: '«Dentro de» նշանակում է «ներսում»։' },
];

// GAME 18: ESCAPE ROOM — 5 themed rooms × 5 puzzles
export interface EscapePuzzle {
  id: string;
  lockTitleEs: string;
  lockTitleHy: string;
  type: 'codigo' | 'mate' | 'nota' | 'objeto' | 'clave';
  promptEs: string;
  promptHy: string;
  optionsEs?: string[];
  answer: string; // normalized lowercase or number
  displayAnswerEs: string;
  displayAnswerHy: string;
  hintEs: string;
  hintHy: string;
}

export interface EscapeRoomScenario {
  id: string;
  titleEs: string;
  titleHy: string;
  introEs: string;
  introHy: string;
  puzzles: EscapePuzzle[];
}

export const ESCAPE_ROOMS: EscapeRoomScenario[] = [
  {
    id: 'estadio',
    titleEs: 'El Estadio Secreto',
    titleHy: 'Գաղտնի մարզադաշտը',
    introEs: 'El vestuario está cerrado antes de la Gran Final. Resuelve los 5 candados en español para salir al campo.',
    introHy: 'Հանդերձարանը փակ է Մեծ եզրափակչից առաջ։ Լուծիր 5 կողպեքները իսպաներենով՝ դաշտ դուրս գալու համար։',
    puzzles: [
      { id: 'er1-1', lockTitleEs: 'Candado 1 · Código numérico', lockTitleHy: 'Կողպեք 1 · Թվային կոդ', type: 'codigo', promptEs: 'El código es el número de jugadores de un equipo (11) seguido del número de Cristiano (7). Escribe el código de 3 cifras:', promptHy: 'Կոդը թիմի խաղացողների քանակն է (11), որին հաջորդում է Կրիշտիանուի համարը (7)։ Գրիր եռանիշ կոդը․', answer: '117', displayAnswerEs: '117 (ciento diecisiete)', displayAnswerHy: '117 (հարյուր տասնյոթ)', hintEs: 'Junta 11 y 7.', hintHy: 'Միացրու 11-ը և 7-ը։' },
      { id: 'er1-2', lockTitleEs: 'Candado 2 · Cálculo del marcador', lockTitleHy: 'Կողպեք 2 · Հաշվարկ', type: 'mate', promptEs: 'Un partido tiene 2 partes de 45 minutos. Si ya pasaron 30 minutos, ¿cuántos minutos quedan? Escribe el número:', promptHy: 'Խաղը 90 րոպե է։ Եթե արդեն անցել է 30 րոպե, քանի՞ րոպե է մնացել։ Գրիր թիվը․', answer: '60', displayAnswerEs: '60 (sesenta)', displayAnswerHy: '60 (վաթսուն)', hintEs: 'Noventa menos treinta.', hintHy: 'Իննսունից հանած երեսուն։' },
      { id: 'er1-3', lockTitleEs: 'Candado 3 · Nota del entrenador', lockTitleHy: 'Կողպեք 3 · Մարզչի գրությունը', type: 'nota', promptEs: 'Nota: «La llave no está en la bolsa roja ni en la azul. Está en el color del césped». ¿Dónde buscas?', promptHy: 'Գրություն․ «Բանալին ո՛չ կարմիր պայուսակում է, ո՛չ կապույտում։ Այն խոտի գույնի մեջ է»։ Որտե՞ղ փնտրել։', optionsEs: ['Bolsa verde', 'Bolsa roja', 'Bolsa negra'], answer: 'bolsa verde', displayAnswerEs: 'Bolsa verde', displayAnswerHy: 'Կանաչ պայուսակը', hintEs: 'El césped es verde.', hintHy: 'Խոտը կանաչ է։' },
      { id: 'er1-4', lockTitleEs: 'Candado 4 · Objeto misterioso', lockTitleHy: 'Կողպեք 4 · Խորհրդավոր առարկա', type: 'objeto', promptEs: '«Soy redondo, blanco y negro, y sin mí no puede empezar el partido». ¿Qué objeto abre la caja?', promptHy: '«Կլոր եմ, սպիտակ ու սև, և առանց ինձ խաղը չի սկսվի»։ Ո՞ր առարկան է բացում արկղը։', optionsEs: ['El balón', 'El reloj', 'La maleta'], answer: 'el balón', displayAnswerEs: 'El balón', displayAnswerHy: 'Գնդակը', hintEs: 'Se patea para marcar goles.', hintHy: 'Հարվածում են գոլ խփելու համար։' },
      { id: 'er1-5', lockTitleEs: 'Candado 5 · Dirección de salida', lockTitleHy: 'Կողպեք 5 · Ելքի ուղղությունը', type: 'clave', promptEs: 'Hay tres túneles: izquierda (cerrado), centro (oscuridad) y derecha (luz del estadio). ¿Qué palabra gritas para abrir?', promptHy: 'Կա երեք թունել՝ ձախ (փակ է), կենտրոն (մութ է) և աջ (մարզադաշտի լույսը)։ Ո՞ր ուղղությունն ես ընտրում։', optionsEs: ['Derecha', 'Izquierda', 'Centro'], answer: 'derecha', displayAnswerEs: '¡Derecha! (¡Puerta abierta!)', displayAnswerHy: 'Աջ (Դուռը բաց է)։', hintEs: 'Donde está la luz del estadio.', hintHy: 'Որտեղ մարզադաշտի լույսն է։' },
    ],
  },
  {
    id: 'garaje',
    titleEs: 'El Garaje Secreto GTA',
    titleHy: 'GTA Գաղտնի ավտոտնակը',
    introEs: 'La puerta automática del garaje está bloqueada. Desbloquea los 5 sistemas para arrancar el superdeportivo.',
    introHy: 'Ավտոտնակի ավտոմատ դուռը կողպված է։ Բացիր 5 համակարգերը՝ սուպերքարը գործի գցելու համար։',
    puzzles: [
      { id: 'er2-1', lockTitleEs: 'Candado 1 · Código de ruedas', lockTitleHy: 'Կողպեք 1 · Անիվների կոդը', type: 'codigo', promptEs: 'Hay 5 coches en el garaje. ¿Cuántas ruedas hay en total? Escribe el número:', promptHy: 'Ավտոտնակում 5 մեքենա կա։ Ընդամենը քանի՞ անիվ կա։ Գրիր թիվը․', answer: '20', displayAnswerEs: '20 (veinte)', displayAnswerHy: '20 (քսան)', hintEs: 'Cinco por cuatro.', hintHy: 'Հինգ անգամ չորս։' },
      { id: 'er2-2', lockTitleEs: 'Candado 2 · Velocímetro', lockTitleHy: 'Կողպեք 2 · Արագաչափ', type: 'mate', promptEs: 'Tu coche corre a 150 km/h y activas el turbo (+50 km/h). ¿Cuál es la velocidad final?', promptHy: 'Մեքենադ գնում է 150 կմ/ժ և միացնում ես տուրբոն (+50 կմ/ժ)։ Որքա՞ն է վերջնական արագությունը։', answer: '200', displayAnswerEs: '200 (doscientos)', displayAnswerHy: '200 (երկու հարյուր)', hintEs: 'Ciento cincuenta más cincuenta.', hintHy: 'Հարյուր հիսունին գումարած հիսուն։' },
      { id: 'er2-3', lockTitleEs: 'Candado 3 · Nota del mecánico', lockTitleHy: 'Կողպեք 3 · Մեխանիկի գրությունը', type: 'nota', promptEs: 'Nota: «El coche listo tiene el color del fuego y del sol mezclados». ¿Qué coche eliges?', promptHy: 'Գրություն․ «Պատրաստ մեքենան ունի կրակի և արևի խառնուրդի գույնը»։ Ո՞ր մեքենան ես ընտրում։', optionsEs: ['Coche naranja', 'Coche azul', 'Coche blanco'], answer: 'coche naranja', displayAnswerEs: 'Coche naranja', displayAnswerHy: 'Նարնջագույն մեքենան', hintEs: 'Rojo + amarillo = naranja.', hintHy: 'Կարմիր + դեղին = նարնջագույն։' },
      { id: 'er2-4', lockTitleEs: 'Candado 4 · Objeto clave', lockTitleHy: 'Կողպեք 4 · Կարևոր առարկա', type: 'objeto', promptEs: '«Soy pequeña y de metal. Sin mí el motor no arranca». ¿Qué buscas?', promptHy: '«Փոքր եմ և մետաղից։ Առանց ինձ շարժիչը չի միանա»։ Ի՞նչ ես փնտրում։', optionsEs: ['La llave', 'La mochila', 'El helado'], answer: 'la llave', displayAnswerEs: 'La llave', displayAnswerHy: 'Բանալին', hintEs: 'Abre puertas y coches.', hintHy: 'Բացում է դռներ և մեքենաներ։' },
      { id: 'er2-5', lockTitleEs: 'Candado 5 · Palabra secreta', lockTitleHy: 'Կողպեք 5 · Գաղտնի բառը', type: 'clave', promptEs: '¿Qué luz del semáforo permite salir del garaje?', promptHy: 'Լուսացույցի ո՞ր լույսն է թույլ տալիս դուրս գալ ավտոտնակից։', optionsEs: ['Verde', 'Rojo', 'Negro'], answer: 'verde', displayAnswerEs: '¡Verde! ¡Motor en marcha!', displayAnswerHy: 'Կանաչ (Շարժիչը միացված է)։', hintEs: 'El color para avanzar.', hintHy: 'Առաջ գնալու գույնը։' },
    ],
  },
  {
    id: 'aeropuerto',
    titleEs: 'El Aeropuerto Internacional',
    titleHy: 'Միջազգային օդանավակայան',
    introEs: 'El avión hacia Madrid sale pronto. Supera 5 controles en español para subir a bordo.',
    introHy: 'Դեպի Մադրիդ ինքնաթիռը շուտով թռչում է։ Անցիր 5 ստուգակետ իսպաներենով՝ ինքնաթիռ բարձրանալու համար։',
    puzzles: [
      { id: 'er3-1', lockTitleEs: 'Control 1 · Número de vuelo', lockTitleHy: 'Կետ 1 · Թռիչքի համարը', type: 'codigo', promptEs: 'El vuelo es el resultado de siete por diez. Escribe el número:', promptHy: 'Թռիչքի համարը յոթ անգամ տասն է։ Գրիր թիվը․', answer: '70', displayAnswerEs: '70 (setenta)', displayAnswerHy: '70 (յոթանասուն)', hintEs: '7 × 10.', hintHy: '7 × 10։' },
      { id: 'er3-2', lockTitleEs: 'Control 2 · Peso de maleta', lockTitleHy: 'Կետ 2 · Ճամպրուկի քաշը', type: 'mate', promptEs: 'El límite es 23 kilos. Tu maleta pesa 15 kilos. ¿Cuántos kilos más puedes poner?', promptHy: 'Սահմանաչափը 23 կգ է։ Ճամպրուկդ կշռում է 15 կգ։ Եվս քանի՞ կգ կարող ես դնել։', answer: '8', displayAnswerEs: '8 (ocho kilos)', displayAnswerHy: '8 (ութ կիլոգրամ)', hintEs: 'Veintitrés menos quince.', hintHy: 'Քսաներեքից հանած տասնհինգ։' },
      { id: 'er3-3', lockTitleEs: 'Control 3 · Nota en la pantalla', lockTitleHy: 'Կետ 3 · Էկրանի գրությունը', type: 'nota', promptEs: '«El vuelo a España sale por la puerta con el día después del sábado». ¿Qué palabra buscas?', promptHy: '«Դեպի Իսպանիա թռիչքը շաբաթից հետո եկող օրվա դարպասից է»։ Ո՞ր բառն ես փնտրում։', optionsEs: ['Domingo', 'Martes', 'Jueves'], answer: 'domingo', displayAnswerEs: 'Domingo', displayAnswerHy: 'Կիրակի', hintEs: 'Sábado, ...', hintHy: 'Շաբաթ, ...' },
      { id: 'er3-4', lockTitleEs: 'Control 4 · Objeto del viajero', lockTitleHy: 'Կետ 4 · Ճամփորդի առարկան', type: 'objeto', promptEs: '«Tiene ruedas y guarda tu ropa para el viaje». ¿Qué objeto es?', promptHy: '«Անիվներ ունի և պահում է հագուստդ ճամփորդության համար»։ Ի՞նչ է։', optionsEs: ['La maleta', 'La mesa', 'El árbitro'], answer: 'la maleta', displayAnswerEs: 'La maleta', displayAnswerHy: 'Ճամպրուկը', hintEs: 'Se lleva al aeropuerto.', hintHy: 'Տանում են օդանավակայան։' },
      { id: 'er3-5', lockTitleEs: 'Control 5 · Destino final', lockTitleHy: 'Կետ 5 · Վերջնական ուղղություն', type: 'clave', promptEs: '¿Cuál es la capital de España?', promptHy: 'Ո՞րն է Իսպանիայի մայրաքաղաքը։', optionsEs: ['Madrid', 'París', 'Roma'], answer: 'madrid', displayAnswerEs: '¡Madrid! ¡Buen viaje!', displayAnswerHy: 'Մադրիդ (Բարի ճանապարհ)։', hintEs: 'La ciudad del Santiago Bernabéu.', hintHy: 'Սանտիագո Բեռնաբեուի քաղաքը։' },
    ],
  },
  {
    id: 'hotel',
    titleEs: 'El Hotel Misterioso',
    titleHy: 'Խորհրդավոր հյուրանոցը',
    introEs: 'La tarjeta de tu habitación VIP está bloqueada. Resuelve 5 pistas para abrir la suite del campeón.',
    introHy: 'Քո VIP սենյակի քարտը կողպված է։ Լուծիր 5 հուշումները՝ չեմպիոնի սենյակը բացելու համար։',
    puzzles: [
      { id: 'er4-1', lockTitleEs: 'Candado 1 · Número de piso', lockTitleHy: 'Կողպեք 1 · Հարկի համարը', type: 'codigo', promptEs: 'Tu habitación está en el piso que resulta de 36 dividido entre 4. Escribe el número:', promptHy: 'Սենյակդ այն հարկում է, որը 36-ը բաժանած 4-ի արդյունքն է։ Գրիր թիվը․', answer: '9', displayAnswerEs: '9 (piso nueve)', displayAnswerHy: '9 (իններորդ հարկ)', hintEs: '¿Qué número por 4 es 36?', hintHy: 'Ո՞ր թիվը անգամ 4 է 36։' },
      { id: 'er4-2', lockTitleEs: 'Candado 2 · Precio de la cena', lockTitleHy: 'Կողպեք 2 · Ընթրիքի գինը', type: 'mate', promptEs: 'Dos pizzas cuestan 14 euros cada una. ¿Cuánto cuestan las dos juntas?', promptHy: 'Երկու պիցցաներից ամեն մեկն արժե 14 եվրո։ Երկուսը միասին որքա՞ն արժեն։', answer: '28', displayAnswerEs: '28 (veintiocho euros)', displayAnswerHy: '28 (քսանութ եվրո)', hintEs: 'Catorce más catorce.', hintHy: 'Տասնչորսին գումարած տասնչորս։' },
      { id: 'er4-3', lockTitleEs: 'Candado 3 · Nota de recepción', lockTitleHy: 'Կողպեք 3 · Ընդունարանի գրությունը', type: 'nota', promptEs: '«Para subir al piso nueve rápidamente, no uses las escaleras». ¿Qué usas?', promptHy: '«Իններորդ հարկ արագ բարձրանալու համար աստիճաններով մի՛ գնա»։ Ի՞նչ ես օգտագործում։', optionsEs: ['El ascensor', 'La piscina', 'El jardín'], answer: 'el ascensor', displayAnswerEs: 'El ascensor', displayAnswerHy: 'Վերելակը', hintEs: 'Sube y baja apretando un botón.', hintHy: 'Կոճակը սեղմելով բարձրանում ու իջնում է։' },
      { id: 'er4-4', lockTitleEs: 'Candado 4 · Objeto del baño', lockTitleHy: 'Կողպեք 4 · Սենյակի առարկա', type: 'objeto', promptEs: '«Cuando me miras, te ves a ti mismo». ¿Qué objeto esconde la clave?', promptHy: '«Երբ ինձ ես նայում, քեզ ես տեսնում»։ Ո՞ր առարկան է թաքցնում գաղտնաբառը։', optionsEs: ['El espejo', 'La cama', 'La silla'], answer: 'el espejo', displayAnswerEs: 'El espejo', displayAnswerHy: 'Հայելին', hintEs: 'Es de cristal.', hintHy: 'Ապակուց է։' },
      { id: 'er4-5', lockTitleEs: 'Candado 5 · Saludo nocturno', lockTitleHy: 'Կողպեք 5 · Երեկոյան ողջույն', type: 'clave', promptEs: '¿Qué dices en español antes de ir a dormir?', promptHy: 'Ի՞նչ ես ասում իսպաներեն քնելուց առաջ։', optionsEs: ['Buenas noches', 'Buenos días', 'Hasta ayer'], answer: 'buenas noches', displayAnswerEs: '¡Buenas noches! ¡Suite abierta!', displayAnswerHy: 'Բարի գիշեր (Սենյակը բաց է)։', hintEs: 'Por la noche...', hintHy: 'Գիշերը...' },
    ],
  },
  {
    id: 'juegos',
    titleEs: 'La Sala de Juegos Secreta',
    titleHy: 'Գաղտնի խաղասենյակը',
    introEs: 'La consola gigante está bloqueada con 5 acertijos. ¡Activa el modo campeón para escapar!',
    introHy: 'Հսկայական կոնսոլը կողպված է 5 հանելուկով։ Միացրու չեմպիոնի ռեժիմը՝ դուրս գալու համար։',
    puzzles: [
      { id: 'er5-1', lockTitleEs: 'Nivel 1 · Código maestro', lockTitleHy: 'Մակարդակ 1 · Գլխավոր կոդ', type: 'codigo', promptEs: 'Multiplica la edad de Raz (13) por dos y suma uno. Escribe el resultado:', promptHy: 'Բազմապատկիր Ռազի տարիքը (13) երկուսով և գումարիր մեկ։ Գրիր արդյունքը․', answer: '27', displayAnswerEs: '27 (veintisiete)', displayAnswerHy: '27 (քսանյոթ)', hintEs: '26 + 1.', hintHy: '26 + 1։' },
      { id: 'er5-2', lockTitleEs: 'Nivel 2 · Puntos de misión', lockTitleHy: 'Մակարդակ 2 · Առաքելության միավորներ', type: 'mate', promptEs: 'Tienes 100 puntos y gastas 25 en un coche rápido. ¿Cuántos puntos quedan?', promptHy: 'Ունես 100 միավոր և 25-ը ծախսում ես արագ մեքենայի վրա։ Քանի՞ միավոր է մնում։', answer: '75', displayAnswerEs: '75 (setenta y cinco)', displayAnswerHy: '75 (յոթանասունհինգ)', hintEs: 'Cien menos veinticinco.', hintHy: 'Հարյուրից հանած քսանհինգ։' },
      { id: 'er5-3', lockTitleEs: 'Nivel 3 · Mensaje en pantalla', lockTitleHy: 'Մակարդակ 3 · Էկրանի հաղորդագրություն', type: 'nota', promptEs: '«Escuchas el juego en secreto sin molestar a nadie». ¿Qué conectas?', promptHy: '«Լսում ես խաղը առանց որևէ մեկին խանգարելու»։ Ի՞նչ ես միացնում։', optionsEs: ['Auriculares', 'Zapatillas', 'Paraguas'], answer: 'auriculares', displayAnswerEs: 'Auriculares', displayAnswerHy: 'Ականջակալներ', hintEs: 'Se ponen en las orejas.', hintHy: 'Դրվում են ականջներին։' },
      { id: 'er5-4', lockTitleEs: 'Nivel 4 · Mapa del tesoro', lockTitleHy: 'Մակարդակ 4 · Գանձի քարտեզ', type: 'objeto', promptEs: '«El trofeo no está abajo ni a la izquierda; está en lo más alto». ¿Dónde miras?', promptHy: '«Գավաթը ո՛չ ներքևում է, ո՛չ ձախում․ այն ամենավերևում է»։ Որտե՞ղ ես նայում։', optionsEs: ['Arriba', 'Abajo', 'Debajo'], answer: 'arriba', displayAnswerEs: 'Arriba', displayAnswerHy: 'Վերևում', hintEs: 'Lo contrario de abajo.', hintHy: '«Ներքև» բառի հականիշը։' },
      { id: 'er5-5', lockTitleEs: 'Nivel 5 · Contraseña final', lockTitleHy: 'Մակարդակ 5 · Վերջնական գաղտնաբառ', type: 'clave', promptEs: '¿Cómo se dice «Չեմպիոն» en español?', promptHy: 'Ինչպե՞ս է «Չեմպիոն» բառը իսպաներենով։', optionsEs: ['Campeón', 'Profesor', 'Balón'], answer: 'campeón', displayAnswerEs: '¡Campeón! ¡Escape completado!', displayAnswerHy: 'Չեմպիոն (Փախուստը հաջողվեց)։', hintEs: 'La palabra estrella de RAZ 7.', hintHy: 'RAZ 7-ի գլխավոր բառը։' },
    ],
  },
];

// GAME 19: ¿QUÉ PREFIERES? — 28 dilemmas + speaking frames
export interface WouldYouRatherItem {
  id: string;
  questionEs: string;
  questionHy: string;
  optionAEs: string;
  optionAHy: string;
  optionBEs: string;
  optionBHy: string;
  sampleEs: string;
  sampleHy: string;
}

export const PREFIERES_FRAMES: BilingualText[] = [
  { es: 'Prefiero... porque...', hy: 'Նախընտրում եմ..., որովհետև...' },
  { es: 'Me gusta más...', hy: 'Ինձ ավելի շատ դուր է գալիս...' },
  { es: 'Para mí es mejor...', hy: 'Ինձ համար ավելի լավ է...' },
  { es: 'Creo que...', hy: 'Կարծում եմ, որ...' },
  { es: 'No sé, depende.', hy: 'Չգիտեմ, կախված է իրավիճակից։' },
  { es: '¿Y tú? ¿Qué prefieres?', hy: 'Իսկ դո՞ւ։ Ի՞նչ ես նախընտրում։' },
];

export const PREFIERES_DATA: WouldYouRatherItem[] = [
  { id: 'pr1', questionEs: '¿Prefieres Ferrari o Lamborghini?', questionHy: 'Նախընտրում ես Ֆերարի՞, թե՞ Լամբորգինի։', optionAEs: 'Ferrari', optionAHy: 'Ֆերարի', optionBEs: 'Lamborghini', optionBHy: 'Լամբորգինի', sampleEs: 'Prefiero Lamborghini porque tiene un diseño futurista y es súper rápido.', sampleHy: 'Նախընտրում եմ Լամբորգինի, որովհետև ֆուտուրիստական դիզայն ունի և գերարագ է։' },
  { id: 'pr2', questionEs: '¿Prefieres jugar al fútbol o jugar a videojuegos?', questionHy: 'Նախընտրում ես ֆուտբո՞լ խաղալ, թե՞ վիդեոխաղեր։', optionAEs: 'Jugar al fútbol', optionAHy: 'Ֆուտբոլ խաղալ', optionBEs: 'Jugar a videojuegos', optionBHy: 'Վիդեոխաղեր խաղալ', sampleEs: 'Me gusta más jugar al fútbol con amigos, pero también juego a GTA.', sampleHy: 'Ավելի շատ սիրում եմ ընկերներիս հետ ֆուտբոլ խաղալ, բայց GTA էլ եմ խաղում։' },
  { id: 'pr3', questionEs: '¿Prefieres viajar en avión o en coche?', questionHy: 'Նախընտրում ես ճամփորդել ինքնաթիռո՞վ, թե՞ մեքենայով։', optionAEs: 'Viajar en avión', optionAHy: 'Ինքնաթիռով', optionBEs: 'Viajar en coche', optionBHy: 'Մեքենայով', sampleEs: 'Prefiero viajar en avión porque llego muy rápido a otros países.', sampleHy: 'Նախընտրում եմ ինքնաթիռով, որովհետև շատ արագ եմ հասնում այլ երկրներ։' },
  { id: 'pr4', questionEs: '¿Prefieres ser entrenador o futbolista?', questionHy: 'Նախընտրում ես լինել մարզի՞չ, թե՞ ֆուտբոլիստ։', optionAEs: 'Ser entrenador', optionAHy: 'Մարզիչ լինել', optionBEs: 'Ser futbolista', optionBHy: 'Ֆուտբոլիստ լինել', sampleEs: 'Prefiero ser futbolista porque quiero marcar goles en el estadio.', sampleHy: 'Նախընտրում եմ ֆուտբոլիստ լինել, որովհետև ուզում եմ գոլեր խփել մարզադաշտում։' },
  { id: 'pr5', questionEs: '¿Prefieres vivir cerca del mar o en la montaña?', questionHy: 'Նախընտրում ես ապրել ծովի՞ մոտ, թե՞ լեռներում։', optionAEs: 'Cerca del mar', optionAHy: 'Ծովի մոտ', optionBEs: 'En la montaña', optionBHy: 'Լեռներում', sampleEs: 'Para mí es mejor vivir cerca del mar porque me gusta nadar.', sampleHy: 'Ինձ համար ավելի լավ է ծովի մոտ ապրել, որովհետև սիրում եմ լողալ։' },
  { id: 'pr6', questionEs: '¿Prefieres ganar un partido 1-0 o marcar tres goles y empatar 3-3?', questionHy: 'Նախընտրում ես հաղթել 1-0, թե՞ խփել 3 գոլ և խաղալ ոչ-ոքի 3-3։', optionAEs: 'Ganar el partido', optionAHy: 'Հաղթել խաղը', optionBEs: 'Marcar tres goles', optionBHy: 'Խփել երեք գոլ', sampleEs: 'Prefiero ganar el partido porque lo más importante es el equipo.', sampleHy: 'Նախընտրում եմ հաղթել խաղը, որովհետև ամենակարևորը թիմն է։' },
  { id: 'pr7', questionEs: '¿Prefieres hablar cinco idiomas o ser un genio de las matemáticas?', questionHy: 'Նախընտրում ես 5 լեզո՞ւ խոսել, թե՞ մաթեմատիկայի հանճար լինել։', optionAEs: 'Hablar cinco idiomas', optionAHy: 'Խոսել 5 լեզու', optionBEs: 'Genio de matemáticas', optionBHy: 'Մաթեմատիկայի հանճար', sampleEs: 'No sé, depende. ¡Creo que puedo hacer las dos cosas!', sampleHy: 'Չգիտեմ, կախված է։ Կարծում եմ՝ երկուսն էլ կարող եմ անել։' },
  { id: 'pr8', questionEs: '¿Prefieres entrenar con Cristiano Ronaldo o conducir un Bugatti?', questionHy: 'Նախընտրում ես մարզվել Ռոնալդուի՞ հետ, թե՞ վարել Բուգատի։', optionAEs: 'Entrenar con CR7', optionAHy: 'Մարզվել CR7-ի հետ', optionBEs: 'Conducir un Bugatti', optionBHy: 'Վարել Բուգատի', sampleEs: 'Prefiero entrenar con Cristiano Ronaldo porque es una experiencia única.', sampleHy: 'Նախընտրում եմ մարզվել Կրիշտիանու Ռոնալդուի հետ, որովհետև դա եզակի փորձ է։' },
  { id: 'pr9', questionEs: '¿Prefieres pizza ilimitada o helado ilimitado?', questionHy: 'Նախընտրում ես անսահմանափակ պիցցա՞, թե՞ անսահմանափակ պաղպաղակ։', optionAEs: 'Pizza ilimitada', optionAHy: 'Անսահմանափակ պիցցա', optionBEs: 'Helado ilimitado', optionBHy: 'Անսահմանափակ պաղպաղակ', sampleEs: 'Me gusta más la pizza porque puedes comerla todo el año.', sampleHy: 'Պիցցան ավելի շատ եմ սիրում, որովհետև ամբողջ տարի կարելի է ուտել։' },
  { id: 'pr10', questionEs: '¿Prefieres vivir en Madrid o en Barcelona?', questionHy: 'Նախընտրում ես ապրել Մադրիդո՞ւմ, թե՞ Բարսելոնայում։', optionAEs: 'Madrid', optionAHy: 'Մադրիդ', optionBEs: 'Barcelona', optionBHy: 'Բարսելոնա', sampleEs: 'Prefiero Madrid por el estadio, pero Barcelona tiene playa.', sampleHy: 'Նախընտրում եմ Մադրիդը մարզադաշտի համար, բայց Բարսելոնան ծով ունի։' },
  { id: 'pr11', questionEs: '¿Prefieres tener un perro rápido o un león amigable?', questionHy: 'Նախընտրում ես ունենալ արագ շո՞ւն, թե՞ ընկերասեր առյուծ։', optionAEs: 'Perro rápido', optionAHy: 'Արագ շուն', optionBEs: 'León amigable', optionBHy: 'Ընկերասեր առյուծ', sampleEs: 'Prefiero un león amigable porque sería el rey del barrio.', sampleHy: 'Նախընտրում եմ ընկերասեր առյուծ, որովհետև թաղամասի արքան կլիներ։' },
  { id: 'pr12', questionEs: '¿Prefieres verano todo el año o invierno con nieve?', questionHy: 'Նախընտրում ես ամբողջ տարին ամա՞ռ, թե՞ ձյունով ձմեռ։', optionAEs: 'Verano todo el año', optionAHy: 'Ամբողջ տարին ամառ', optionBEs: 'Invierno con nieve', optionBHy: 'Ձյունով ձմեռ', sampleEs: 'Prefiero verano porque puedo jugar al fútbol fuera todos los días.', sampleHy: 'Նախընտրում եմ ամառ, որովհետև ամեն օր կարող եմ դրսում ֆուտբոլ խաղալ։' },
  { id: 'pr13', questionEs: '¿Prefieres jugar en equipo o uno contra uno?', questionHy: 'Նախընտրում ես թիմո՞վ խաղալ, թե՞ մեկը մեկի դեմ։', optionAEs: 'En equipo', optionAHy: 'Թիմով', optionBEs: 'Uno contra uno', optionBHy: 'Մեկը մեկի դեմ', sampleEs: 'Me gusta uno contra uno porque es una batalla de campeones.', sampleHy: 'Ինձ դուր է գալիս մեկը մեկի դեմ, որովհետև դա չեմպիոնների մենամարտ է։' },
  { id: 'pr14', questionEs: '¿Prefieres ser detective secreto o piloto de carreras?', questionHy: 'Նախընտրում ես լինել գաղտնի դետեկտի՞վ, թե՞ մրցարշավորդ։', optionAEs: 'Detective secreto', optionAHy: 'Գաղտնի դետեկտիվ', optionBEs: 'Piloto de carreras', optionBHy: 'Մրցարշավորդ', sampleEs: 'Prefiero ser piloto de carreras porque me encanta la velocidad.', sampleHy: 'Նախընտրում եմ մրցարշավորդ լինել, որովհետև շատ եմ սիրում արագությունը։' },
  { id: 'pr15', questionEs: '¿Prefieres ser invisible o poder volar?', questionHy: 'Նախընտրում ես անտեսանելի՞ լինել, թե՞ կարողանալ թռչել։', optionAEs: 'Ser invisible', optionAHy: 'Անտեսանելի լինել', optionBEs: 'Poder volar', optionBHy: 'Կարողանալ թռչել', sampleEs: 'Creo que volar es increíble porque puedes viajar gratis por el mundo.', sampleHy: 'Կարծում եմ՝ թռչելը անհավանական է, որովհետև կարող ես անվճար ճամփորդել աշխարհով։' },
  { id: 'pr16', questionEs: '¿Prefieres crear tu propio videojuego o tu propia marca de coches?', questionHy: 'Նախընտրում ես ստեղծել քո սեփական վիդեոխա՞ղը, թե՞ քո մեքենայի մակնիշը։', optionAEs: 'Mi videojuego', optionAHy: 'Իմ վիդեոխաղը', optionBEs: 'Mi marca de coches', optionBHy: 'Իմ մեքենայի մակնիշը', sampleEs: 'Prefiero crear mi propia marca de coches y llamarla RAZ 7.', sampleHy: 'Նախընտրում եմ ստեղծել իմ մեքենայի մակնիշը և անվանել RAZ 7։' },
];

// HABLAMOS JUNTOS — Post-game speaking practice deck
export const HABLAMOS_JUNTOS_DECK: HablamosItem[] = [
  {
    questionEs: '¿Te gusta este juego?',
    questionHy: 'Քեզ դո՞ւր է գալիս այս խաղը։',
    keywords: [
      { es: 'divertido', hy: 'զվարճալի' },
      { es: 'interesante', hy: 'հետաքրքիր' },
      { es: 'emocionante', hy: 'հուզիչ' },
    ],
    starterEs: 'Sí, me gusta porque... / Más o menos porque...',
    starterHy: 'Այո, ինձ դուր է գալիս, որովհետև... / Այսպես թե այնպես, որովհետև...',
    shortAnswerEs: 'Sí, me gusta mucho.',
    shortAnswerHy: 'Այո՛, ինձ շատ է դուր գալիս։',
    fullAnswerEs: 'Sí, me gusta mucho este juego porque pienso y hablo en español.',
    fullAnswerHy: 'Այո՛, այս խաղը ինձ շատ է դուր գալիս, որովհետև մտածում ու խոսում եմ իսպաներեն։',
    teacherAnswerEs: '¡A mí también me encanta! Juegas con mucha estrategia.',
    teacherAnswerHy: 'Ինձ էլ է շատ դուր գալիս։ Դու մեծ ռազմավարությամբ ես խաղում։',
  },
  {
    questionEs: '¿Es fácil o difícil para ti?',
    questionHy: 'Քեզ համար հե՞շտ է, թե՞ դժվար։',
    keywords: [
      { es: 'fácil', hy: 'հեշտ' },
      { es: 'difícil', hy: 'դժվար' },
      { es: 'normal', hy: 'նորմալ' },
    ],
    starterEs: 'Para mí es... porque...',
    starterHy: 'Ինձ համար ... է, որովհետև...',
    shortAnswerEs: 'Es normal, un poco fácil.',
    shortAnswerHy: 'Նորմալ է, մի քիչ հեշտ։',
    fullAnswerEs: 'Algunas preguntas son fáciles, pero otras son un buen reto.',
    fullAnswerHy: 'Որոշ հարցեր հեշտ են, բայց մյուսները լավ մարտահրավեր են։',
    teacherAnswerEs: '¡Qué bien! Si quieres, podemos subir el nivel a Campeón.',
    teacherAnswerHy: 'Ի՜նչ լավ է։ Եթե ուզում ես, կարող ենք մակարդակը բարձրացնել «Չեմպիոն»։',
  },
  {
    questionEs: '¿Qué número o palabra nueva recuerdas de esta ronda?',
    questionHy: 'Այս փուլից ո՞ր նոր թիվը կամ բառն ես հիշում։',
    keywords: [
      { es: 'recuerdo', hy: 'հիշում եմ' },
      { es: 'palabra', hy: 'բառ' },
      { es: 'número', hy: 'թիվ' },
    ],
    starterEs: 'Recuerdo la palabra... / Recuerdo el número...',
    starterHy: 'Հիշում եմ ... բառը / Հիշում եմ ... թիվը։',
    shortAnswerEs: 'Recuerdo «mayor que».',
    shortAnswerHy: 'Հիշում եմ «mayor que» (ավելի մեծ քան)։',
    fullAnswerEs: 'Ahora recuerdo muy bien las palabras nuevas y puedo usarlas.',
    fullAnswerHy: 'Հիմա շատ լավ հիշում եմ նոր բառերը և կարող եմ օգտագործել դրանք։',
    teacherAnswerEs: '¡Excelente memoria! Vamos a guardarla en nuestra lista de repaso.',
    teacherAnswerHy: 'Հրաշալի հիշողություն։ Արի պահպանենք այն մեր կրկնության ցանկում։',
  },
  {
    questionEs: '¿Qué juego quieres jugar ahora? ¿Por qué?',
    questionHy: 'Հիմա ո՞ր խաղն ես ուզում խաղալ և ինչո՞ւ։',
    keywords: [
      { es: 'quiero', hy: 'ուզում եմ' },
      { es: 'fútbol', hy: 'ֆուտբոլ' },
      { es: 'coches', hy: 'մեքենաներ' },
    ],
    starterEs: 'Ahora quiero jugar a... porque...',
    starterHy: 'Հիմա ուզում եմ խաղալ ..., որովհետև...',
    shortAnswerEs: 'Quiero jugar a La Copa de Fútbol.',
    shortAnswerHy: 'Ուզում եմ խաղալ «Ֆուտբոլի գավաթ»։',
    fullAnswerEs: 'Ahora quiero jugar a Carrera de Campeones porque me gustan los coches rápidos.',
    fullAnswerHy: 'Հիմա ուզում եմ խաղալ «Չեմպիոնների մրցավազք», որովհետև սիրում եմ արագ մեքենաներ։',
    teacherAnswerEs: '¡Acepto el reto! Prepárate porque hoy vengo a ganar.',
    teacherAnswerHy: 'Ընդունում եմ մարտահրավերը։ Պատրաստվիր, որովհետև այսօր հաղթելու եմ։',
  },
  {
    questionEs: '¿Qué piensas de mi respuesta? ¿Quieres jugar otra vez?',
    questionHy: 'Ի՞նչ ես կարծում իմ պատասխանի մասին։ Ուզո՞ւմ ես նորից խաղալ։',
    keywords: [
      { es: 'creo que', hy: 'կարծում եմ, որ' },
      { es: 'buena idea', hy: 'լավ միտք' },
      { es: 'otra vez', hy: 'նորից' },
    ],
    starterEs: 'Creo que tu respuesta es... Sí, quiero jugar otra vez.',
    starterHy: 'Կարծում եմ՝ քո պատասխանը ... է։ Այո, ուզում եմ նորից խաղալ։',
    shortAnswerEs: '¡Buena respuesta! Sí, otra vez.',
    shortAnswerHy: 'Լավ պատասխան է։ Այո՛, նորից։',
    fullAnswerEs: 'Creo que respondiste muy bien, pero en la próxima ronda voy a ganar yo.',
    fullAnswerHy: 'Կարծում եմ՝ շատ լավ պատասխանեցիր, բայց հաջորդ փուլում ես եմ հաղթելու։',
    teacherAnswerEs: '¡Esa es la actitud de un capitán! Vamos a por la revancha.',
    teacherAnswerHy: 'Ահա կապիտանի տրամադրվածությունը։ Գնացինք ռևանշի։',
  },
];

// STUDENT SUPPORT PHRASES
export const SUPPORT_EXPRESSIONS: BilingualText[] = [
  { es: 'Necesito pensar.', hy: 'Ինձ պետք է մտածել։' },
  { es: 'Un momento, por favor.', hy: 'Մի րոպե, խնդրում եմ։' },
  { es: '¿Puedes repetir?', hy: 'Կարո՞ղ ես կրկնել։' },
  { es: 'Dame una pista.', hy: 'Տուր ինձ մի հուշում։' },
  { es: 'No estoy seguro.', hy: 'Վստահ չեմ։' },
  { es: 'Creo que...', hy: 'Կարծում եմ, որ...' },
  { es: 'No entiendo.', hy: 'Չեմ հասկանում։' },
  { es: '¿Qué significa?', hy: 'Ի՞նչ է նշանակում։' },
  { es: 'Ahora entiendo.', hy: 'Հիմա հասկանում եմ։' },
  { es: '¿Y tú?', hy: 'Իսկ դո՞ւ։' },
];

export const ENCOURAGEMENTS: BilingualText[] = [
  { es: '¡Vamos, capitán!', hy: 'Առա՛ջ, կապիտա՛ն։' },
  { es: '¡Buen intento!', hy: 'Լա՛վ փորձ էր։' },
  { es: '¡Casi lo tienes!', hy: 'Գրեթե գտա՛ր։' },
  { es: '¡Excelente!', hy: 'Հրաշալի՛ է։' },
  { es: '¡Gran jugada!', hy: 'Հոյակապ քա՛յլ։' },
  { es: '¡Sigue adelante!', hy: 'Շարունակի՛ր առաջ։' },
  { es: '¡Tú puedes!', hy: 'Դու կարո՛ղ ես։' },
];

export function randomEncouragement(): BilingualText {
  return ENCOURAGEMENTS[Math.floor(Math.random() * ENCOURAGEMENTS.length)];
}
