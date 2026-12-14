// Accurate Spanish -> Eastern Armenian dictionary, phrase lookup, and 0-1000 number translator

export function numberToSpanish(n: number): string {
  if (n < 0 || n > 1000 || !Number.isInteger(n)) return String(n);
  if (n === 0) return 'cero';
  if (n === 100) return 'cien';
  if (n === 1000) return 'mil';

  const units = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];
  const teens = [
    'diez', 'once', 'doce', 'trece', 'catorce', 'quince',
    'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve'
  ];
  const twenties = [
    'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco',
    'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'
  ];
  const tens = [
    '', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'
  ];
  const hundreds = [
    '', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos',
    'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'
  ];

  const h = Math.floor(n / 100);
  const rem = n % 100;
  let result = h > 0 ? hundreds[h] : '';

  if (rem > 0) {
    if (result) result += ' ';
    if (rem < 10) result += units[rem];
    else if (rem < 20) result += teens[rem - 10];
    else if (rem < 30) result += twenties[rem - 20];
    else {
      const t = Math.floor(rem / 10);
      const u = rem % 10;
      result += u === 0 ? tens[t] : `${tens[t]} y ${units[u]}`;
    }
  }
  return result;
}

export function numberToArmenian(n: number): string {
  if (n < 0 || n > 1000 || !Number.isInteger(n)) return String(n);
  if (n === 0) return 'զրո';
  if (n === 1000) return 'հազար';

  const units = ['', 'մեկ', 'երկու', 'երեք', 'չորս', 'հինգ', 'վեց', 'յոթ', 'ութ', 'ինը'];
  const tens = ['', 'տասը', 'քսան', 'երեսուն', 'քառասուն', 'հիսուն', 'վաթսուն', 'յոթանասուն', 'ութսուն', 'իննսուն'];
  const tensJoin = ['', 'տասն', 'քսան', 'երեսուն', 'քառասուն', 'հիսուն', 'վաթսուն', 'յոթանասուն', 'ութսուն', 'իննսուն'];

  const h = Math.floor(n / 100);
  const rem = n % 100;
  let out = '';
  if (h === 1) out = 'հարյուր';
  else if (h > 1) out = `${units[h]} հարյուր`;

  if (rem > 0) {
    if (out) out += ' ';
    if (rem < 10) out += units[rem];
    else {
      const t = Math.floor(rem / 10);
      const u = rem % 10;
      out += u === 0 ? tens[t] : `${tensJoin[t]}${units[u]}`;
    }
  }
  return out;
}

