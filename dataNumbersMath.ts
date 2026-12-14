import { BilingualText } from './types';
import { numberToArmenian, numberToSpanish } from './dictionary';

// GAME 1: ADIVINA EL NÚMERO — Useful phrases
export const GUESS_NUMBER_QUESTIONS: BilingualText[] = [
  { es: '¿Es mayor que veinte?', hy: 'Քսանի՞ց մեծ է։' },
  { es: '¿Es menor que cincuenta?', hy: 'Հիսունի՞ց փոքր է։' },
  { es: '¿Es un número par?', hy: 'Զո՞ւյգ թիվ է։' },
  { es: '¿Es un número impar?', hy: 'Կե՞նտ թիվ է։' },
  { es: '¿Está entre diez y treinta?', hy: 'Տասի և երեսունի միջև՞ է։' },
  { es: '¿Termina en cero o en cinco?', hy: 'Զրոյո՞վ կամ հինգո՞վ է վերջանում։' },
  { es: '¿Tiene dos cifras?', hy: 'Երկնի՞շ թիվ է։' },
  { es: '¿Es el número cuarenta y cinco?', hy: 'Քառասունհի՞նգ թիվն է։' },
];

export const GUESS_NUMBER_ANSWERS: BilingualText[] = [
  { es: 'Sí, es mayor.', hy: 'Այո՛, ավելի մեծ է։' },
  { es: 'No, es menor.', hy: 'Ո՛չ, ավելի փոքր է։' },
  { es: 'Es un número par.', hy: 'Զույգ թիվ է։' },
  { es: 'Es un número impar.', hy: 'Կենտ թիվ է։' },
  { es: 'Estás cerca.', hy: 'Մոտ ես։' },
  { es: 'Estás muy cerca.', hy: 'Շատ մոտ ես։' },
  { es: 'Estás lejos.', hy: 'Հեռու ես։' },
  { es: '¡Correcto! ¡Has acertado!', hy: 'Ճի՛շտ է։ Գուշակեցի՛ր։' },
];

// GAME 2: BATALLA MATEMÁTICA — Signs & Problems
export interface MathSignInfo {
  symbol: string;
  es: string;
  hy: string;
  exampleEs: string;
  exampleHy: string;
}

export const MATH_SIGNS: MathSignInfo[] = [
  { symbol: '+', es: 'Más', hy: 'գումարած', exampleEs: 'Siete más ocho', exampleHy: 'Յոթին գումարած ութ' },
  { symbol: '−', es: 'Menos', hy: 'հանած', exampleEs: 'Veinte menos seis', exampleHy: 'Քսանից հանած վեց' },
  { symbol: '×', es: 'Por', hy: 'բազմապատկած', exampleEs: 'Cinco por cuatro', exampleHy: 'Հինգ անգամ չորս' },
  { symbol: '÷', es: 'Dividido entre', hy: 'բաժանած', exampleEs: 'Treinta dividido entre cinco', exampleHy: 'Երեսունը բաժանած հինգի' },
  { symbol: '=', es: 'Igual a', hy: 'հավասար է', exampleEs: 'Es igual a quince', exampleHy: 'Հավասար է տասնհինգի' },
  { symbol: '>', es: 'Mayor que', hy: 'մեծ է', exampleEs: 'Cuarenta es mayor que catorce', exampleHy: 'Քառասունը մեծ է տասնչորսից' },
  { symbol: '<', es: 'Menor que', hy: 'փոքր է', exampleEs: 'Doce es menor que veinte', exampleHy: 'Տասներկուն փոքր է քսանից' },
];

export type MathOpType = 'suma' | 'resta' | 'multiplicacion' | 'division' | 'comparacion' | 'logica';

export interface MathChallenge {
  id: string;
  type: MathOpType;
  expression: string;
  questionEs: string;
  questionHy: string;
  answerNum: string;
  answerEs: string;
  answerHy: string;
  hintEs: string;
  hintHy: string;
  choicesEs: string[];
}

export const CURATED_MATH_LOGIC: MathChallenge[] = [
  {
    id: 'ml1',
    type: 'logica',
    expression: '3 + 2 + 2 = ?',
    questionEs: 'Raz marca tres goles en el primer partido, dos en el segundo y dos en el tercero. ¿Cuántos goles marca en total?',
    questionHy: 'Ռազը առաջին խաղում խփում է 3 գոլ, երկրորդում՝ 2, երրորդում՝ 2։ Ընդամենը քանի՞ գոլ է խփում։',
    answerNum: '7',
    answerEs: 'Siete goles',
    answerHy: 'Յոթ գոլ',
    hintEs: 'Suma tres más dos más dos.',
    hintHy: 'Գումարիր երեքին երկու և ևս երկու։',
    choicesEs: ['Siete goles', 'Ocho goles'],
  },
  {
    id: 'ml2',
    type: 'logica',
    expression: '11 + 11 = ?',
    questionEs: 'Dos equipos de fútbol juegan un partido. Cada equipo tiene once jugadores. ¿Cuántos jugadores hay en el campo?',
    questionHy: 'Երկու ֆուտբոլային թիմ խաղում են։ Յուրաքանչյուր թիմում կա 11 խաղացող։ Քանի՞ խաղացող կա դաշտում։',
    answerNum: '22',
    answerEs: 'Veintidós jugadores',
    answerHy: 'Քսաներկու խաղացող',
    hintEs: 'Calcula once más once.',
    hintHy: 'Հաշվիր տասնմեկին գումարած տասնմեկ։',
    choicesEs: ['Veintidós jugadores', 'Veinte jugadores'],
  },
  {
    id: 'ml3',
    type: 'logica',
    expression: '4 × 4 = ?',
    questionEs: 'En un garaje hay cuatro coches deportivos. Cada coche tiene cuatro ruedas. ¿Cuántas ruedas hay en total?',
    questionHy: 'Ավտոտնակում կա 4 սպորտային մեքենա։ Ամեն մեքենան ունի 4 անիվ։ Ընդամենը քանի՞ անիվ կա։',
    answerNum: '16',
    answerEs: 'Dieciséis ruedas',
    answerHy: 'Տասնվեց անիվ',
    hintEs: 'Multiplica cuatro por cuatro.',
    hintHy: 'Բազմապատկիր չորսը չորսով։',
    choicesEs: ['Dieciséis ruedas', 'Doce ruedas'],
  },
  {
    id: 'ml4',
    type: 'logica',
    expression: '50 − 18 = ?',
    questionEs: 'Tienes cincuenta euros y compras un balón de dieciocho euros. ¿Cuántos euros te quedan?',
    questionHy: 'Դու ունես 50 եվրո և գնում ես 18 եվրո արժողությամբ գնդակ։ Քանի՞ եվրո է մնում քեզ մոտ։',
    answerNum: '32',
    answerEs: 'Treinta y dos euros',
    answerHy: 'Երեսուներկու եվրո',
    hintEs: 'Resta dieciocho a cincuenta.',
    hintHy: 'Հիսունից հանիր տասնութ։',
    choicesEs: ['Treinta y dos euros', 'Treinta y ocho euros'],
  },
  {
    id: 'ml5',
    type: 'logica',
    expression: '90 ÷ 2 = ?',
    questionEs: 'Un partido de fútbol dura noventa minutos y tiene dos partes iguales. ¿Cuántos minutos dura una parte?',
    questionHy: 'Ֆուտբոլի խաղը տևում է 90 րոպե և ունի երկու հավասար խաղակես։ Քանի՞ րոպե է տևում մեկ խաղակեսը։',
    answerNum: '45',
    answerEs: 'Cuarenta y cinco minutos',
    answerHy: 'Քառասունհինգ րոպե',
    hintEs: 'Divide noventa entre dos.',
    hintHy: 'Իննսունը բաժանիր երկուսի։',
    choicesEs: ['Cuarenta y cinco minutos', 'Cuarenta minutos'],
  },
  {
    id: 'ml6',
    type: 'logica',
    expression: '7 × 3 = ?',
    questionEs: 'Un equipo gana tres partidos. Cada victoria vale tres puntos, y además tiene doce puntos antes. ¿Cuántos puntos tiene ahora?',
    questionHy: 'Թիմը հաղթում է 3 խաղ (ամեն հաղթանակը 3 միավոր է), իսկ նախկինում ուներ 12 միավոր։ Հիմա քանի՞ միավոր ունի։',
    answerNum: '21',
    answerEs: 'Veintiún puntos',
    answerHy: 'Քսանմեկ միավոր',
    hintEs: 'Tres por tres son nueve. Ahora suma doce más nueve.',
    hintHy: 'Երեք անգամ երեք՝ ինը։ Հիմա գումարիր տասներկու և ինը։',
    choicesEs: ['Veintiún puntos', 'Dieciocho puntos'],
  },
  {
    id: 'ml7',
    type: 'logica',
    expression: '24 ÷ 6 = ?',
    questionEs: 'Hay veinticuatro camisetas nuevas para repartir en partes iguales entre seis jugadores. ¿Cuántas camisetas recibe cada jugador?',
    questionHy: 'Կա 24 նոր մարզաշապիկ՝ 6 խաղացողների միջև հավասար բաժանելու համար։ Ամեն խաղացող քանի՞ մարզաշապիկ կստանա։',
    answerNum: '4',
    answerEs: 'Cuatro camisetas',
    answerHy: 'Չորս մարզաշապիկ',
    hintEs: 'Divide veinticuatro entre seis.',
    hintHy: 'Քսանչորսը բաժանիր վեցի։',
    choicesEs: ['Cuatro camisetas', 'Seis camisetas'],
  },
  {
    id: 'ml8',
    type: 'logica',
    expression: '100 − 35 = ?',
    questionEs: 'En una carrera de cien kilómetros, tu coche ya ha recorrido treinta y cinco kilómetros. ¿Cuántos kilómetros faltan?',
    questionHy: '100 կմ մրցավազքում քո մեքենան արդեն անցել է 35 կմ։ Քանի՞ կիլոմետր է մնացել։',
    answerNum: '65',
    answerEs: 'Sesenta y cinco kilómetros',
    answerHy: 'Վաթսունհինգ կիլոմետր',
    hintEs: 'Calcula cien menos treinta y cinco.',
    hintHy: 'Հարյուրից հանիր երեսունհինգ։',
    choicesEs: ['Sesenta y cinco kilómetros', 'Setenta y cinco kilómetros'],
  },
];