// Curated high-accuracy Eastern Armenian glossary for instant click-to-translate on EVERY Spanish word
export const SPANISH_TO_ARMENIAN_WORDS: Record<string, string> = {
  // UI & core game verbs / words
  'ver': 'տեսնել',
  'respuesta': 'պատասխան',
  'respuestas': 'պատասխաններ',
  'dame': 'տուր ինձ',
  'una': 'մեկ / մի (իգ.)',
  'un': 'մեկ / մի (ար.)',
  'pista': 'հուշում',
  'pistas': 'հուշումներ',
  'traducción': 'թարգմանություն',
  'escuchar': 'լսել',
  'cómo': 'ինչպես',
  'jugar': 'խաղալ',
  'siguiente': 'հաջորդ',
  'reto': 'մարտահրավեր / առաջադրանք',
  'retos': 'առաջադրանքներ',
  'cambiar': 'փոխել',
  'los': 'որոշյալ հոդ (հոգն., ար.)',
  'las': 'որոշյալ հոդ (հոգն., իգ.)',
  'el': 'որոշյալ հոդ (ար.)',
  'la': 'որոշյալ հոդ (իգ.)',
  'papeles': 'դերեր',
  'papel': 'դեր / թուղթ',
  'batalla': 'մենամարտ / պայքար',
  'campeón': 'չեմպիոն',
  'campeones': 'չեմպիոններ',
  'juega': 'խաղա՛ / խաղում է',
  'piensa': 'մտածի՛ր / մտածում է',
  'habla': 'խոսի՛ր / խոսում է',
  'gana': 'հաղթի՛ր / հաղթում է',
  'profesora': 'ուսուցչուհի',
  'profesor': 'ուսուցիչ',
  'contra': 'դեմ',
  'ordenador': 'համակարգիչ',
  'equipo': 'թիմ',
  'copa': 'գավաթ',
  'puntos': 'միավորներ',
  'punto': 'միավոր',
  'turno': 'հերթ',
  'juegos': 'խաղեր',
  'juego': 'խաղ / խաղում եմ',
  'ronda': 'փուլ',
  'rondas': 'փուլեր',
  'final': 'եզրափակիչ / վերջ',
  'gran': 'մեծ',
  'modo': 'ռեժիմ',
  'nivel': 'մակարդակ',
  'fácil': 'հեշտ',
  'difícil': 'դժվար',
  'normal': 'նորմալ',
  'secreto': 'գաղտնի / գաղտնիք',
  'secreta': 'գաղտնի',
  'hablamos': 'խոսում ենք',
  'juntos': 'միասին',
  'repasar': 'կրկնել',
  'repaso': 'կրկնություն',
  'reglas': 'կանոններ',
  'regla': 'կանոն',
  'ejemplo': 'օրինակ',
  'ejemplos': 'օրինակներ',
  'correcto': 'ճիշտ է',
  'correcta': 'ճիշտ',
  'incorrecto': 'սխալ',
  'verdad': 'ճշմարտություն',
  'verdadero': 'ճիշտ է',
  'mentira': 'սուտ',
  'falso': 'սուտ է / կեղծ',
  'empezar': 'սկսել',
  'terminar': 'ավարտել',
  'guardar': 'պահպանել',
  'elegir': 'ընտրել',
  'elige': 'ընտրիր',
  'girar': 'պտտել',
  'ruleta': 'անիվ',
  'suerte': 'հաջողություն',
  'disparar': 'հարվածել / կրակել',
  'penalti': '11-մետրանոց',
  'gol': 'գոլ',
  'goles': 'գոլեր',
  'victoria': 'հաղթանակ',
  'victorias': 'հաղթանակներ',
  'trofeo': 'գավաթ / մրցանակ',
  'medalla': 'մեդալ',
  'tiempo': 'ժամանակ / եղանակ',
  'temporizador': 'ժամաչափ',
  'sonido': 'ձայն',
  'música': 'երաժշտություն',
  'volver': 'վերադառնալ',
  'inicio': 'սկիզբ / գլխավոր',

  // Support & encouraging expressions
  'necesito': 'ինձ պետք է',
  'pensar': 'մտածել',
  'momento': 'պահ / րոպե',
  'por': 'համար / անգամ (բազմապատկած)',
  'favor': 'խնդրում եմ (por favor)',
  'puedes': 'կարո՞ղ ես',
  'repetir': 'կրկնել',
  'no': 'ոչ / չ-',
  'sí': 'այո',
  'estoy': 'եմ (վիճակ / տեղ)',
  'seguro': 'վստահ',
  'creo': 'կարծում եմ',
  'que': 'որ / քան',
  'qué': 'ինչ / որ',
  'entiendo': 'հասկանում եմ',
  'significa': 'նշանակում է',
  'ahora': 'հիմա',
  'tú': 'դու',
  'yo': 'ես',
  'él': 'նա (ար.)',
  'ella': 'նա (իգ.)',
  'nosotros': 'մենք',
  'vosotros': 'դուք',
  'ellos': 'նրանք',
  'vamos': 'գնացի՛նք / առաջ',
  'capitán': 'կապիտան',
  'buen': 'լավ',
  'bueno': 'լավ',
  'buena': 'լավ',
  'intento': 'փորձ',
  'casi': 'գրեթե',
  'tienes': 'ունես',
  'excelente': 'հրաշալի',
  'jugada': 'խաղարկում / քայլ',
  'sigue': 'շարունակիր',
  'adelante': 'առաջ',
  'adelantar': 'առաջ անցնել',

  // Math & Numbers
  'número': 'թիվ',
  'números': 'թվեր',
  'más': 'գումարած / ավելի',
  'menos': 'հանած / ավելի քիչ',
  'dividido': 'բաժանած',
  'entre': 'միջև / բաժանած',
  'igual': 'հավասար',
  'mayor': 'ավելի մեծ',
  'menor': 'ավելի փոքր',
  'par': 'զույգ',
  'impar': 'կենտ',
  'cerca': 'մոտ',
  'lejos': 'հեռու',
  'cuánto': 'որքան',
  'cuántos': 'քանի',
  'cuántas': 'քանի',
  'resultado': 'արդյունք',
  'suma': 'գումարում',
  'resta': 'հանում',
  'doble': 'կրկնակի',
  'mitad': 'կես',
  'cero': 'զրո',
  'uno': 'մեկ',
  'dos': 'երկու',
  'tres': 'երեք',
  'cuatro': 'չորս',
  'cinco': 'հինգ',
  'seis': 'վեց',
  'siete': 'յոթ',
  'ocho': 'ութ',
  'nueve': 'ինը',
  'diez': 'տասը',
  'once': 'տասնմեկ',
  'doce': 'տասներկու',
  'trece': 'տասներեք',
  'catorce': 'տասնչորս',
  'quince': 'տասնհինգ',
  'dieciséis': 'տասնվեց',
  'diecisiete': 'տասնյոթ',
  'dieciocho': 'տասնութ',
  'diecinueve': 'տասնինը',
  'veinte': 'քսան',
  'veintiuno': 'քսանմեկ',
  'veintidós': 'քսաներկու',
  'veintitrés': 'քսաներեք',
  'veinticuatro': 'քսանչորս',
  'veinticinco': 'քսանհինգ',
  'treinta': 'երեսուն',
  'cuarenta': 'քառասուն',
  'cincuenta': 'հիսուն',
  'sesenta': 'վաթսուն',
  'setenta': 'յոթանասուն',
  'ochenta': 'ութսուն',
  'noventa': 'իննսուն',
  'cien': 'հարյուր',
  'ciento': 'հարյուր',
  'doscientos': 'երկու հարյուր',
  'trescientos': 'երեք հարյուր',
  'cuatrocientos': 'չորս հարյուր',
  'quinientos': 'հինգ հարյուր',
  'seiscientos': 'վեց հարյուր',
  'setecientos': 'յոթ հարյուր',
  'ochocientos': 'ութ հարյուր',
  'novecientos': 'ինը հարյուր',
  'mil': 'հազար',
  'primero': 'առաջին',
  'primera': 'առաջին',
  'segundo': 'երկրորդ',
  'segunda': 'երկրորդ',
  'tercero': 'երրորդ',
  'último': 'վերջին',
  'última': 'վերջին',
  'total': 'ընդամենը',

  // Question words & connectors
  'quién': 'ով',
  'dónde': 'որտեղ',
  'cuándo': 'երբ',
  'cuál': 'որը',
  'porque': 'որովհետև',
  'pero': 'բայց',
  'con': 'հետ',
  'sin': 'առանց',
  'para': 'համար',
  'en': 'մեջ / վրա',
  'de': '-ի / -ից',
  'del': '-ի / -ից (de + el)',
  'al': 'դեպի (a + el)',
  'a': 'դեպի / -ին',
  'y': 'և',
  'o': 'կամ',
  'muy': 'շատ',
  'mucho': 'շատ',
  'muchos': 'շատեր / շատ',
  'muchas': 'շատ',
  'poco': 'քիչ',
  'también': 'նաև',
  'siempre': 'միշտ',
  'nunca': 'երբեք',
  'normalmente': 'սովորաբար',
  'hoy': 'այսօր',
  'mañana': 'վաղը / առավոտ',
  'ayer': 'երեկ',
  'aquí': 'այստեղ',
  'allí': 'այնտեղ',
  'todos': 'բոլորը',
  'cada': 'յուրաքանչյուր',
  'otro': 'ուրիշ / մյուս',
  'otra': 'ուրիշ / մյուս',

  // Common A1 verbs
  'soy': 'եմ (ser)',
  'eres': 'ես (ser)',
  'es': 'է (ser)',
  'somos': 'ենք (ser)',
  'son': 'են (ser)',
  'está': 'գտնվում է / է (estar)',
  'estás': 'ես (estar)',
  'están': 'են (estar)',
  'hay': 'կա / կան',
  'tengo': 'ունեմ',
  'tiene': 'ունի',
  'tenemos': 'ունենք',
  'tienen': 'ունեն',
  'gusta': 'դուր է գալիս',
  'gustan': 'դուր են գալիս',
  'prefiero': 'նախընտրում եմ',
  'prefieres': 'նախընտրո՞ւմ ես',
  'quiero': 'ուզում եմ',
  'quieres': 'ուզո՞ւմ ես',
  'hago': 'անում եմ',
  'haces': 'անո՞ւմ ես',
  'hace': 'անում է',
  'vivo': 'ապրում եմ',
  'vives': 'ապրո՞ւմ ես',
  'vive': 'ապրում է',
  'como': 'ուտում եմ / ինչպես',
  'comes': 'ուտո՞ւմ ես',
  'come': 'ուտում է',
  'bebo': 'խմում եմ',
  'beber': 'խմել',
  'comer': 'ուտել',
  'dormir': 'քնել',
  'correr': 'վազել',
  'corro': 'վազում եմ',
  'volar': 'թռչել',
  'nadar': 'լողալ',
  'leer': 'կարդալ',
  'escribir': 'գրել',
  'estudiar': 'սովորել',
  'trabajar': 'աշխատել',
  'viajar': 'ճանապարհորդել',
  'conducir': 'վարել (մեքենա)',
  'llevo': 'կրում եմ / տանում եմ',
  'llevas': 'կրո՞ւմ ես',
  'lleva': 'կրում է',
  'marco': 'գոլ եմ խփում / նշում եմ',
  'marcar': 'գոլ խփել / նշել',
  'ganar': 'հաղթել',
  'cuesta': 'արժե',
  'comprar': 'գնել',
  'vender': 'վաճառել',
  'buscar': 'փնտրել',
  'encontrar': 'գտնել',
  'abrir': 'բացել',
  'cerrar': 'փակել',
  'usar': 'օգտագործել',
  'usamos': 'օգտագործում ենք',
  'necesita': 'կարիք ունի',
  'puede': 'կարող է',
  'pueden': 'կարող են',
  'juegas': 'խաղո՞ւմ ես',
  'juegan': 'խաղում են',

  // Football & sports
  'fútbol': 'ֆուտբոլ',
  'baloncesto': 'բասկետբոլ',
  'tenis': 'թենիս',
  'balón': 'գնդակ',
  'pelota': 'գնդակ',
  'estadio': 'մարզադաշտ',
  'campo': 'դաշտ',
  'partido': 'խաղ / հանդիպում',
  'jugador': 'խաղացող',
  'jugadores': 'խաղացողներ',
  'futbolista': 'ֆուտբոլիստ',
  'portero': 'դարպասապահ',
  'defensa': 'պաշտպան',
  'centrocampista': 'կիսապաշտպան',
  'delantero': 'հարձակվող',
  'entrenador': 'մարզիչ',
  'árbitro': 'մրցավար',
  'camiseta': 'մարզաշապիկ',
  'botas': 'խաղակոշիկներ',
  'zapatillas': 'մարզակոշիկներ',
  'portería': 'դարպաս',
  'posición': 'դիրք',
  'entrenamiento': 'մարզում',
  'semifinal': 'կիսաեզրափակիչ',
  'cuartos': 'քառորդ եզրափակիչ',
  'octavos': '1/8 եզրափակիչ',
  'grupos': 'խմբեր',
  'fase': 'փուլ',
  'deporte': 'սպորտ',
  'deportista': 'մարզիկ',
  'deportistas': 'մարզիկներ',
  'deportivo': 'մարզական',
  'favorito': 'սիրելի',
  'favorita': 'սիրելի',
  'portugués': 'պորտուգալացի',
  'español': 'իսպաներեն / իսպանացի',
  'armenio': 'հայերեն / հայ',

  // Cars, GTA & transport
  'coche': 'ավտոմեքենա',
  'coches': 'ավտոմեքենաներ',
  'ruedas': 'անիվներ',
  'rueda': 'անիվ',
  'conductor': 'վարորդ',
  'carrera': 'մրցավազք',
  'garaje': 'ավտոտնակ',
  'avión': 'ինքնաթիռ',
  'tren': 'գնացք',
  'barco': 'նավ',
  'bicicleta': 'հեծանիվ',
  'moto': 'մոտոցիկլետ',
  'autobús': 'ավտոբուս',
  'motor': 'շարժիչ',
  'velocidad': 'արագություն',
  'rápido': 'արագ',
  'rápida': 'արագ',
  'lento': 'դանդաղ',
  'ciudad': 'քաղաք',
  'calle': 'փողոց',
  'aeropuerto': 'օդանավակայան',
  'hotel': 'հյուրանոց',
  'supermercado': 'սուպերմարկետ',
  'tienda': 'խանութ',
  'maleta': 'ճամպրուկ',
  'llave': 'բանալի',
  'llaves': 'բանալիներ',
  'videojuegos': 'վիդեոխաղեր',
  'videojuego': 'վիդեոխաղ',
  'consola': 'խաղային կոնսոլ',
  'teléfono': 'հեռախոս',
  'móvil': 'բջջային հեռախոս',
  'reloj': 'ժամացույց',
  'mochila': 'ուսապարկ',

  // Colors
  'color': 'գույն',
  'colores': 'գույներ',
  'rojo': 'կարմիր',
  'roja': 'կարմիր',
  'azul': 'կապույտ',
  'verde': 'կանաչ',
  'amarillo': 'դեղին',
  'negro': 'սև',
  'negra': 'սև',
  'blanco': 'սպիտակ',
  'blanca': 'սպիտակ',
  'naranja': 'նարնջագույն / նարինջ',
  'gris': 'մոխրագույն',
  'dorado': 'ոսկեգույն',
  'morado': 'մանուշակագույն',
  'rosa': 'վարդագույն',
  'marrón': 'շագանակագույն',

  // Days, months, time
  'día': 'օր',
  'días': 'օրեր',
  'semana': 'շաբաթ',
  'mes': 'ամիս',
  'meses': 'ամիսներ',
  'año': 'տարի',
  'años': 'տարիներ',
  'hora': 'ժամ',
  'lunes': 'երկուշաբթի',
  'martes': 'երեքշաբթի',
  'miércoles': 'չորեքշաբթի',
  'jueves': 'հինգշաբթի',
  'viernes': 'ուրբաթ',
  'sábado': 'շաբաթ օր',
  'domingo': 'կիրակի',
  'domingos': 'կիրակի օրերին',
  'enero': 'հունվար',
  'febrero': 'փետրվար',
  'marzo': 'մարտ',
  'abril': 'ապրիլ',
  'mayo': 'մայիս',
  'junio': 'հունիս',
  'julio': 'հուլիս',
  'agosto': 'օգոստոս',
  'septiembre': 'սեպտեմբեր',
  'octubre': 'հոկտեմբեր',
  'noviembre': 'նոյեմբեր',
  'diciembre': 'դեկտեմբեր',
  'noche': 'գիշեր',
  'tarde': 'երեկո / կեսօրից հետո',

  // Animals, food, professions, places, adjectives
  'animal': 'կենդանի',
  'animales': 'կենդանիներ',
  'perro': 'շուն',
  'gato': 'կատու',
  'león': 'առյուծ',
  'elefante': 'փիղ',
  'elefantes': 'փղեր',
  'tigre': 'վագր',
  'caballo': 'ձի',
  'pájaro': 'թռչուն',
  'pez': 'ձուկ',
  'tiburón': 'շնաձուկ',
  'águila': 'արծիվ',
  'comida': 'ուտելիք',
  'agua': 'ջուր',
  'pan': 'հաց',
  'pizza': 'պիցցա',
  'manzana': 'խնձոր',
  'plátano': 'բանան',
  'helado': 'պաղպաղակ',
  'chocolate': 'շոկոլադ',
  'queso': 'պանիր',
  'hamburguesa': 'համբուրգեր',
  'café': 'սուրճ',
  'leche': 'կաթ',
  'hielo': 'սառույց',
  'frío': 'սառը',
  'caliente': 'տաք',
  'grande': 'մեծ',
  'pequeño': 'փոքր',
  'redondo': 'կլոր',
  'caro': 'թանկ',
  'barato': 'էժան',
  'nuevo': 'նոր',
  'viejo': 'հին',
  'feliz': 'երջանիկ',
  'fuerte': 'ուժեղ',
  'inteligente': 'խելացի',
  'divertido': 'զվարճալի / հետաքրքիր',
  'emocionante': 'հուզիչ / հետաքրքիր',
  'médico': 'բժիշկ',
  'piloto': 'օդաչու',
  'policía': 'ոստիկան',
  'cocinero': 'խոհարար',
  'bombero': 'հրշեջ',
  'astronauta': 'տիեզերագնաց',
  'mecánico': 'մեխանիկ',
  'profesión': 'մասնագիտություն',
  'profesiones': 'մասնագիտություններ',
  'país': 'երկիր',
  'países': 'երկրներ',
  'españa': 'Իսպանիա',
  'armenia': 'Հայաստան',
  'portugal': 'Պորտուգալիա',
  'italia': 'Իտալիա',
  'francia': 'Ֆրանսիա',
  'brasil': 'Բրազիլիա',
  'argentina': 'Արգենտինա',
  'alemania': 'Գերմանիա',
  'japón': 'Ճապոնիա',
  'mar': 'ծով',
  'montaña': 'լեռ',
  'casa': 'տուն',
  'habitación': 'սենյակ',
  'colegio': 'դպրոց',
  'escuela': 'դպրոց',
  'amigo': 'ընկեր',
  'amigos': 'ընկերներ',
  'familia': 'ընտանիք',
  'persona': 'մարդ / անձ',
  'personas': 'մարդիկ',
  'imagen': 'նկար / պատկեր',
  'objeto': 'առարկա',
  'objetos': 'առարկաներ',
  'verbo': 'բայ',
  'verbos': 'բայեր',
  'palabra': 'բառ',
  'palabras': 'բառեր',
  'pregunta': 'հարց',
  'preguntas': 'հարցեր',
  'sorpresa': 'անակնկալ',
  'precio': 'գին',
  'justo': 'ճիշտ / արդար',
  'euros': 'եվրո',
  'euro': 'եվրո',
  'mi': 'իմ',
  'mis': 'իմ (հոգն.)',
  'tu': 'քո',
  'tus': 'քո (հոգն.)',
  'su': 'նրա',
  'mí': 'ինձ',
  'me': 'ինձ',
  'te': 'քեզ',
  'se': 'իրեն',
  'lo': 'այն',
  'este': 'այս',
  'esta': 'այս',
  'ese': 'այդ',
  'esa': 'այդ',
  'desaparecido': 'անհետացած',
  'perdida': 'կորած',
  'misterioso': 'խորհրդավոր',
  'desconocido': 'անծանոթ',
  'código': 'կոդ',
  'puerta': 'դուռ',
  'candado': 'կողպեք',
  'nota': 'գրություն / նամակ',
  'derecha': 'աջ',
  'izquierda': 'ձախ',
  'centro': 'կենտրոն',
  'arriba': 'վերև',
  'abajo': 'ներքև',
  'delante': 'առջևում',
  'detrás': 'հետևում',
  'encima': 'վրան',
  'debajo': 'տակը',
};

export function cleanWordToken(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/^[¡¿"'«»()[\]{}.,;:!?—-]+|[¡¿"'«»()[\]{}.,;:!?—-]+$/g, '')
    .trim();
}

export function lookupWordArmenian(rawWord: string): string | null {
  const token = cleanWordToken(rawWord);
  if (!token) return null;

  // Numeric token support (0-1000)
  if (/^\d+$/.test(token)) {
    const n = Number(token);
    if (n >= 0 && n <= 1000) {
      return `${numberToArmenian(n)} (${numberToSpanish(n)})`;
    }
    return token;
  }

  if (SPANISH_TO_ARMENIAN_WORDS[token]) {
    return SPANISH_TO_ARMENIAN_WORDS[token];
  }

  // Try singular fallback for simple plurals
  if (token.endsWith('s') && token.length > 3) {
    const sing = token.slice(0, -1);
    if (SPANISH_TO_ARMENIAN_WORDS[sing]) {
      return SPANISH_TO_ARMENIAN_WORDS[sing];
    }
  }
  if (token.endsWith('es') && token.length > 4) {
    const sing = token.slice(0, -2);
    if (SPANISH_TO_ARMENIAN_WORDS[sing]) {
      return SPANISH_TO_ARMENIAN_WORDS[sing];
    }
  }

  return null;
}

export function translateFallbackSentence(spanishText: string): string {
  const words = spanishText.split(/\s+/);
  const hits: string[] = [];
  for (const w of words) {
    const t = lookupWordArmenian(w);
    if (t) hits.push(`${cleanWordToken(w)} = ${t}`);
  }
  if (hits.length > 0) {
    return hits.slice(0, 5).join(' · ');
  }
  return 'Սեղմիր առանձին բառի վրա՝ ճշգրիտ թարգմանությունը տեսնելու համար։';
}