export function generateMathChallenge(op: MathOpType | 'mixto', difficulty: 'facil' | 'normal' | 'campeon'): MathChallenge {
  const ops: MathOpType[] = ['suma', 'resta', 'multiplicacion', 'division', 'comparacion', 'logica'];
  const chosen: MathOpType = op === 'mixto' ? ops[Math.floor(Math.random() * ops.length)] : op;

  if (chosen === 'logica') {
    return CURATED_MATH_LOGIC[Math.floor(Math.random() * CURATED_MATH_LOGIC.length)];
  }

  const maxAdd = difficulty === 'facil' ? 20 : difficulty === 'normal' ? 50 : 120;

  if (chosen === 'suma') {
    const a = Math.floor(Math.random() * maxAdd) + 2;
    const b = Math.floor(Math.random() * (difficulty === 'facil' ? 15 : 40)) + 2;
    const ans = a + b;
    const wrong = ans + (Math.random() > 0.5 ? 2 : -2);
    return {
      id: `s-${Date.now()}-${Math.random()}`,
      type: 'suma',
      expression: `${a} + ${b} = ?`,
      questionEs: `¿Cuánto es ${numberToSpanish(a)} más ${numberToSpanish(b)}?`,
      questionHy: `Որքա՞ն է ${numberToArmenian(a)} գումարած ${numberToArmenian(b)}։`,
      answerNum: String(ans),
      answerEs: `${numberToSpanish(ans)} (${ans})`,
      answerHy: `${numberToArmenian(ans)} (${ans})`,
      hintEs: `Suma ${a} + ${b}. El resultado es mayor que ${ans - 5}.`,
      hintHy: `Գումարիր ${a} + ${b}։ Արդյունքը մեծ է ${ans - 5}-ից։`,
      choicesEs: [numberToSpanish(ans), numberToSpanish(Math.max(1, wrong))],
    };
  }

  if (chosen === 'resta') {
    const b = Math.floor(Math.random() * (difficulty === 'facil' ? 12 : 30)) + 2;
    const ans = Math.floor(Math.random() * (difficulty === 'facil' ? 18 : 50)) + 2;
    const a = ans + b;
    const wrong = ans + (Math.random() > 0.5 ? 3 : -1);
    return {
      id: `r-${Date.now()}-${Math.random()}`,
      type: 'resta',
      expression: `${a} − ${b} = ?`,
      questionEs: `¿Cuánto es ${numberToSpanish(a)} menos ${numberToSpanish(b)}?`,
      questionHy: `Որքա՞ն է ${numberToArmenian(a)} հանած ${numberToArmenian(b)}։`,
      answerNum: String(ans),
      answerEs: `${numberToSpanish(ans)} (${ans})`,
      answerHy: `${numberToArmenian(ans)} (${ans})`,
      hintEs: `Resta ${b} al número ${a}.`,
      hintHy: `${a}-ից հանիր ${b}։`,
      choicesEs: [numberToSpanish(ans), numberToSpanish(Math.max(1, wrong))],
    };
  }

  if (chosen === 'multiplicacion') {
    const a = Math.floor(Math.random() * (difficulty === 'facil' ? 6 : 10)) + 2;
    const b = Math.floor(Math.random() * (difficulty === 'facil' ? 6 : 10)) + 2;
    const ans = a * b;
    const wrong = ans + a;
    return {
      id: `m-${Date.now()}-${Math.random()}`,
      type: 'multiplicacion',
      expression: `${a} × ${b} = ?`,
      questionEs: `¿Cuánto es ${numberToSpanish(a)} por ${numberToSpanish(b)}?`,
      questionHy: `Որքա՞ն է ${numberToArmenian(a)} անգամ ${numberToArmenian(b)}։`,
      answerNum: String(ans),
      answerEs: `${numberToSpanish(ans)} (${ans})`,
      answerHy: `${numberToArmenian(ans)} (${ans})`,
      hintEs: `Multiplica ${a} por ${b}.`,
      hintHy: `Բազմապատկիր ${a}-ը ${b}-ով։`,
      choicesEs: [numberToSpanish(ans), numberToSpanish(wrong)],
    };
  }

  if (chosen === 'division') {
    const b = Math.floor(Math.random() * (difficulty === 'facil' ? 5 : 9)) + 2;
    const ans = Math.floor(Math.random() * (difficulty === 'facil' ? 6 : 10)) + 2;
    const a = ans * b;
    const wrong = ans + 2;
    return {
      id: `d-${Date.now()}-${Math.random()}`,
      type: 'division',
      expression: `${a} ÷ ${b} = ?`,
      questionEs: `¿Cuánto es ${numberToSpanish(a)} dividido entre ${numberToSpanish(b)}?`,
      questionHy: `Որքա՞ն է ${numberToArmenian(a)} բաժանած ${numberToArmenian(b)}-ի։`,
      answerNum: String(ans),
      answerEs: `${numberToSpanish(ans)} (${ans})`,
      answerHy: `${numberToArmenian(ans)} (${ans})`,
      hintEs: `¿Qué número por ${b} es igual a ${a}?`,
      hintHy: `Ո՞ր թիվը բազմապատկած ${b}-ով կտա ${a}։`,
      choicesEs: [numberToSpanish(ans), numberToSpanish(wrong)],
    };
  }

  // Comparación
  const pairs: [number, number][] = [
    [40, 14], [60, 16], [70, 17], [30, 13], [50, 15], [80, 18], [90, 19],
    [27, 72], [38, 83], [49, 94], [65, 56], [100, 99], [200, 120], [340, 430]
  ];
  const [x, y] = pairs[Math.floor(Math.random() * pairs.length)];
  const askLarger = Math.random() > 0.35;
  const ans = askLarger ? Math.max(x, y) : Math.min(x, y);
  const other = ans === x ? y : x;
  return {
    id: `c-${Date.now()}-${Math.random()}`,
    type: 'comparacion',
    expression: `${x}  ?  ${y}`,
    questionEs: askLarger
      ? `¿Qué número es mayor: ${numberToSpanish(x)} o ${numberToSpanish(y)}?`
      : `¿Qué número es menor: ${numberToSpanish(x)} o ${numberToSpanish(y)}?`,
    questionHy: askLarger
      ? `Ո՞ր թիվն է ավելի մեծ՝ ${numberToArmenian(x)}, թե՞ ${numberToArmenian(y)}։`
      : `Ո՞ր թիվն է ավելի փոքր՝ ${numberToArmenian(x)}, թե՞ ${numberToArmenian(y)}։`,
    answerNum: String(ans),
    answerEs: `${numberToSpanish(ans)} (${ans})`,
    answerHy: `${numberToArmenian(ans)} (${ans})`,
    hintEs: `Escucha bien la diferencia entre ${numberToSpanish(x)} y ${numberToSpanish(y)}.`,
    hintHy: `Ուշադիր լսիր ${numberToSpanish(x)} և ${numberToSpanish(y)} թվերի տարբերությունը։`,
    choicesEs: [numberToSpanish(ans), numberToSpanish(other)],
  };
}

// GAME 3: EL NÚMERO MISTERIOSO — 55 progressive riddles!
export interface MysteryNumberRiddle {
  id: number;
  level: 1 | 2 | 3;
  answer: number;
  cluesEs: string[];
  cluesHy: string[];
}

interface CompactMysterySpec {
  n: number;
  lvl: 1 | 2 | 3;
  c: [string, string][];
}

const COMPACT_MYSTERIES: CompactMysterySpec[] = [
  // Level 1 (1-25)
  { n: 7, lvl: 1, c: [['Soy menor que diez.', 'Տասից փոքր եմ։'], ['Soy un número impar.', 'Կենտ թիվ եմ։'], ['Es el número famoso de Cristiano Ronaldo.', 'Կրիշտիանու Ռոնալդուի հայտնի համարն է։'], ['Una semana tiene estos días.', 'Շաբաթն ունի այսքան օր։']] },
  { n: 10, lvl: 1, c: [['Soy el primer número de dos cifras.', 'Առաջին երկնիշ թիվն եմ։'], ['Soy un número par.', 'Զույգ թիվ եմ։'], ['Soy el resultado de cinco más cinco.', 'Հինգ գումարած հինգի արդյունքն եմ։'], ['Tienes estos dedos en las dos manos.', 'Երկու ձեռքերիդ այսքան մատ ունես։']] },
  { n: 11, lvl: 1, c: [['Estoy entre diez y quince.', 'Տասի և տասնհինգի միջև եմ։'], ['Soy un número impar.', 'Կենտ թիվ եմ։'], ['Mis dos cifras son iguales.', 'Իմ երկու թվանշանները նույնն են։'], ['Es el número de jugadores de un equipo de fútbol en el campo.', 'Ֆուտբոլի թիմի խաղացողների քանակն է դաշտում։']] },
  { n: 12, lvl: 1, c: [['Soy mayor que diez y menor que quince.', 'Տասից մեծ եմ և տասնհինգից փոքր։'], ['Soy un número par.', 'Զույգ թիվ եմ։'], ['Soy el resultado de tres por cuatro.', 'Երեք անգամ չորսի արդյունքն եմ։'], ['Un año tiene estos meses.', 'Տարին ունի այսքան ամիս։']] },
  { n: 13, lvl: 1, c: [['Estoy entre diez y veinte.', 'Տասի և քսանի միջև եմ։'], ['Soy impar.', 'Կենտ եմ։'], ['Soy diez más tres.', 'Տասին գումարած երեք եմ։'], ['¡Es la edad de Razmik!', 'Ռազմիկի տարիքն է։']] },
  { n: 14, lvl: 1, c: [['Soy mayor que diez y menor que veinte.', 'Տասից մեծ եմ, քսանից փոքր։'], ['Soy un número par.', 'Զույգ թիվ եմ։'], ['Soy el doble de siete.', 'Յոթի կրկնապատիկն եմ։'], ['Dos semanas tienen estos días.', 'Երկու շաբաթն ունի այսքան օր։']] },
  { n: 15, lvl: 1, c: [['Soy menor que veinte.', 'Քսանից փոքր եմ։'], ['Termino en cinco.', 'Վերջանում եմ հինգով։'], ['Soy el resultado de tres por cinco.', 'Երեք անգամ հինգի արդյունքն եմ։'], ['Soy diez más cinco.', 'Տասին գումարած հինգ եմ։']] },
  { n: 16, lvl: 1, c: [['Estoy entre diez y veinte.', 'Տասի և քսանի միջև եմ։'], ['Soy un número par.', 'Զույգ թիվ եմ։'], ['Soy el resultado de cuatro por cuatro.', 'Չորս անգամ չորսի արդյունքն եմ։'], ['Soy el doble de ocho.', 'Ութի կրկնապատիկն եմ։']] },
  { n: 18, lvl: 1, c: [['Soy mayor que quince y menor que veinte.', 'Տասնհինգից մեծ եմ, քսանից փոքր։'], ['Soy par.', 'Զույգ եմ։'], ['Soy el resultado de dos por nueve.', 'Երկու անգամ իննի արդյունքն եմ։'], ['Soy veinte menos dos.', 'Քսանից հանած երկու եմ։']] },
  { n: 20, lvl: 1, c: [['Soy mayor que dieciocho y menor que veinticinco.', 'Տասնութից մեծ եմ, քսանհինգից փոքր։'], ['Termino en cero.', 'Վերջանում եմ զրոյով։'], ['Soy el doble de diez.', 'Տասի կրկնապատիկն եմ։'], ['Soy cuatro por cinco.', 'Չորս անգամ հինգ եմ։']] },
  { n: 24, lvl: 1, c: [['Soy mayor que veinte.', 'Քսանից մեծ եմ։'], ['Soy menor que treinta.', 'Երեսունից փոքր եմ։'], ['Soy un número par.', 'Զույգ թիվ եմ։'], ['Soy el resultado de seis por cuatro.', 'Վեց անգամ չորսի արդյունքն եմ։']] },
  { n: 21, lvl: 1, c: [['Estoy entre veinte y veinticinco.', 'Քսանի և քսանհինգի միջև եմ։'], ['Soy impar.', 'Կենտ եմ։'], ['Soy el resultado de tres por siete.', 'Երեք անգամ յոթի արդյունքն եմ։'], ['Soy veinte más uno.', 'Քսանին գումարած մեկ եմ։']] },
  { n: 22, lvl: 1, c: [['Soy mayor que veinte y menor que treinta.', 'Քսանից մեծ եմ, երեսունից փոքր։'], ['Mis dos cifras son iguales.', 'Իմ երկու թվանշանները նույնն են։'], ['Soy el doble de once.', 'Տասնմեկի կրկնապատիկն եմ։'], ['Dos equipos de fútbol juntos tienen estos jugadores.', 'Երկու ֆուտբոլի թիմ միասին ունեն այսքան խաղացող։']] },
  { n: 25, lvl: 1, c: [['Estoy entre veinte y treinta.', 'Քսանի և երեսունի միջև եմ։'], ['Soy un número impar.', 'Կենտ թիվ եմ։'], ['Soy cinco por cinco.', 'Հինգ անգամ հինգ եմ։'], ['Soy la mitad de cincuenta.', 'Հիսունի կեսն եմ։']] },
  { n: 27, lvl: 1, c: [['Estoy entre veinticinco y treinta.', 'Քսանհինգի և երեսունի միջև եմ։'], ['Soy impar.', 'Կենտ եմ։'], ['Soy el resultado de tres por nueve.', 'Երեք անգամ իննի արդյունքն եմ։'], ['Soy treinta menos tres.', 'Երեսունից հանած երեք եմ։']] },
  { n: 28, lvl: 1, c: [['Soy menor que treinta.', 'Երեսունից փոքր եմ։'], ['Soy par.', 'Զույգ եմ։'], ['Soy cuatro por siete.', 'Չորս անգամ յոթ եմ։'], ['Febrero tiene normalmente estos días.', 'Փետրվարը սովորաբար ունի այսքան օր։']] },
  { n: 30, lvl: 1, c: [['Soy mayor que veinticinco y menor que treinta y cinco.', 'Քսանհինգից մեծ եմ, երեսունհինգից փոքր։'], ['Termino en cero.', 'Վերջանում եմ զրոյով։'], ['Soy diez por tres.', 'Տասը անգամ երեք եմ։'], ['Abril y junio tienen estos días.', 'Ապրիլն ու հունիսը ունեն այսքան օր։']] },
  { n: 9, lvl: 1, c: [['Soy menor que diez.', 'Տասից փոքր եմ։'], ['Soy impar.', 'Կենտ եմ։'], ['Soy tres por tres.', 'Երեք անգամ երեք եմ։'], ['Soy diez menos uno.', 'Տասից հանած մեկ եմ։']] },
  { n: 8, lvl: 1, c: [['Soy menor que diez.', 'Տասից փոքր եմ։'], ['Soy par.', 'Զույգ եմ։'], ['Una araña tiene estas patas.', 'Սարդը ունի այսքան ոտք։'], ['Soy cuatro más cuatro.', 'Չորսին գումարած չորս եմ։']] },
  // Level 2 (31-100)
  { n: 32, lvl: 2, c: [['Estoy entre treinta y cuarenta.', 'Երեսունի և քառասունի միջև եմ։'], ['Soy un número par.', 'Զույգ թիվ եմ։'], ['Soy cuatro por ocho.', 'Չորս անգամ ութ եմ։'], ['Soy el doble de dieciséis.', 'Տասնվեցի կրկնապատիկն եմ։']] },
  { n: 33, lvl: 2, c: [['Estoy entre treinta y cuarenta.', 'Երեսունի և քառասունի միջև եմ։'], ['Soy impar.', 'Կենտ եմ։'], ['Mis dos cifras son iguales.', 'Իմ երկու թվանշանները նույնն են։'], ['Soy once por tres.', 'Տասնմեկ անգամ երեք եմ։']] },
  { n: 35, lvl: 2, c: [['Soy mayor que treinta y menor que cuarenta.', 'Երեսունից մեծ եմ, քառասունից փոքր։'], ['Termino en cinco.', 'Վերջանում եմ հինգով։'], ['Soy cinco por siete.', 'Հինգ անգամ յոթ եմ։'], ['Soy cuarenta menos cinco.', 'Քառասունից հանած հինգ եմ։']] },
  { n: 36, lvl: 2, c: [['Estoy entre treinta y cuarenta.', 'Երեսունի և քառասունի միջև եմ։'], ['Soy par.', 'Զույգ եմ։'], ['Soy seis por seis.', 'Վեց անգամ վեց եմ։'], ['Soy el resultado de cuatro por nueve.', 'Չորս անգամ իննի արդյունքն եմ։']] },
  { n: 40, lvl: 2, c: [['Estoy entre treinta y cinco y cincuenta.', 'Երեսունհինգի և հիսունի միջև եմ։'], ['Termino en cero.', 'Վերջանում եմ զրոյով։'], ['Soy el doble de veinte.', 'Քսանի կրկնապատիկն եմ։'], ['Soy cinco por ocho.', 'Հինգ անգամ ութ եմ։']] },
  { n: 42, lvl: 2, c: [['Soy mayor que cuarenta y menor que cincuenta.', 'Քառասունից մեծ եմ, հիսունից փոքր։'], ['Soy par.', 'Զույգ եմ։'], ['Soy seis por siete.', 'Վեց անգամ յոթ եմ։'], ['Soy cuarenta más dos.', 'Քառասունին գումարած երկու եմ։']] },
  { n: 45, lvl: 2, c: [['Estoy entre cuarenta y cincuenta.', 'Քառասունի և հիսունի միջև եմ։'], ['Termino en cinco.', 'Վերջանում եմ հինգով։'], ['Soy cinco por nueve.', 'Հինգ անգամ ինը եմ։'], ['Es la duración en minutos de una parte de fútbol.', 'Ֆուտբոլի մեկ խաղակեսի տևողությունն է րոպեներով։']] },
  { n: 48, lvl: 2, c: [['Soy mayor que cuarenta y cinco y menor que cincuenta.', 'Քառասունհինգից մեծ եմ, հիսունից փոքր։'], ['Soy par.', 'Զույգ եմ։'], ['Soy seis por ocho.', 'Վեց անգամ ութ եմ։'], ['Dos días tienen estas horas.', 'Երկու օրն ունի այսքան ժամ։']] },
  { n: 49, lvl: 2, c: [['Soy casi cincuenta.', 'Գրեթե հիսուն եմ։'], ['Soy impar.', 'Կենտ եմ։'], ['Soy siete por siete.', 'Յոթ անգամ յոթ եմ։'], ['Soy cincuenta menos uno.', 'Հիսունից հանած մեկ եմ։']] },
  { n: 50, lvl: 2, c: [['Soy la mitad de cien.', 'Հարյուրի կեսն եմ։'], ['Termino en cero.', 'Վերջանում եմ զրոյով։'], ['Soy cinco por diez.', 'Հինգ անգամ տասն եմ։'], ['Soy veinticinco más veinticinco.', 'Քսանհինգին գումարած քսանհինգ եմ։']] },
  { n: 54, lvl: 2, c: [['Estoy entre cincuenta y sesenta.', 'Հիսունի և վաթսունի միջև եմ։'], ['Soy par.', 'Զույգ եմ։'], ['Soy seis por nueve.', 'Վեց անգամ ինը եմ։'], ['Soy cincuenta más cuatro.', 'Հիսունին գումարած չորս եմ։']] },
  { n: 55, lvl: 2, c: [['Estoy entre cincuenta y sesenta.', 'Հիսունի և վաթսունի միջև եմ։'], ['Soy impar.', 'Կենտ եմ։'], ['Mis dos cifras son cinco.', 'Իմ երկու թվանշաններն էլ հինգ են։'], ['Soy once por cinco.', 'Տասնմեկ անգամ հինգ եմ։']] },
  { n: 56, lvl: 2, c: [['Soy mayor que cincuenta y menor que sesenta.', 'Հիսունից մեծ եմ, վաթսունից փոքր։'], ['Soy par.', 'Զույգ եմ։'], ['Soy siete por ocho.', 'Յոթ անգամ ութ եմ։'], ['Soy sesenta menos cuatro.', 'Վաթսունից հանած չորս եմ։']] },
  { n: 60, lvl: 2, c: [['Termino en cero.', 'Վերջանում եմ զրոյով։'], ['Soy mayor que cincuenta y menor que setenta.', 'Հիսունից մեծ եմ, յոթանասունից փոքր։'], ['Una hora tiene estos minutos.', 'Մեկ ժամն ունի այսքան րոպե։'], ['Soy seis por diez.', 'Վեց անգամ տասն եմ։']] },
  { n: 63, lvl: 2, c: [['Estoy entre sesenta y setenta.', 'Վաթսունի և յոթանասունի միջև եմ։'], ['Soy impar.', 'Կենտ եմ։'], ['Soy siete por nueve.', 'Յոթ անգամ ինը եմ։'], ['Soy sesenta más tres.', 'Վաթսունին գումարած երեք եմ։']] },
  { n: 64, lvl: 2, c: [['Estoy entre sesenta y setenta.', 'Վաթսունի և յոթանասունի միջև եմ։'], ['Soy par.', 'Զույգ եմ։'], ['Soy ocho por ocho.', 'Ութ անգամ ութ եմ։'], ['Un tablero de ajedrez tiene estas casillas.', 'Շախմատի տախտակն ունի այսքան վանդակ։']] },
  { n: 70, lvl: 2, c: [['Soy mayor que sesenta y menor que ochenta.', 'Վաթսունից մեծ եմ, ութսունից փոքր։'], ['Termino en cero.', 'Վերջանում եմ զրոյով։'], ['Soy siete por diez.', 'Յոթ անգամ տասն եմ։'], ['Soy cien menos treinta.', 'Հարյուրից հանած երեսուն եմ։']] },
  { n: 72, lvl: 2, c: [['Estoy entre setenta y ochenta.', 'Յոթանասունի և ութսունի միջև եմ։'], ['Soy par.', 'Զույգ եմ։'], ['Soy ocho por nueve.', 'Ութ անգամ ինը եմ։'], ['Soy setenta más dos.', 'Յոթանասունին գումարած երկու եմ։']] },
  { n: 75, lvl: 2, c: [['Estoy entre setenta y ochenta.', 'Յոթանասունի և ութսունի միջև եմ։'], ['Termino en cinco.', 'Վերջանում եմ հինգով։'], ['Soy cien menos veinticinco.', 'Հարյուրից հանած քսանհինգ եմ։'], ['Soy tres por veinticinco.', 'Երեք անգամ քսանհինգ եմ։']] },
  { n: 77, lvl: 2, c: [['Estoy entre setenta y ochenta.', 'Յոթանասունի և ութսունի միջև եմ։'], ['Soy impar.', 'Կենտ եմ։'], ['Tengo dos sietes: ¡el número doble de Cristiano!', 'Ունեմ երկու յոթ՝ Կրիշտիանուի կրկնակի համարը։'], ['Soy once por siete.', 'Տասնմեկ անգամ յոթ եմ։']] },
  { n: 80, lvl: 2, c: [['Soy mayor que setenta y menor que noventa.', 'Յոթանասունից մեծ եմ, իննսունից փոքր։'], ['Termino en cero.', 'Վերջանում եմ զրոյով։'], ['Soy el doble de cuarenta.', 'Քառասունի կրկնապատիկն եմ։'], ['Soy ocho por diez.', 'Ութ անգամ տասն եմ։']] },
  { n: 81, lvl: 2, c: [['Estoy entre ochenta y noventa.', 'Ութսունի և իննսունի միջև եմ։'], ['Soy impar.', 'Կենտ եմ։'], ['Soy nueve por nueve.', 'Ինը անգամ ինը եմ։'], ['Soy ochenta más uno.', 'Ութսունին գումարած մեկ եմ։']] },
  { n: 88, lvl: 2, c: [['Estoy entre ochenta y noventa.', 'Ութսունի և իննսունի միջև եմ։'], ['Soy par.', 'Զույգ եմ։'], ['Mis dos cifras son ocho.', 'Իմ երկու թվանշաններն էլ ութ են։'], ['Soy once por ocho.', 'Տասնմեկ անգամ ութ եմ։']] },
  { n: 90, lvl: 2, c: [['Estoy entre ochenta y cien.', 'Ութսունի և հարյուրի միջև եմ։'], ['Termino en cero.', 'Վերջանում եմ զրոյով։'], ['Un partido normal de fútbol dura estos minutos.', 'Ֆուտբոլի սովորական խաղը տևում է այսքան րոպե։'], ['Soy nueve por diez.', 'Ինը անգամ տասն եմ։']] },
  { n: 99, lvl: 2, c: [['Soy el número de dos cifras más grande.', 'Ամենամեծ երկնիշ թիվն եմ։'], ['Soy impar.', 'Կենտ եմ։'], ['Mis dos cifras son nueve.', 'Իմ երկու թվանշաններն էլ ինը են։'], ['Soy cien menos uno.', 'Հարյուրից հանած մեկ եմ։']] },
  // Level 3 (100-1000)
  { n: 100, lvl: 3, c: [['Soy el primer número de tres cifras.', 'Առաջին եռանիշ թիվն եմ։'], ['Termino en dos ceros.', 'Վերջանում եմ երկու զրոյով։'], ['Soy diez por diez.', 'Տասը անգամ տասն եմ։'], ['Soy el doble de cincuenta.', 'Հիսունի կրկնապատիկն եմ։']] },
  { n: 120, lvl: 3, c: [['Soy mayor que cien y menor que ciento cincuenta.', 'Հարյուրից մեծ եմ, հարյուր հիսունից փոքր։'], ['Termino en cero.', 'Վերջանում եմ զրոյով։'], ['Dos horas tienen estos minutos.', 'Երկու ժամն ունի այսքան րոպե։'], ['Soy cien más veinte.', 'Հարյուրին գումարած քսան եմ։']] },
  { n: 150, lvl: 3, c: [['Estoy entre cien y doscientos.', 'Հարյուրի և երկու հարյուրի միջև եմ։'], ['Soy la mitad de trescientos.', 'Երեք հարյուրի կեսն եմ։'], ['Soy cien más cincuenta.', 'Հարյուրին գումարած հիսուն եմ։'], ['Soy tres por cincuenta.', 'Երեք անգամ հիսուն եմ։']] },
  { n: 200, lvl: 3, c: [['Soy mayor que ciento noventa.', 'Հարյուր իննսունից մեծ եմ։'], ['Tengo tres cifras y termino en dos ceros.', 'Եռանիշ եմ և վերջանում եմ երկու զրոյով։'], ['Soy el doble de cien.', 'Հարյուրի կրկնապատիկն եմ։'], ['Un coche deportivo puede ir a estos kilómetros por hora.', 'Սպորտային մեքենան կարող է գնալ այսքան կմ/ժ արագությամբ։']] },
  { n: 250, lvl: 3, c: [['Estoy entre doscientos y trescientos.', 'Երկու հարյուրի և երեք հարյուրի միջև եմ։'], ['Soy la mitad de quinientos.', 'Հինգ հարյուրի կեսն եմ։'], ['Soy doscientos más cincuenta.', 'Երկու հարյուրին գումարած հիսուն եմ։'], ['Soy mil dividido entre cuatro.', 'Հազարը բաժանած չորսի եմ։']] },
  { n: 300, lvl: 3, c: [['Tengo tres cifras.', 'Եռանիշ թիվ եմ։'], ['Soy tres por cien.', 'Երեք անգամ հարյուր եմ։'], ['Soy mayor que doscientos cincuenta y menor que cuatrocientos.', 'Երկու հարյուր հիսունից մեծ եմ, չորս հարյուրից փոքր։'], ['Soy ciento cincuenta más ciento cincuenta.', 'Հարյուր հիսունին գումարած հարյուր հիսուն եմ։']] },
  { n: 365, lvl: 3, c: [['Estoy entre trescientos y cuatrocientos.', 'Երեք հարյուրի և չորս հարյուրի միջև եմ։'], ['Soy un número impar.', 'Կենտ թիվ եմ։'], ['Termino en cinco.', 'Վերջանում եմ հինգով։'], ['Un año normal tiene estos días.', 'Սովորական տարին ունի այսքան օր։']] },
  { n: 500, lvl: 3, c: [['Soy la mitad de mil.', 'Հազարի կեսն եմ։'], ['Tengo tres cifras y dos ceros.', 'Ունեմ երեք թվանշան և երկու զրո։'], ['Soy cinco por cien.', 'Հինգ անգամ հարյուր եմ։'], ['Soy doscientos cincuenta por dos.', 'Երկու հարյուր հիսուն անգամ երկու եմ։']] },
  { n: 700, lvl: 3, c: [['Soy mayor que seiscientos y menor que ochocientos.', 'Վեց հարյուրից մեծ եմ, ութ հարյուրից փոքր։'], ['Soy siete por cien.', 'Յոթ անգամ հարյուր եմ։'], ['Empiezo por el número de Raz.', 'Սկսվում եմ Ռազի համարով։'], ['Soy mil menos trescientos.', 'Հազարից հանած երեք հարյուր եմ։']] },
  { n: 777, lvl: 3, c: [['Tengo tres cifras iguales.', 'Ունեմ երեք նույն թվանշան։'], ['Soy impar.', 'Կենտ եմ։'], ['Soy mayor que setecientos y menor que ochocientos.', 'Յոթ հարյուրից մեծ եմ, ութ հարյուրից փոքր։'], ['¡Tres sietes juntos: el número de la suerte!', 'Երեք յոթ միասին՝ հաջողության թիվը։']] },
  { n: 1000, lvl: 3, c: [['Soy el número más grande de este juego.', 'Այս խաղի ամենամեծ թիվն եմ։'], ['Tengo cuatro cifras.', 'Քառանիշ թիվ եմ։'], ['Soy diez por cien.', 'Տասը անգամ հարյուր եմ։'], ['Un kilómetro tiene estos metros.', 'Մեկ կիլոմետրն ունի այսքան մետր։']] },
];

export const MYSTERY_NUMBER_RIDDLES: MysteryNumberRiddle[] = COMPACT_MYSTERIES.map((item, idx) => ({
  id: idx + 1,
  level: item.lvl,
  answer: item.n,
  cluesEs: item.c.map((pair) => pair[0]),
  cluesHy: item.c.map((pair) => pair[1]),
}));

// GAME 4: CONTINÚA LA SECUENCIA — Numbers, colors, days, months, letters, objects
export interface SequenceItem {
  id: string;
  category: 'numeros' | 'colores' | 'dias' | 'meses' | 'letras' | 'objetos';
  categoryEs: string;
  categoryHy: string;
  itemsEs: string[];
  itemsHy: string[];
  answerEs: string;
  answerHy: string;
  ruleEs: string;
  ruleHy: string;
  hintEs: string;
  hintHy: string;
  choicesEs: string[];
}

export const SEQUENCES_DATA: SequenceItem[] = [
  { id: 'sq1', category: 'numeros', categoryEs: 'Números', categoryHy: 'Թվեր', itemsEs: ['dos', 'cuatro', 'seis', 'ocho'], itemsHy: ['երկու', 'չորս', 'վեց', 'ութ'], answerEs: 'diez', answerHy: 'տասը', ruleEs: 'Sumamos dos cada vez (números pares).', ruleHy: 'Ամեն անգամ գումարում ենք երկու (զույգ թվեր)։', hintEs: 'Ocho más dos.', hintHy: 'Ութին գումարած երկու։', choicesEs: ['diez', 'nueve'] },
  { id: 'sq2', category: 'numeros', categoryEs: 'Números', categoryHy: 'Թվեր', itemsEs: ['diez', 'veinte', 'treinta', 'cuarenta'], itemsHy: ['տասը', 'քսան', 'երեսուն', 'քառասուն'], answerEs: 'cincuenta', answerHy: 'հիսուն', ruleEs: 'Sumamos diez cada vez.', ruleHy: 'Ամեն անգամ գումարում ենք տասը։', hintEs: 'Cuarenta más diez.', hintHy: 'Քառասունին գումարած տասը։', choicesEs: ['cincuenta', 'quince'] },
  { id: 'sq3', category: 'numeros', categoryEs: 'Números', categoryHy: 'Թվեր', itemsEs: ['cinco', 'diez', 'quince', 'veinte'], itemsHy: ['հինգ', 'տասը', 'տասնհինգ', 'քսան'], answerEs: 'veinticinco', answerHy: 'քսանհինգ', ruleEs: 'Sumamos cinco cada vez.', ruleHy: 'Ամեն անգամ գումարում ենք հինգ։', hintEs: 'Veinte más cinco.', hintHy: 'Քսանին գումարած հինգ։', choicesEs: ['veinticinco', 'treinta'] },
  { id: 'sq4', category: 'numeros', categoryEs: 'Números', categoryHy: 'Թվեր', itemsEs: ['cien', 'noventa', 'ochenta', 'setenta'], itemsHy: ['հարյուր', 'իննսուն', 'ութսուն', 'յոթանասուն'], answerEs: 'sesenta', answerHy: 'վաթսուն', ruleEs: 'Restamos diez cada vez.', ruleHy: 'Ամեն անգամ հանում ենք տասը։', hintEs: 'Setenta menos diez.', hintHy: 'Յոթանասունից հանած տասը։', choicesEs: ['sesenta', 'cincuenta'] },
  { id: 'sq5', category: 'numeros', categoryEs: 'Números', categoryHy: 'Թվեր', itemsEs: ['uno', 'tres', 'cinco', 'siete'], itemsHy: ['մեկ', 'երեք', 'հինգ', 'յոթ'], answerEs: 'nueve', answerHy: 'ինը', ruleEs: 'Son números impares: sumamos dos.', ruleHy: 'Կենտ թվեր են՝ գումարում ենք երկու։', hintEs: 'Siete más dos.', hintHy: 'Յոթին գումարած երկու։', choicesEs: ['nueve', 'ocho'] },
  { id: 'sq6', category: 'numeros', categoryEs: 'Números', categoryHy: 'Թվեր', itemsEs: ['tres', 'seis', 'nueve', 'doce'], itemsHy: ['երեք', 'վեց', 'ինը', 'տասներկու'], answerEs: 'quince', answerHy: 'տասնհինգ', ruleEs: 'Sumamos tres cada vez (tabla del tres).', ruleHy: 'Ամեն անգամ գումարում ենք երեք (երեքի աղյուսակ)։', hintEs: 'Doce más tres.', hintHy: 'Տասներկուսին գումարած երեք։', choicesEs: ['quince', 'catorce'] },
  { id: 'sq7', category: 'numeros', categoryEs: 'Números', categoryHy: 'Թվեր', itemsEs: ['siete', 'catorce', 'veintiuno', 'veintiocho'], itemsHy: ['յոթ', 'տասնչորս', 'քսանմեկ', 'քսանութ'], answerEs: 'treinta y cinco', answerHy: 'երեսունհինգ', ruleEs: 'Es la tabla del siete: sumamos siete.', ruleHy: 'Յոթի բազմապատկման աղյուսակն է՝ գումարում ենք յոթ։', hintEs: 'Veintiocho más siete.', hintHy: 'Քսանութին գումարած յոթ։', choicesEs: ['treinta y cinco', 'treinta y dos'] },
  { id: 'sq8', category: 'numeros', categoryEs: 'Números', categoryHy: 'Թվեր', itemsEs: ['dos', 'cuatro', 'ocho', 'dieciséis'], itemsHy: ['երկու', 'չորս', 'ութ', 'տասնվեց'], answerEs: 'treinta y dos', answerHy: 'երեսուներկու', ruleEs: 'Multiplicamos por dos cada número.', ruleHy: 'Ամեն թիվը բազմապատկում ենք երկուսով։', hintEs: 'El doble de dieciséis.', hintHy: 'Տասնվեցի կրկնապատիկը։', choicesEs: ['treinta y dos', 'veinticuatro'] },
  { id: 'sq9', category: 'numeros', categoryEs: 'Números', categoryHy: 'Թվեր', itemsEs: ['veinte', 'dieciocho', 'dieciséis', 'catorce'], itemsHy: ['քսան', 'տասնութ', 'տասնվեց', 'տասնչորս'], answerEs: 'doce', answerHy: 'տասներկու', ruleEs: 'Restamos dos cada vez.', ruleHy: 'Ամեն անգամ հանում ենք երկու։', hintEs: 'Catorce menos dos.', hintHy: 'Տասնչորսից հանած երկու։', choicesEs: ['doce', 'once'] },
  { id: 'sq10', category: 'numeros', categoryEs: 'Números', categoryHy: 'Թվեր', itemsEs: ['cien', 'doscientos', 'trescientos', 'cuatrocientos'], itemsHy: ['հարյուր', 'երկու հարյուր', 'երեք հարյուր', 'չորս հարյուր'], answerEs: 'quinientos', answerHy: 'հինգ հարյուր', ruleEs: 'Sumamos cien cada vez.', ruleHy: 'Ամեն անգամ գումարում ենք հարյուր։', hintEs: 'Cuatrocientos más cien.', hintHy: 'Չորս հարյուրին գումարած հարյուր։', choicesEs: ['quinientos', 'seiscientos'] },
  { id: 'sq11', category: 'numeros', categoryEs: 'Números', categoryHy: 'Թվեր', itemsEs: ['uno', 'uno', 'dos', 'tres', 'cinco'], itemsHy: ['մեկ', 'մեկ', 'երկու', 'երեք', 'հինգ'], answerEs: 'ocho', answerHy: 'ութ', ruleEs: 'Secuencia de Fibonacci: sumamos los dos números anteriores (3 + 5).', ruleHy: 'Ֆիբոնաչիի շարքը՝ գումարում ենք նախորդ երկու թվերը (3 + 5)։', hintEs: 'Suma tres más cinco.', hintHy: 'Գումարիր երեքին հինգ։', choicesEs: ['ocho', 'siete'] },
  { id: 'sq12', category: 'numeros', categoryEs: 'Números', categoryHy: 'Թվեր', itemsEs: ['veinticinco', 'cincuenta', 'setenta y cinco'], itemsHy: ['քսանհինգ', 'հիսուն', 'յոթանասունհինգ'], answerEs: 'cien', answerHy: 'հարյուր', ruleEs: 'Sumamos veinticinco cada vez.', ruleHy: 'Ամեն անգամ գումարում ենք քսանհինգ։', hintEs: 'Setenta y cinco más veinticinco.', hintHy: 'Յոթանասունհինգին գումարած քսանհինգ։', choicesEs: ['cien', 'noventa'] },

  // Colores
  { id: 'sq13', category: 'colores', categoryEs: 'Colores', categoryHy: 'Գույներ', itemsEs: ['rojo', 'negro', 'rojo', 'negro'], itemsHy: ['կարմիր', 'սև', 'կարմիր', 'սև'], answerEs: 'rojo', answerHy: 'կարմիր', ruleEs: 'Alternamos dos colores: rojo y negro.', ruleHy: 'Հերթագայում են երկու գույն՝ կարմիր և սև։', hintEs: 'Después de negro viene...', hintHy: 'Սևից հետո գալիս է...', choicesEs: ['rojo', 'azul'] },
  { id: 'sq14', category: 'colores', categoryEs: 'Colores', categoryHy: 'Գույներ', itemsEs: ['naranja', 'dorado', 'negro', 'naranja', 'dorado'], itemsHy: ['նարնջագույն', 'ոսկեգույն', 'սև', 'նարնջագույն', 'ոսկեգույն'], answerEs: 'negro', answerHy: 'սև', ruleEs: 'Se repiten los tres colores de RAZ 7.', ruleHy: 'Կրկնվում են RAZ 7-ի երեք գույները։', hintEs: 'Falta el tercer color del grupo.', hintHy: 'Պակասում է խմբի երրորդ գույնը։', choicesEs: ['negro', 'verde'] },
  { id: 'sq15', category: 'colores', categoryEs: 'Colores', categoryHy: 'Գույներ', itemsEs: ['rojo', 'azul', 'naranja', 'rojo', 'azul'], itemsHy: ['կարմիր', 'կապույտ', 'նարնջագույն', 'կարմիր', 'կապույտ'], answerEs: 'naranja', answerHy: 'նարնջագույն', ruleEs: 'Son los colores de la bandera de Armenia repetidos.', ruleHy: 'Կրկնվում են Հայաստանի դրոշի գույները։', hintEs: 'El tercer color de la bandera de Armenia.', hintHy: 'Հայաստանի դրոշի երրորդ գույնը։', choicesEs: ['naranja', 'amarillo'] },
  { id: 'sq16', category: 'colores', categoryEs: 'Colores', categoryHy: 'Գույներ', itemsEs: ['blanco', 'blanco', 'verde', 'blanco', 'blanco'], itemsHy: ['սպիտակ', 'սպիտակ', 'կանաչ', 'սպիտակ', 'սպիտակ'], answerEs: 'verde', answerHy: 'կանաչ', ruleEs: 'Dos veces blanco y una vez verde.', ruleHy: 'Երկու անգամ սպիտակ և մեկ անգամ կանաչ։', hintEs: 'Ahora toca el color del césped.', hintHy: 'Հիմա խոտի գույնի հերթն է։', choicesEs: ['verde', 'blanco'] },

  // Días de la semana
  { id: 'sq17', category: 'dias', categoryEs: 'Días de la semana', categoryHy: 'Շաբաթվա օրեր', itemsEs: ['lunes', 'martes', 'miércoles', 'jueves'], itemsHy: ['երկուշաբթի', 'երեքշաբթի', 'չորեքշաբթի', 'հինգշաբթի'], answerEs: 'viernes', answerHy: 'ուրբաթ', ruleEs: 'Son los días de la semana en orden.', ruleHy: 'Շաբաթվա օրերն են հերթականությամբ։', hintEs: 'El día antes del sábado.', hintHy: 'Շաբաթ օրվանից առաջվա օրը։', choicesEs: ['viernes', 'domingo'] },
  { id: 'sq18', category: 'dias', categoryEs: 'Días de la semana', categoryHy: 'Շաբաթվա օրեր', itemsEs: ['lunes', 'miércoles', 'viernes'], itemsHy: ['երկուշաբթի', 'չորեքշաբթի', 'ուրբաթ'], answerEs: 'domingo', answerHy: 'կիրակի', ruleEs: 'Saltamos un día cada vez.', ruleHy: 'Ամեն անգամ բաց ենք թողնում մեկ օր։', hintEs: 'Saltamos el sábado.', hintHy: 'Բաց ենք թողնում շաբաթ օրը։', choicesEs: ['domingo', 'sábado'] },
  { id: 'sq19', category: 'dias', categoryEs: 'Días de la semana', categoryHy: 'Շաբաթվա օրեր', itemsEs: ['domingo', 'sábado', 'viernes', 'jueves'], itemsHy: ['կիրակի', 'շաբաթ', 'ուրբաթ', 'հինգշաբթի'], answerEs: 'miércoles', answerHy: 'չորեքշաբթի', ruleEs: 'Vamos hacia atrás en los días de la semana.', ruleHy: 'Շաբաթվա օրերով գնում ենք հետ։', hintEs: 'El día antes del jueves.', hintHy: 'Հինգշաբթիից առաջվա օրը։', choicesEs: ['miércoles', 'martes'] },
  { id: 'sq20', category: 'dias', categoryEs: 'Días de la semana', categoryHy: 'Շաբաթվա օրեր', itemsEs: ['viernes', 'sábado', 'domingo', 'lunes'], itemsHy: ['ուրբաթ', 'շաբաթ', 'կիրակի', 'երկուշաբթի'], answerEs: 'martes', answerHy: 'երեքշաբթի', ruleEs: 'Seguimos el orden normal después del lunes.', ruleHy: 'Շարունակում ենք սովորական հերթականությամբ երկուշաբթիից հետո։', hintEs: 'El segundo día de la semana.', hintHy: 'Շաբաթվա երկրորդ օրը։', choicesEs: ['martes', 'miércoles'] },

  // Meses
  { id: 'sq21', category: 'meses', categoryEs: 'Meses', categoryHy: 'Ամիսներ', itemsEs: ['enero', 'febrero', 'marzo', 'abril'], itemsHy: ['հունվար', 'փետրվար', 'մարտ', 'ապրիլ'], answerEs: 'mayo', answerHy: 'մայիս', ruleEs: 'Son los meses del año en orden.', ruleHy: 'Տարվա ամիսներն են հերթականությամբ։', hintEs: 'El quinto mes del año.', hintHy: 'Տարվա հինգերորդ ամիսը։', choicesEs: ['mayo', 'junio'] },
  { id: 'sq22', category: 'meses', categoryEs: 'Meses', categoryHy: 'Ամիսներ', itemsEs: ['agosto', 'septiembre', 'octubre', 'noviembre'], itemsHy: ['օգոստոս', 'սեպտեմբեր', 'հոկտեմբեր', 'նոյեմբեր'], answerEs: 'diciembre', answerHy: 'դեկտեմբեր', ruleEs: 'Son los últimos meses del año.', ruleHy: 'Տարվա վերջին ամիսներն են։', hintEs: 'El último mes del año.', hintHy: 'Տարվա վերջին ամիսը։', choicesEs: ['diciembre', 'enero'] },
  { id: 'sq23', category: 'meses', categoryEs: 'Meses', categoryHy: 'Ամիսներ', itemsEs: ['enero', 'marzo', 'mayo', 'julio'], itemsHy: ['հունվար', 'մարտ', 'մայիս', 'հուլիս'], answerEs: 'septiembre', answerHy: 'սեպտեմբեր', ruleEs: 'Saltamos un mes cada vez.', ruleHy: 'Ամեն անգամ մեկ ամիս բաց ենք թողնում։', hintEs: 'Saltamos agosto.', hintHy: 'Բաց ենք թողնում օգոստոսը։', choicesEs: ['septiembre', 'agosto'] },
  { id: 'sq24', category: 'meses', categoryEs: 'Meses', categoryHy: 'Ամիսներ', itemsEs: ['diciembre', 'noviembre', 'octubre', 'septiembre'], itemsHy: ['դեկտեմբեր', 'նոյեմբեր', 'հոկտեմբեր', 'սեպտեմբեր'], answerEs: 'agosto', answerHy: 'օգոստոս', ruleEs: 'Contamos los meses hacia atrás.', ruleHy: 'Ամիսները հաշվում ենք հետընթաց։', hintEs: 'El mes antes de septiembre.', hintHy: 'Սեպտեմբերից առաջվա ամիսը։', choicesEs: ['agosto', 'julio'] },

  // Letras
  { id: 'sq25', category: 'letras', categoryEs: 'Letras', categoryHy: 'Տառեր', itemsEs: ['A', 'E', 'I', 'O'], itemsHy: ['A', 'E', 'I', 'O'], answerEs: 'U', answerHy: 'U', ruleEs: 'Son las cinco vocales en español.', ruleHy: 'Իսպաներենի հինգ ձայնավորներն են։', hintEs: 'La última vocal.', hintHy: 'Վերջին ձայնավորը։', choicesEs: ['U', 'Y'] },
  { id: 'sq26', category: 'letras', categoryEs: 'Letras', categoryHy: 'Տառեր', itemsEs: ['A', 'B', 'C', 'D', 'E'], itemsHy: ['A', 'B', 'C', 'D', 'E'], answerEs: 'F', answerHy: 'F', ruleEs: 'El abecedario en orden.', ruleHy: 'Այբուբենի հերթականությամբ։', hintEs: 'Como Fútbol.', hintHy: 'Ինչպես Fútbol բառի առաջին տառը։', choicesEs: ['F', 'G'] },
  { id: 'sq27', category: 'letras', categoryEs: 'Letras', categoryHy: 'Տառեր', itemsEs: ['A', 'C', 'E', 'G'], itemsHy: ['A', 'C', 'E', 'G'], answerEs: 'I', answerHy: 'I', ruleEs: 'Saltamos una letra cada vez.', ruleHy: 'Ամեն անգամ մեկ տառ բաց ենք թողնում։', hintEs: 'Saltamos la H.', hintHy: 'Բաց ենք թողնում H տառը։', choicesEs: ['I', 'J'] },
  { id: 'sq28', category: 'letras', categoryEs: 'Letras', categoryHy: 'Տառեր', itemsEs: ['Z', 'Y', 'X', 'W'], itemsHy: ['Z', 'Y', 'X', 'W'], answerEs: 'V', answerHy: 'V', ruleEs: 'El abecedario al revés.', ruleHy: 'Այբուբենը հակառակ հերթականությամբ։', hintEs: 'Como Victoria.', hintHy: 'Ինչպես Victoria բառի առաջին տառը։', choicesEs: ['V', 'U'] },

  // Objetos
  { id: 'sq29', category: 'objetos', categoryEs: 'Objetos', categoryHy: 'Առարկաներ', itemsEs: ['⚽ balón', '🚗 coche', '⚽ balón', '🚗 coche'], itemsHy: ['⚽ գնդակ', '🚗 մեքենա', '⚽ գնդակ', '🚗 մեքենա'], answerEs: '⚽ balón', answerHy: '⚽ գնդակ', ruleEs: 'Se alternan balón y coche.', ruleHy: 'Հերթագայում են գնդակը և մեքենան։', hintEs: 'Ahora toca el objeto de fútbol.', hintHy: 'Հիմա ֆուտբոլի առարկայի հերթն է։', choicesEs: ['⚽ balón', '🚗 coche'] },
  { id: 'sq30', category: 'objetos', categoryEs: 'Objetos', categoryHy: 'Առարկաներ', itemsEs: ['👕 camiseta', '👟 botas', '🏆 trofeo', '👕 camiseta', '👟 botas'], itemsHy: ['👕 մարզաշապիկ', '👟 խաղակոշիկ', '🏆 գավաթ', '👕 մարզաշապիկ', '👟 խաղակոշիկ'], answerEs: '🏆 trofeo', answerHy: '🏆 գավաթ', ruleEs: 'Grupo de tres objetos de campeonato.', ruleHy: 'Առաջնության երեք առարկաների շարք է։', hintEs: 'Lo gana el campeón.', hintHy: 'Այն հաղթում է չեմպիոնը։', choicesEs: ['🏆 trofeo', '⚽ balón'] },
  { id: 'sq31', category: 'objetos', categoryEs: 'Objetos', categoryHy: 'Առարկաներ', itemsEs: ['🚲 bicicleta (2 ruedas)', '🚗 coche (4 ruedas)', '🚛 camión (6 ruedas)'], itemsHy: ['🚲 հեծանիվ (2 անիվ)', '🚗 մեքենա (4 անիվ)', '🚛 բեռնատար (6 անիվ)'], answerEs: '🚂 tren (muchas ruedas)', answerHy: '🚂 գնացք (շատ անիվներ)', ruleEs: 'Cada transporte es más grande y tiene más ruedas.', ruleHy: 'Ամեն հաջորդ տրանսպորտը ավելի մեծ է և ավելի շատ անիվ ունի։', hintEs: 'Es muy largo y va por vías.', hintHy: 'Շատ երկար է և գնում է ռելսերով։', choicesEs: ['🚂 tren (muchas ruedas)', '🛹 monopatín'] },
  { id: 'sq32', category: 'objetos', categoryEs: 'Objetos', categoryHy: 'Առարկաներ', itemsEs: ['🌅 mañana', '☀️ tarde', '🌙 noche', '🌅 mañana', '☀️ tarde'], itemsHy: ['🌅 առավոտ', '☀️ ցերեկ/երեկո', '🌙 գիշեր', '🌅 առավոտ', '☀️ ցերեկ/երեկո'], answerEs: '🌙 noche', answerHy: '🌙 գիշեր', ruleEs: 'Son las partes del día en orden.', ruleHy: 'Օրվա մասերն են հերթականությամբ։', hintEs: 'Cuando miramos las estrellas.', hintHy: 'Երբ նայում ենք աստղերին։', choicesEs: ['🌙 noche', '🌅 mañana'] },
];
