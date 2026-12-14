// Datasets for Games 5-8: Copa de Fútbol, Ruleta de la Suerte, ¿Quién soy?, Verdad o Mentira

// GAME 5: LA COPA DE FÚTBOL
export interface FootballStage {
  id: string;
  nameEs: string;
  nameHy: string;
  rivalEs: string;
  rivalHy: string;
}

export const FOOTBALL_STAGES: FootballStage[] = [
  { id: 'entrenamiento', nameEs: 'Entrenamiento', nameHy: 'Մարզում', rivalEs: 'Equipo Juvenil', rivalHy: 'Երիտասարդական թիմ' },
  { id: 'grupos', nameEs: 'Fase de grupos', nameHy: 'Խմբային փուլ', rivalEs: 'Atlético Norte', rivalHy: 'Ատլետիկո Հյուսիս' },
  { id: 'octavos', nameEs: 'Octavos de final', nameHy: '1/8 եզրափակիչ', rivalEs: 'Real Valencia', rivalHy: 'Ռեալ Վալենսիա' },
  { id: 'cuartos', nameEs: 'Cuartos de final', nameHy: 'Քառորդ եզրափակիչ', rivalEs: 'Sporting Lisboa', rivalHy: 'Սպորտինգ Լիսաբոն' },
  { id: 'semifinal', nameEs: 'Semifinal', nameHy: 'Կիսաեզրափակիչ', rivalEs: 'Estrellas de Europa', rivalHy: 'Եվրոպայի աստղեր' },
  { id: 'final', nameEs: 'Gran final', nameHy: 'Մեծ եզրափակիչ', rivalEs: 'Cristiano Ronaldo FC', rivalHy: 'Կրիշտիանու Ռոնալդու ՖԱ' },
];

export interface FootballTask {
  id: string;
  kindEs: string;
  kindHy: string;
  questionEs: string;
  questionHy: string;
  hintEs: string;
  hintHy: string;
  answerEs: string;
  answerHy: string;
  choicesEs: string[];
}

export const FOOTBALL_TASKS: FootballTask[] = [
  { id: 'fb1', kindEs: 'Pregunta de fútbol', kindHy: 'Ֆուտբոլային հարց', questionEs: '¿Cuántos jugadores tiene un equipo en el campo?', questionHy: 'Քանի՞ խաղացող ունի թիմը դաշտում։', hintEs: 'Es un número entre diez y doce.', hintHy: 'Տասի և տասներկուսի միջև թիվ է։', answerEs: 'Un equipo tiene once jugadores en el campo.', answerHy: 'Թիմը դաշտում ունի տասնմեկ խաղացող։', choicesEs: ['Once jugadores', 'Nueve jugadores'] },
  { id: 'fb2', kindEs: 'Posición', kindHy: 'Դիրք', questionEs: '¿Qué jugador puede tocar el balón con las manos en su área?', questionHy: 'Ո՞ր խաղացողը կարող է իր տուգանայինում ձեռքով դիպչել գնդակին։', hintEs: 'Defiende la portería.', hintHy: 'Պաշտպանում է դարպասը։', answerEs: 'El portero.', answerHy: 'Դարպասապահը։', choicesEs: ['El portero', 'El delantero'] },
  { id: 'fb3', kindEs: 'Posición', kindHy: 'Դիրք', questionEs: '¿Cómo se llama el jugador que marca la mayoría de los goles?', questionHy: 'Ինչպե՞ս է կոչվում այն խաղացողը, որը խփում է գոլերի մեծ մասը։', hintEs: 'Juega delante, cerca de la portería rival.', hintHy: 'Խաղում է առջևում՝ մրցակցի դարպասի մոտ։', answerEs: 'El delantero.', answerHy: 'Հարձակվողը։', choicesEs: ['El delantero', 'El árbitro'] },
  { id: 'fb4', kindEs: 'Matemáticas del partido', kindHy: 'Խաղի մաթեմատիկա', questionEs: 'El marcador es tres a dos. Después hay dos goles más. ¿Cuántos goles hay en total?', questionHy: 'Հաշիվը 3-2 է։ Հետո ևս 2 գոլ է խփվում։ Ընդամենը քանի՞ գոլ կա։', hintEs: 'Suma tres más dos más dos.', hintHy: 'Գումարիր երեք, երկու և երկու։', answerEs: 'Hay siete goles en total.', answerHy: 'Ընդամենը կա յոթ գոլ։', choicesEs: ['Siete goles', 'Cinco goles'] },
  { id: 'fb5', kindEs: 'Color de camiseta', kindHy: 'Մարզաշապիկի գույն', questionEs: '¿De qué color es la camiseta tradicional del Real Madrid?', questionHy: 'Ի՞նչ գույնի է «Ռեալ Մադրիդի» ավանդական մարզաշապիկը։', hintEs: 'Es el color de la nieve.', hintHy: 'Ձյան գույնն է։', answerEs: 'La camiseta es blanca.', answerHy: 'Մարզաշապիկը սպիտակ է։', choicesEs: ['Blanca', 'Verde'] },
  { id: 'fb6', kindEs: 'Entrevista', kindHy: 'Հարցազրույց', questionEs: '¿Quién es tu futbolista favorito y por qué?', questionHy: 'Ո՞վ է քո սիրելի ֆուտբոլիստը և ինչո՞ւ։', hintEs: 'Empieza: Mi futbolista favorito es... porque...', hintHy: 'Սկսիր՝ Իմ սիրելի ֆուտբոլիստը ... է, որովհետև...', answerEs: 'Mi futbolista favorito es Cristiano Ronaldo porque es rápido y marca muchos goles.', answerHy: 'Իմ սիրելի ֆուտբոլիստը Կրիշտիանու Ռոնալդուն է, որովհետև նա արագ է և շատ գոլեր է խփում։', choicesEs: ['Cristiano Ronaldo', 'Mi jugador favorito'] },
  { id: 'fb7', kindEs: 'Palabra de fútbol', kindHy: 'Ֆուտբոլային բառ', questionEs: '¿Quién dirige el partido y tiene una tarjeta amarilla y una roja?', questionHy: 'Ո՞վ է վարում խաղը և ունի դեղին ու կարմիր քարտեր։', hintEs: 'Usa un silbato.', hintHy: 'Սուլիչ է օգտագործում։', answerEs: 'El árbitro.', answerHy: 'Մրցավարը։', choicesEs: ['El árbitro', 'El entrenador'] },
  { id: 'fb8', kindEs: 'Entrevista', kindHy: 'Հարցազրույց', questionEs: '¿De qué color es tu camiseta favorita y qué número llevas?', questionHy: 'Ի՞նչ գույնի է քո սիրելի մարզաշապիկը և ի՞նչ համար ես կրում։', hintEs: 'Di: Mi camiseta es... y llevo el número...', hintHy: 'Ասա՝ Իմ մարզաշապիկը ... է, և ես կրում եմ ... համարը։', answerEs: 'Mi camiseta es negra y naranja, y llevo el número siete.', answerHy: 'Իմ մարզաշապիկը սև և նարնջագույն է, և ես կրում եմ յոթ համարը։', choicesEs: ['Número siete', 'Número diez'] },
  { id: 'fb9', kindEs: 'Entrevista', kindHy: 'Հարցազրույց', questionEs: '¿En qué posición juegas o quieres jugar en el campo?', questionHy: 'Ո՞ր դիրքում ես խաղում կամ ուզում ես խաղալ դաշտում։', hintEs: 'Opciones: delantero, centrocampista, defensa o portero.', hintHy: 'Տարբերակներ՝ հարձակվող, կիսապաշտպան, պաշտպան կամ դարպասապահ։', answerEs: 'Juego como delantero porque me gusta marcar goles.', answerHy: 'Խաղում եմ որպես հարձակվող, որովհետև սիրում եմ գոլեր խփել։', choicesEs: ['Delantero', 'Centrocampista'] },
  { id: 'fb10', kindEs: 'Describe al futbolista', kindHy: 'Նկարագրիր ֆուտբոլիստին', questionEs: 'Describe a Cristiano Ronaldo con tres frases cortas en español.', questionHy: 'Նկարագրիր Կրիշտիանու Ռոնալդուին երեք կարճ նախադասությամբ իսպաներենով։', hintEs: 'Habla de su país, número y talento.', hintHy: 'Խոսիր նրա երկրի, համարի և տաղանդի մասին։', answerEs: 'Es portugués. Lleva el número siete. Es muy rápido y fuerte.', answerHy: 'Նա պորտուգալացի է։ Կրում է 7 համարը։ Նա շատ արագ և ուժեղ է։', choicesEs: ['Es portugués y rápido', 'Lleva el número siete'] },
  { id: 'fb11', kindEs: 'Entrevista', kindHy: 'Հարցազրույց', questionEs: '¿Qué haces antes de un partido importante?', questionHy: 'Ի՞նչ ես անում կարևոր խաղից առաջ։', hintEs: 'Piensa en: calentar, beber agua, escuchar música.', hintHy: 'Մտածիր՝ տաքանալ, ջուր խմել, երաժշտություն լսել։', answerEs: 'Antes de un partido bebo agua, escucho música y entreno.', answerHy: 'Խաղից առաջ ջուր եմ խմում, երաժշտություն եմ լսում և մարզվում եմ։', choicesEs: ['Entreno y bebo agua', 'Escucho música'] },
  { id: 'fb12', kindEs: 'Matemáticas del partido', kindHy: 'Խաղի մաթեմատիկա', questionEs: 'Cristiano marca dos goles en la primera parte y un hat-trick (tres goles) en la segunda. ¿Cuántos goles marca?', questionHy: 'Կրիշտիանուն առաջին խաղակեսում խփում է 2 գոլ, իսկ երկրորդում՝ հեթ-տրիկ (3 գոլ)։ Քանի՞ գոլ է խփում։', hintEs: 'Suma dos más tres.', hintHy: 'Գումարիր երկուսին երեք։', answerEs: 'Marca cinco goles.', answerHy: 'Խփում է հինգ գոլ։', choicesEs: ['Cinco goles', 'Cuatro goles'] },
  { id: 'fb13', kindEs: 'Palabra de fútbol', kindHy: 'Ֆուտբոլային բառ', questionEs: '¿Dónde juegan los equipos delante de miles de aficionados?', questionHy: 'Որտե՞ղ են խաղում թիմերը հազարավոր երկրպագուների առջև։', hintEs: 'Empieza por E.', hintHy: 'Սկսվում է E տառով։', answerEs: 'En el estadio.', answerHy: 'Մարզադաշտում։', choicesEs: ['En el estadio', 'En el garaje'] },
  { id: 'fb14', kindEs: 'Posición', kindHy: 'Դիրք', questionEs: '¿Cómo se llama la persona que dirige y entrena al equipo desde fuera del campo?', questionHy: 'Ինչպե՞ս է կոչվում այն մարդը, ով դաշտից դուրս ղեկավարում և մարզում է թիմը։', hintEs: 'Viene del verbo entrenar.', hintHy: 'Ծագում է entrenar (մարզել) բայից։', answerEs: 'El entrenador.', answerHy: 'Մարզիչը։', choicesEs: ['El entrenador', 'El defensa'] },
  { id: 'fb15', kindEs: 'Color de camiseta', kindHy: 'Մարզաշապիկի գույն', questionEs: '¿De qué color es la camiseta de la selección de Portugal?', questionHy: 'Ի՞նչ գույնի է Պորտուգալիայի հավաքականի մարզաշապիկը։', hintEs: 'Son dos colores: uno como el tomate y otro como el césped.', hintHy: 'Երկու գույն է՝ մեկը լոլիկի նման, մյուսը՝ խոտի։', answerEs: 'Es roja y verde.', answerHy: 'Կարմիր և կանաչ է։', choicesEs: ['Roja y verde', 'Azul y amarilla'] },
  { id: 'fb16', kindEs: 'Palabra de fútbol', kindHy: 'Ֆուտբոլային բառ', questionEs: '¿Qué zapato especial usan los futbolistas en el césped?', questionHy: 'Ի՞նչ հատուկ կոշիկ են կրում ֆուտբոլիստները խոտածածկին։', hintEs: 'Botas de...', hintHy: 'Խաղակոշիկներ (botas)...', answerEs: 'Las botas de fútbol.', answerHy: 'Ֆուտբոլի խաղակոշիկներ։', choicesEs: ['Botas de fútbol', 'Gafas de sol'] },
];

// GAME 6: LA RULETA DE LA SUERTE — 12 categories + 4 special sectors
export interface WheelSector {
  id: string;
  labelEs: string;
  labelHy: string;
  color: string;
  special?: 'doble' | 'turno_extra' | 'pista_gratis' | 'reto_bonus';
}

export const WHEEL_SECTORS: WheelSector[] = [
  { id: 'numeros', labelEs: 'Números', labelHy: 'Թվեր', color: '#F97316' },
  { id: 'futbol', labelEs: 'Fútbol', labelHy: 'Ֆուտբոլ', color: '#27272A' },
  { id: 'doble', labelEs: '×2 Puntos', labelHy: 'Կրկնակի միավոր', color: '#CA8A04', special: 'doble' },
  { id: 'matematicas', labelEs: 'Matemáticas', labelHy: 'Մաթեմատիկա', color: '#3F3F46' },
  { id: 'colores', labelEs: 'Colores', labelHy: 'Գույներ', color: '#EA580C' },
  { id: 'verbos', labelEs: 'Verbos', labelHy: 'Բայեր', color: '#1F2937' },
  { id: 'turno_extra', labelEs: 'Turno extra', labelHy: 'Լրացուցիչ քայլ', color: '#D97706', special: 'turno_extra' },
  { id: 'animales', labelEs: 'Animales', labelHy: 'Կենդանիներ', color: '#374151' },
  { id: 'coches', labelEs: 'Coches', labelHy: 'Մեքենաներ', color: '#C2410C' },
  { id: 'paises', labelEs: 'Países', labelHy: 'Երկրներ', color: '#27272A' },
  { id: 'pista_gratis', labelEs: 'Pista gratis', labelHy: 'Անվճար հուշում', color: '#B45309', special: 'pista_gratis' },
  { id: 'comida', labelEs: 'Comida', labelHy: 'Ուտելիք', color: '#3F3F46' },
  { id: 'profesiones', labelEs: 'Profesiones', labelHy: 'Մասնագիտություններ', color: '#EA580C' },
  { id: 'sorpresa', labelEs: 'Sorpresa', labelHy: 'Անակնկալ հարց', color: '#1F2937' },
  { id: 'reto_bonus', labelEs: 'Reto bonus', labelHy: 'Բոնուս առաջադրանք', color: '#EAB308', special: 'reto_bonus' },
  { id: 'reto_secreto', labelEs: 'Reto secreto', labelHy: 'Գաղտնի առաջադրանք', color: '#9A3412' },
];

export interface WheelTask {
  category: string;
  promptEs: string;
  promptHy: string;
  hintEs: string;
  hintHy: string;
  answerEs: string;
  answerHy: string;
  choicesEs: string[];
}

export const WHEEL_TASKS: WheelTask[] = [
  { category: 'numeros', promptEs: 'Cuenta de diez en diez desde diez hasta cien en español.', promptHy: 'Հաշվիր տասականներով տասից մինչև հարյուր իսպաներենով։', hintEs: 'Diez, veinte, treinta...', hintHy: 'Տասը, քսան, երեսուն...', answerEs: 'Diez, veinte, treinta, cuarenta, cincuenta, sesenta, setenta, ochenta, noventa, cien.', answerHy: '10, 20, 30, 40, 50, 60, 70, 80, 90, 100։', choicesEs: ['Diez... cien', 'Uno... diez'] },
  { category: 'numeros', promptEs: 'Di en español los números: 17, 44 y 89.', promptHy: 'Իսպաներեն ասա այս թվերը՝ 17, 44 և 89։', hintEs: 'Diecisiete, cuarenta y..., ochenta y...', hintHy: '17՝ diecisiete, 44՝ cuarenta y cuatro...', answerEs: 'Diecisiete, cuarenta y cuatro, ochenta y nueve.', answerHy: 'Տասնյոթ, քառասունչորս, ութսունինը։', choicesEs: ['Diecisiete, cuarenta y cuatro, ochenta y nueve', 'Setenta, catorce, noventa'] },
  { category: 'futbol', promptEs: 'Nombra tres posiciones de fútbol en español.', promptHy: 'Անվանիր ֆուտբոլի երեք դիրք իսպաներենով։', hintEs: 'Portero, defensa, delantero...', hintHy: 'Դարպասապահ, պաշտպան, հարձակվող...', answerEs: 'Portero, defensa, centrocampista y delantero.', answerHy: 'Դարպասապահ, պաշտպան, կիսապաշտպան և հարձակվող։', choicesEs: ['Portero, defensa, delantero', 'Piloto, médico, coche'] },
  { category: 'futbol', promptEs: 'Di una frase sobre tu equipo o futbolista favorito.', promptHy: 'Ասա մեկ նախադասություն քո սիրելի թիմի կամ ֆուտբոլիստի մասին։', hintEs: 'Mi futbolista favorito es... porque...', hintHy: 'Իմ սիրելի ֆուտբոլիստը ... է, որովհետև...', answerEs: 'Mi futbolista favorito es Cristiano Ronaldo porque es un campeón.', answerHy: 'Իմ սիրելի ֆուտբոլիստը Կրիշտիանու Ռոնալդուն է, որովհետև նա չեմպիոն է։', choicesEs: ['Es un campeón', 'Juega muy bien'] },
  { category: 'matematicas', promptEs: '¿Cuánto es nueve por siete menos tres? Di el resultado en español.', promptHy: 'Որքա՞ն է ինը անգամ յոթ հանած երեք։ Ասա պատասխանը իսպաներեն։', hintEs: 'Nueve por siete son sesenta y tres.', hintHy: 'Ինը անգամ յոթ՝ վաթսուներեք։', answerEs: 'Sesenta (60).', answerHy: 'Վաթսուն (60)։', choicesEs: ['Sesenta', 'Cincuenta y cinco'] },
  { category: 'matematicas', promptEs: '¿Cuánto es cuarenta y cinco más treinta y cinco?', promptHy: 'Որքա՞ն է քառասունհինգին գումարած երեսունհինգ։', hintEs: 'Cuarenta más treinta son setenta, y cinco más cinco son diez.', hintHy: '40 + 30 = 70, իսկ 5 + 5 = 10։', answerEs: 'Ochenta (80).', answerHy: 'Ութսուն (80)։', choicesEs: ['Ochenta', 'Setenta y cinco'] },
  { category: 'colores', promptEs: 'Nombra cinco colores en español y señala un objeto de uno de esos colores.', promptHy: 'Անվանիր հինգ գույն իսպաներենով և ցույց տուր այդ գույներից մեկով առարկա։', hintEs: 'Negro, naranja, dorado, rojo, azul...', hintHy: 'Սև, նարնջագույն, ոսկեգույն, կարմիր, կապույտ...', answerEs: 'Negro, naranja, dorado, blanco, azul. Mi camiseta es negra.', answerHy: 'Սև, նարնջագույն, ոսկեգույն, սպիտակ, կապույտ։ Իմ վերնաշապիկը սև է։', choicesEs: ['Negro, naranja, rojo, azul, verde', 'Uno, dos, tres, cuatro, cinco'] },
  { category: 'colores', promptEs: '¿Qué color sale si mezclas amarillo y azul?', promptHy: 'Ի՞նչ գույն է ստացվում, երբ խառնում ես դեղինը և կապույտը։', hintEs: 'Es el color del campo de fútbol.', hintHy: 'Ֆուտբոլի դաշտի գույնն է։', answerEs: 'El color verde.', answerHy: 'Կանաչ գույնը։', choicesEs: ['Verde', 'Naranja'] },
  { category: 'verbos', promptEs: 'Haz una frase con el verbo JUGAR en presente.', promptHy: 'Կազմիր նախադասություն JUGAR (խաղալ) բայով՝ ներկա ժամանակով։', hintEs: 'Yo juego al...', hintHy: 'Ես խաղում եմ...', answerEs: 'Yo juego al fútbol con mis amigos.', answerHy: 'Ես ֆուտբոլ եմ խաղում իմ ընկերների հետ։', choicesEs: ['Yo juego al fútbol', 'Yo como fútbol'] },
  { category: 'verbos', promptEs: 'Di tres verbos que haces cada día.', promptHy: 'Ասա երեք բայ, որոնք անում ես ամեն օր։', hintEs: 'Comer, estudiar, dormir, jugar...', hintHy: 'Ուտել, սովորել, քնել, խաղալ...', answerEs: 'Estudiar, comer, jugar y dormir.', answerHy: 'Սովորել, ուտել, խաղալ և քնել։', choicesEs: ['Comer, jugar, dormir', 'Rojo, grande, rápido'] },
  { category: 'animales', promptEs: 'Nombra cuatro animales en español y di cuál es el más rápido.', promptHy: 'Անվանիր չորս կենդանի իսպաներենով և ասա՝ որն է ամենաարագը։', hintEs: 'León, tigre, caballo, águila...', hintHy: 'Առյուծ, վագր, ձի, արծիվ...', answerEs: 'Perro, gato, león y caballo. El león es muy rápido.', answerHy: 'Շուն, կատու, առյուծ և ձի։ Առյուծը շատ արագ է։', choicesEs: ['León, tigre, perro, gato', 'Coche, tren, moto, avión'] },
  { category: 'animales', promptEs: '¿Qué animal es el rey de la selva?', promptHy: 'Ո՞ր կենդանին է ջունգլիների արքան։', hintEs: 'Empieza por L.', hintHy: 'Սկսվում է L տառով։', answerEs: 'El león.', answerHy: 'Առյուծը։', choicesEs: ['El león', 'El elefante'] },
  { category: 'coches', promptEs: 'Describe el coche de tus sueños: marca, color y velocidad.', promptHy: 'Նկարագրիր քո երազանքի մեքենան՝ մակնիշը, գույնը և արագությունը։', hintEs: 'Mi coche favorito es... Es de color... Es muy rápido.', hintHy: 'Իմ սիրելի մեքենան ... է։ Գույնը ... է։ Շատ արագ է։', answerEs: 'Mi coche favorito es un Lamborghini negro y naranja. Es súper rápido.', answerHy: 'Իմ սիրելի մեքենան սև և նարնջագույն Լամբորգինի է։ Այն գերարագ է։', choicesEs: ['Un Lamborghini rápido', 'Un Ferrari rojo'] },
  { category: 'coches', promptEs: '¿Cuántas ruedas tienen tres coches juntos?', promptHy: 'Քանի՞ անիվ ունեն երեք մեքենաները միասին։', hintEs: 'Tres por cuatro.', hintHy: 'Երեք անգամ չորս։', answerEs: 'Doce ruedas.', answerHy: 'Տասներկու անիվ։', choicesEs: ['Doce ruedas', 'Diez ruedas'] },
  { category: 'paises', promptEs: 'Nombra cinco países en español.', promptHy: 'Անվանիր հինգ երկիր իսպաներենով։', hintEs: 'Armenia, España, Portugal, Italia, Brasil...', hintHy: 'Հայաստան, Իսպանիա, Պորտուգալիա, Իտալիա, Բրազիլիա...', answerEs: 'Armenia, España, Portugal, Argentina y Francia.', answerHy: 'Հայաստան, Իսպանիա, Պորտուգալիա, Արգենտինա և Ֆրանսիա։', choicesEs: ['Armenia, España, Portugal, Italia, Brasil', 'Lunes, martes, miércoles, jueves, viernes'] },
  { category: 'paises', promptEs: '¿De qué país es Madrid?', promptHy: 'Ո՞ր երկրի մայրաքաղաքն է Մադրիդը։', hintEs: 'Allí se habla español.', hintHy: 'Այնտեղ խոսում են իսպաներեն։', answerEs: 'Madrid es la capital de España.', answerHy: 'Մադրիդը Իսպանիայի մայրաքաղաքն է։', choicesEs: ['España', 'Portugal'] },
  { category: 'comida', promptEs: '¿Cuál es tu comida favorita y qué bebes con ella?', promptHy: 'Ո՞րն է քո սիրելի ուտելիքը և ի՞նչ ես խմում դրա հետ։', hintEs: 'Mi comida favorita es... y bebo...', hintHy: 'Իմ սիրելի ուտելիքը ... է, և ես խմում եմ...', answerEs: 'Mi comida favorita es la pizza y bebo agua o zumo de naranja.', answerHy: 'Իմ սիրելի ուտելիքը պիցցան է, և ես խմում եմ ջուր կամ նարնջի հյութ։', choicesEs: ['Pizza y agua', 'Hamburguesa y zumo'] },
  { category: 'profesiones', promptEs: '¿Qué hace un piloto y qué hace un médico?', promptHy: 'Ի՞նչ է անում օդաչուն և ի՞նչ է անում բժիշկը։', hintEs: 'El piloto conduce un avión. El médico ayuda a las personas.', hintHy: 'Օդաչուն ինքնաթիռ է վարում։ Բժիշկը օգնում է մարդկանց։', answerEs: 'El piloto vuela un avión y el médico cuida la salud.', answerHy: 'Օդաչուն թռչում է ինքնաթիռով, իսկ բժիշկը հոգ է տանում առողջության մասին։', choicesEs: ['Vuela un avión / ayuda a personas', 'Juega al tenis / vende fruta'] },
  { category: 'sorpresa', promptEs: 'Haz una pregunta en español a tu rival ahora mismo.', promptHy: 'Հենց հիմա իսպաներենով մեկ հարց տուր քո մրցակցին։', hintEs: 'Por ejemplo: ¿Cuál es tu color favorito? o ¿Qué haces el domingo?', hintHy: 'Օրինակ՝ Ո՞րն է քո սիրելի գույնը կամ ի՞նչ ես անում կիրակի օրը։', answerEs: '¿Qué te gusta hacer en tu tiempo libre?', answerHy: 'Ի՞նչ ես սիրում անել ազատ ժամանակ։', choicesEs: ['¿Cuál es tu color favorito?', '¿Qué haces el domingo?'] },
  { category: 'reto_secreto', promptEs: 'Di tu número favorito, tu color favorito y tu deporte favorito en una sola frase.', promptHy: 'Մեկ նախադասությամբ ասա քո սիրելի թիվը, սիրելի գույնը և սիրելի սպորտը։', hintEs: 'Mi número favorito es..., mi color es... y mi deporte es...', hintHy: 'Իմ սիրելի թիվը ... է, գույնը՝ ..., իսկ սպորտը՝ ...', answerEs: 'Mi número favorito es el siete, mi color es el negro y mi deporte es el fútbol.', answerHy: 'Իմ սիրելի թիվը յոթն է, գույնը՝ սևը, իսկ սպորտը՝ ֆուտբոլը։', choicesEs: ['Siete, negro y fútbol', 'Diez, azul y tenis'] },
];

// GAME 7: ¿QUIÉN SOY? — 36+ riddles across 6 categories
export interface WhoAmIItem {
  id: string;
  category: 'deportistas' | 'animales' | 'profesiones' | 'objetos' | 'transportes' | 'comida';
  categoryEs: string;
  categoryHy: string;
  cluesEs: string[];
  cluesHy: string[];
  answerEs: string;
  answerHy: string;
  choicesEs: string[];
}

export const WHO_AM_I_DATA: WhoAmIItem[] = [
  // Deportistas
  { id: 'w1', category: 'deportistas', categoryEs: 'Deportistas', categoryHy: 'Մարզիկներ', cluesEs: ['Juego al fútbol.', 'Llevo el número siete.', 'Soy portugués.', 'Marco muchos goles y celebro diciendo ¡Siuuu!'], cluesHy: ['Ես ֆուտբոլ եմ խաղում։', 'Կրում եմ յոթ համարը։', 'Ես պորտուգալացի եմ։', 'Շատ գոլեր եմ խփում և տոնում եմ «Սիո՜ւ» բացականչելով։'], answerEs: 'Cristiano Ronaldo', answerHy: 'Կրիշտիանու Ռոնալդու', choicesEs: ['Cristiano Ronaldo', 'Kylian Mbappé'] },
  { id: 'w2', category: 'deportistas', categoryEs: 'Deportistas', categoryHy: 'Մարզիկներ', cluesEs: ['Juego al fútbol.', 'Soy argentino.', 'Llevo el número diez.', 'Gané el Mundial de 2022.'], cluesHy: ['Ես ֆուտբոլ եմ խաղում։', 'Ես արգենտինացի եմ։', 'Կրում եմ տասը համարը։', 'Հաղթել եմ 2022-ի Աշխարհի առաջնությունը։'], answerEs: 'Lionel Messi', answerHy: 'Լիոնել Մեսի', choicesEs: ['Lionel Messi', 'Neymar'] },
  { id: 'w3', category: 'deportistas', categoryEs: 'Deportistas', categoryHy: 'Մարզիկներ', cluesEs: ['Soy futbolista francés.', 'Corro súper rápido.', 'Juego en Madrid.', 'Gané el Mundial cuando era muy joven.'], cluesHy: ['Ես ֆրանսիացի ֆուտբոլիստ եմ։', 'Շատ արագ եմ վազում։', 'Խաղում եմ Մադրիդում։', 'Շատ երիտասարդ տարիքում հաղթել եմ Աշխարհի առաջնությունը։'], answerEs: 'Kylian Mbappé', answerHy: 'Կիլիան Մբապե', choicesEs: ['Kylian Mbappé', 'Erling Haaland'] },
  { id: 'w4', category: 'deportistas', categoryEs: 'Deportistas', categoryHy: 'Մարզիկներ', cluesEs: ['Soy un futbolista famoso de Armenia.', 'Juego en Italia.', 'Soy centrocampista inteligente.', 'Fui capitán de la selección de Armenia.'], cluesHy: ['Ես Հայաստանի հայտնի ֆուտբոլիստ եմ։', 'Խաղում եմ Իտալիայում։', 'Ես խելացի կիսապաշտպան եմ։', 'Եղել եմ Հայաստանի հավաքականի ավագը։'], answerEs: 'Henrikh Mkhitaryan', answerHy: 'Հենրիխ Մխիթարյան', choicesEs: ['Henrikh Mkhitaryan', 'Cristiano Ronaldo'] },
  { id: 'w5', category: 'deportistas', categoryEs: 'Deportistas', categoryHy: 'Մարզիկներ', cluesEs: ['Juego al baloncesto.', 'Soy muy alto y fuerte.', 'Llevo el número 23 en la NBA.', 'Soy famoso en todo el mundo.'], cluesHy: ['Ես բասկետբոլ եմ խաղում։', 'Շատ բարձրահասակ և ուժեղ եմ։', 'NBA-ում կրում եմ 23 համարը։', 'Հայտնի եմ ամբողջ աշխարհում։'], answerEs: 'LeBron James', answerHy: 'Լեբրոն Ջեյմս', choicesEs: ['LeBron James', 'Rafael Nadal'] },
  { id: 'w6', category: 'deportistas', categoryEs: 'Deportistas', categoryHy: 'Մարզիկներ', cluesEs: ['Juego al tenis.', 'Soy español.', 'Gané muchos torneos en París.', 'Juego con la mano izquierda.'], cluesHy: ['Ես թենիս եմ խաղում։', 'Ես իսպանացի եմ։', 'Շատ մրցաշարեր եմ հաղթել Փարիզում։', 'Խաղում եմ ձախ ձեռքով։'], answerEs: 'Rafael Nadal', answerHy: 'Ռաֆայել Նադալ', choicesEs: ['Rafael Nadal', 'Novak Djokovic'] },

  // Animales
  { id: 'w7', category: 'animales', categoryEs: 'Animales', categoryHy: 'Կենդանիներ', cluesEs: ['Soy muy grande y gris.', 'Tengo orejas enormes.', 'Tengo una trompa larga.', 'Vivo en África y Asia.'], cluesHy: ['Ես շատ մեծ և մոխրագույն եմ։', 'Ունեմ հսկայական ականջներ։', 'Ունեմ երկար կնճիթ։', 'Ապրում եմ Աֆրիկայում և Ասիայում։'], answerEs: 'El elefante', answerHy: 'Փիղը', choicesEs: ['El elefante', 'El caballo'] },
  { id: 'w8', category: 'animales', categoryEs: 'Animales', categoryHy: 'Կենդանիներ', cluesEs: ['Soy el mejor amigo de las personas.', 'Corro y juego en el parque.', 'Me gusta comer carne y huesos.', 'Digo ¡guau, guau!'], cluesHy: ['Ես մարդկանց լավագույն ընկերն եմ։', 'Վազում և խաղում եմ այգում։', 'Սիրում եմ միս և ոսկորներ ուտել։', 'Ասում եմ՝ հաֆ, հաֆ։'], answerEs: 'El perro', answerHy: 'Շունը', choicesEs: ['El perro', 'El gato'] },
  { id: 'w9', category: 'animales', categoryEs: 'Animales', categoryHy: 'Կենդանիներ', cluesEs: ['Vivo en el mar.', 'Tengo muchos dientes.', 'Nado muy rápido.', 'Soy un pez grande y fuerte.'], cluesHy: ['Ապրում եմ ծովում։', 'Ունեմ շատ ատամներ։', 'Շատ արագ եմ լողում։', 'Ես մեծ և ուժեղ ձուկ եմ։'], answerEs: 'El tiburón', answerHy: 'Շնաձուկը', choicesEs: ['El tiburón', 'El delfín'] },
  { id: 'w10', category: 'animales', categoryEs: 'Animales', categoryHy: 'Կենդանիներ', cluesEs: ['Tengo rayas negras y naranjas.', 'Soy un felino muy fuerte.', 'Corro y salto muy bien.', 'Vivo en la selva.'], cluesHy: ['Ունեմ սև և նարնջագույն գծեր։', 'Շատ ուժեղ կատվազգի եմ։', 'Շատ լավ վազում և ցատկում եմ։', 'Ապրում եմ ջունգլիներում։'], answerEs: 'El tigre', answerHy: 'Վագրը', choicesEs: ['El tigre', 'El león'] },
  { id: 'w11', category: 'animales', categoryEs: 'Animales', categoryHy: 'Կենդանիներ', cluesEs: ['Puedo volar muy alto.', 'Tengo dos alas grandes.', 'Tengo una vista excelente.', 'Soy un pájaro fuerte y rápido.'], cluesHy: ['Կարող եմ շատ բարձր թռչել։', 'Ունեմ երկու մեծ թև։', 'Ունեմ հիանալի տեսողություն։', 'Ես ուժեղ և արագ թռչուն եմ։'], answerEs: 'El águila', answerHy: 'Արծիվը', choicesEs: ['El águila', 'El pingüino'] },

  // Profesiones
  { id: 'w12', category: 'profesiones', categoryEs: 'Profesiones', categoryHy: 'Մասնագիտություններ', cluesEs: ['Trabajo en un hospital.', 'Llevo una bata blanca.', 'Ayudo a las personas enfermas.', 'Receto medicinas.'], cluesHy: ['Աշխատում եմ հիվանդանոցում։', 'Կրում եմ սպիտակ խալաթ։', 'Օգնում եմ հիվանդ մարդկանց։', 'Դեղեր եմ նշանակում։'], answerEs: 'El médico', answerHy: 'Բժիշկը', choicesEs: ['El médico', 'El cocinero'] },
  { id: 'w13', category: 'profesiones', categoryEs: 'Profesiones', categoryHy: 'Մասնագիտություններ', cluesEs: ['Trabajo en un aeropuerto y en el cielo.', 'Conduzco un avión.', 'Viajo a muchos países.', 'Llevo uniforme.'], cluesHy: ['Աշխատում եմ օդանավակայանում և երկնքում։', 'Վարում եմ ինքնաթիռ։', 'Ճանապարհորդում եմ շատ երկրներ։', 'Կրում եմ համազգեստ։'], answerEs: 'El piloto', answerHy: 'Օդաչուն', choicesEs: ['El piloto', 'El mecánico'] },
  { id: 'w14', category: 'profesiones', categoryEs: 'Profesiones', categoryHy: 'Մասնագիտություններ', cluesEs: ['Trabajo en un restaurante.', 'Uso cuchillos y sartenes.', 'Preparo pizza, pasta y carne.', 'Me gusta la buena comida.'], cluesHy: ['Աշխատում եմ ռեստորանում։', 'Օգտագործում եմ դանակներ և թավաներ։', 'Պատրաստում եմ պիցցա, մակարոն և միս։', 'Սիրում եմ համեղ ուտելիք։'], answerEs: 'El cocinero', answerHy: 'Խոհարարը', choicesEs: ['El cocinero', 'El policía'] },
  { id: 'w15', category: 'profesiones', categoryEs: 'Profesiones', categoryHy: 'Մասնագիտություններ', cluesEs: ['Trabajo en un garaje.', 'Reparo coches y motos.', 'Conozco muy bien los motores.', 'Uso herramientas.'], cluesHy: ['Աշխատում եմ ավտոտնակում։', 'Վերանորոգում եմ մեքենաներ և մոտոցիկլետներ։', 'Շատ լավ գիտեմ շարժիչները։', 'Օգտագործում եմ գործիքներ։'], answerEs: 'El mecánico', answerHy: 'Մեխանիկը', choicesEs: ['El mecánico', 'El bombero'] },
  { id: 'w16', category: 'profesiones', categoryEs: 'Profesiones', categoryHy: 'Մասնագիտություններ', cluesEs: ['Trabajo en una escuela o por internet.', 'Enseño idiomas o matemáticas.', 'Hago preguntas interesantes.', 'Ayudo a los estudiantes a mejorar.'], cluesHy: ['Աշխատում եմ դպրոցում կամ օնլայն։', 'Դասավանդում եմ լեզուներ կամ մաթեմատիկա։', 'Հետաքրքիր հարցեր եմ տալիս։', 'Օգնում եմ աշակերտներին առաջադիմել։'], answerEs: 'La profesora / El profesor', answerHy: 'Ուսուցչուհին / Ուսուցիչը', choicesEs: ['La profesora', 'El astronauta'] },

  // Objetos
  { id: 'w17', category: 'objetos', categoryEs: 'Objetos', categoryHy: 'Առարկաներ', cluesEs: ['Soy pequeño y tengo pantalla.', 'Puedes llamar a tus amigos conmigo.', 'También puedes jugar y ver vídeos.', 'Casi siempre estoy en tu bolsillo.'], cluesHy: ['Ես փոքր եմ և ունեմ էկրան։', 'Ինձնով կարող ես զանգել ընկերներիդ։', 'Կարող ես նաև խաղալ և վիդեոներ դիտել։', 'Գրեթե միշտ գրպանումդ եմ։'], answerEs: 'El teléfono móvil', answerHy: 'Բջջային հեռախոսը', choicesEs: ['El teléfono móvil', 'La mochila'] },
  { id: 'w18', category: 'objetos', categoryEs: 'Objetos', categoryHy: 'Առարկաներ', cluesEs: ['Tengo números del uno al doce.', 'Te digo qué hora es.', 'Puedes llevarme en la muñeca.', 'Tengo agujas o pantalla digital.'], cluesHy: ['Ունեմ թվեր մեկից տասներկու։', 'Քեզ ասում եմ՝ ժամը քանիսն է։', 'Կարող ես ինձ կրել դաստակիդ։', 'Ունեմ սլաքներ կամ թվային էկրան։'], answerEs: 'El reloj', answerHy: 'Ժամացույցը', choicesEs: ['El reloj', 'La llave'] },
  { id: 'w19', category: 'objetos', categoryEs: 'Objetos', categoryHy: 'Առարկաներ', cluesEs: ['Soy redondo.', 'Me usan veintidós jugadores.', 'Me patean con las botas.', 'Si entro en la portería, todos gritan ¡GOL!'], cluesHy: ['Ես կլոր եմ։', 'Ինձ օգտագործում են 22 խաղացող։', 'Ինձ հարվածում են խաղակոշիկներով։', 'Եթե մտնում եմ դարպասը, բոլորը գոռում են՝ ԳՈ՜Լ։'], answerEs: 'El balón', answerHy: 'Գնդակը', choicesEs: ['El balón', 'El trofeo'] },
  { id: 'w20', category: 'objetos', categoryEs: 'Objetos', categoryHy: 'Առարկաներ', cluesEs: ['Soy dorado y brillante.', 'Me levantan los ganadores.', 'Estoy en el estadio en la final.', 'Soy el premio del campeonato.'], cluesHy: ['Ես ոսկեգույն և փայլուն եմ։', 'Ինձ բարձրացնում են հաղթողները։', 'Եզրափակչում մարզադաշտում եմ։', 'Ես առաջնության մրցանակն եմ։'], answerEs: 'El trofeo / La copa', answerHy: 'Գավաթը / մրցանակը', choicesEs: ['El trofeo', 'La camiseta'] },

  // Transportes
  { id: 'w21', category: 'transportes', categoryEs: 'Transportes', categoryHy: 'Տրանսպորտ', cluesEs: ['Tengo dos alas y motores potentes.', 'Vuelo muy rápido por las nubes.', 'Salgo del aeropuerto.', 'Puedo cruzar el océano.'], cluesHy: ['Ունեմ երկու թև և հզոր շարժիչներ։', 'Շատ արագ թռչում եմ ամպերի միջով։', 'Թռիչքս սկսում եմ օդանավակայանից։', 'Կարող եմ անցնել օվկիանոսը։'], answerEs: 'El avión', answerHy: 'Ինքնաթիռը', choicesEs: ['El avión', 'El barco'] },
  { id: 'w22', category: 'transportes', categoryEs: 'Transportes', categoryHy: 'Տրանսպորտ', cluesEs: ['Tengo cuatro ruedas y un volante.', 'Soy muy famoso en GTA.', 'Puedo ser Ferrari, Lamborghini o BMW.', 'Duermo en el garaje.'], cluesHy: ['Ունեմ չորս անիվ և ղեկ։', 'Շատ հայտնի եմ GTA-ում։', 'Կարող եմ լինել Ֆերարի, Լամբորգինի կամ BMW։', 'Քնում եմ ավտոտնակում։'], answerEs: 'El coche deportivo', answerHy: 'Սպորտային մեքենան', choicesEs: ['El coche deportivo', 'La bicicleta'] },
  { id: 'w23', category: 'transportes', categoryEs: 'Transportes', categoryHy: 'Տրանսպորտ', cluesEs: ['Tengo dos ruedas y pedales.', 'No uso gasolina.', 'Es un deporte muy sano.', 'Vas conmigo por el parque.'], cluesHy: ['Ունեմ երկու անիվ և ոտնակներ։', 'Բենզին չեմ օգտագործում։', 'Շատ առողջարար սպորտ է։', 'Ինձնով գնում ես այգի։'], answerEs: 'La bicicleta', answerHy: 'Հեծանիվը', choicesEs: ['La bicicleta', 'La moto'] },
  { id: 'w24', category: 'transportes', categoryEs: 'Transportes', categoryHy: 'Տրանսպորտ', cluesEs: ['Navego por el mar.', 'No tengo ruedas.', 'Tengo capitán.', 'Puedo llevar coches y personas por el agua.'], cluesHy: ['Լողում եմ ծովով։', 'Անիվներ չունեմ։', 'Ունեմ նավապետ։', 'Ջրով կարող եմ տեղափոխել մեքենաներ և մարդիկ։'], answerEs: 'El barco', answerHy: 'Նավը', choicesEs: ['El barco', 'El tren'] },

  // Comida
  { id: 'w25', category: 'comida', categoryEs: 'Comida', categoryHy: 'Ուտելիք', cluesEs: ['Soy redonda y caliente.', 'Tengo queso y tomate.', 'Soy muy famosa en Italia.', 'Se corta en triángulos.'], cluesHy: ['Ես կլոր և տաք եմ։', 'Ունեմ պանիր և լոլիկ։', 'Շատ հայտնի եմ Իտալիայում։', 'Կտրվում եմ եռանկյունների։'], answerEs: 'La pizza', answerHy: 'Պիցցան', choicesEs: ['La pizza', 'La manzana'] },
  { id: 'w26', category: 'comida', categoryEs: 'Comida', categoryHy: 'Ուտելիք', cluesEs: ['Soy dulce y muy frío.', 'Me comes en verano.', 'Puedo ser de chocolate o vainilla.', 'Si hace calor, me derrito.'], cluesHy: ['Ես քաղցր և շատ սառն եմ։', 'Ինձ ուտում են ամռանը։', 'Կարող եմ լինել շոկոլադի կամ վանիլի։', 'Եթե շոգ է, հալվում եմ։'], answerEs: 'El helado', answerHy: 'Պաղպաղակը', choicesEs: ['El helado', 'El queso'] },
  { id: 'w27', category: 'comida', categoryEs: 'Comida', categoryHy: 'Ուտելիք', cluesEs: ['Soy una fruta amarilla y larga.', 'Los monos me adoran.', 'Los deportistas me comen para tener energía.', 'No soy redonda.'], cluesHy: ['Ես դեղին և երկար միրգ եմ։', 'Կապիկները պաշտում են ինձ։', 'Մարզիկները ուտում են ինձ՝ էներգիա ստանալու համար։', 'Կլոր չեմ։'], answerEs: 'El plátano', answerHy: 'Բանանը', choicesEs: ['El plátano', 'La naranja'] },
  { id: 'w28', category: 'comida', categoryEs: 'Comida', categoryHy: 'Ուտելիք', cluesEs: ['Tengo pan arriba y pan abajo.', 'En el centro tengo carne y queso.', 'Soy muy popular con patatas fritas.', 'Se come con las manos.'], cluesHy: ['Վերևում և ներքևում հաց ունեմ։', 'Մեջտեղում ունեմ միս և պանիր։', 'Շատ սիրված եմ կարտոֆիլ ֆրիի հետ։', 'Ուտում են ձեռքերով։'], answerEs: 'La hamburguesa', answerHy: 'Համբուրգերը', choicesEs: ['La hamburguesa', 'La sopa'] },
];

// GAME 8: VERDAD O MENTIRA — 40 statements with Spanish + Armenian explanations
export interface TrueFalseItem {
  id: string;
  statementEs: string;
  statementHy: string;
  isTrue: boolean;
  explanationEs: string;
  explanationHy: string;
  hintEs: string;
  hintHy: string;
}

export const TRUE_FALSE_DATA: TrueFalseItem[] = [
  { id: 'tf1', statementEs: 'Una semana tiene diez días.', statementHy: 'Շաբաթն ունի տասը օր։', isTrue: false, explanationEs: 'Es falso. Una semana tiene siete días.', explanationHy: 'Սուտ է։ Շաբաթն ունի յոթ օր։', hintEs: 'Cuenta de lunes a domingo.', hintHy: 'Հաշվիր երկուշաբթիից կիրակի։' },
  { id: 'tf2', statementEs: 'Un equipo de fútbol juega normalmente con once jugadores en el campo.', statementHy: 'Ֆուտբոլի թիմը սովորաբար դաշտում խաղում է տասնմեկ խաղացողով։', isTrue: true, explanationEs: 'Es verdadero: diez jugadores de campo y un portero.', explanationHy: 'Ճիշտ է՝ տասը դաշտային խաղացող և մեկ դարպասապահ։', hintEs: 'Piensa en el portero más diez.', hintHy: 'Մտածիր՝ դարպասապահ և տասը խաղացող։' },
  { id: 'tf3', statementEs: 'Los elefantes pueden volar.', statementHy: 'Փղերը կարող են թռչել։', isTrue: false, explanationEs: 'Es falso. Los elefantes son muy pesados y no tienen alas.', explanationHy: 'Սուտ է։ Փղերը շատ ծանր են և թևեր չունեն։', hintEs: '¿Tienen alas los elefantes?', hintHy: 'Փղերը թևե՞ր ունեն։' },
  { id: 'tf4', statementEs: 'El hielo es frío.', statementHy: 'Սառույցը սառն է։', isTrue: true, explanationEs: 'Es verdadero. El hielo es agua congelada y muy fría.', explanationHy: 'Ճիշտ է։ Սառույցը սառած և շատ սառը ջուր է։', hintEs: 'Toca un cubo de hielo mentalmente.', hintHy: 'Մտովի պատկերացրու սառույցը։' },
  { id: 'tf5', statementEs: 'Diciembre es el último mes del año.', statementHy: 'Դեկտեմբերը տարվա վերջին ամիսն է։', isTrue: true, explanationEs: 'Es verdadero. Es el mes número doce.', explanationHy: 'Ճիշտ է։ Դա տասներկուերորդ ամիսն է։', hintEs: 'Después de diciembre empieza enero.', hintHy: 'Դեկտեմբերից հետո գալիս է հունվարը։' },
  { id: 'tf6', statementEs: 'Dos más dos son cinco.', statementHy: 'Երկուսին գումարած երկու՝ հինգ է։', isTrue: false, explanationEs: 'Es falso. Dos más dos son cuatro.', explanationHy: 'Սուտ է։ Երկուսին գումարած երկու՝ չորս է։', hintEs: 'Haz la suma fácil.', hintHy: 'Կատարիր պարզ գումարումը։' },
  { id: 'tf7', statementEs: 'Cristiano Ronaldo es de Portugal.', statementHy: 'Կրիշտիանու Ռոնալդուն Պորտուգալիայից է։', isTrue: true, explanationEs: 'Es verdadero. Nació en Madeira, Portugal.', explanationHy: 'Ճիշտ է։ Նա ծնվել է Մադեյրայում՝ Պորտուգալիայում։', hintEs: 'Piensa en su selección nacional.', hintHy: 'Հիշիր նրա ազգային հավաքականը։' },
  { id: 'tf8', statementEs: 'Un coche normal tiene seis ruedas.', statementHy: 'Սովորական մեքենան ունի վեց անիվ։', isTrue: false, explanationEs: 'Es falso. Un coche normal tiene cuatro ruedas.', explanationHy: 'Սուտ է։ Սովորական մեքենան ունի չորս անիվ։', hintEs: 'Dos delante y dos detrás.', hintHy: 'Երկուսը՝ առջևում, երկուսը՝ հետևում։' },
  { id: 'tf9', statementEs: 'El número dieciocho es un número par.', statementHy: 'Տասնութը զույգ թիվ է։', isTrue: true, explanationEs: 'Es verdadero. Dieciocho dividido entre dos es nueve.', explanationHy: 'Ճիշտ է։ 18-ը բաժանած 2-ի հավասար է 9։', hintEs: 'Termina en ocho.', hintHy: 'Վերջանում է ութով։' },
  { id: 'tf10', statementEs: 'Madrid está en Italia.', statementHy: 'Մադրիդը գտնվում է Իտալիայում։', isTrue: false, explanationEs: 'Es falso. Madrid es la capital de España.', explanationHy: 'Սուտ է։ Մադրիդը Իսպանիայի մայրաքաղաքն է։', hintEs: '¿Dónde juega el Real Madrid?', hintHy: 'Որտե՞ղ է խաղում «Ռեալ Մադրիդը»։' },
  { id: 'tf11', statementEs: 'Un partido de fútbol dura normalmente noventa minutos.', statementHy: 'Ֆուտբոլի խաղը սովորաբար տևում է իննսուն րոպե։', isTrue: true, explanationEs: 'Es verdadero: dos partes de cuarenta y cinco minutos.', explanationHy: 'Ճիշտ է՝ երկու խաղակես՝ ամեն մեկը 45 րոպե։', hintEs: '45 + 45.', hintHy: '45 + 45։' },
  { id: 'tf12', statementEs: 'Un año tiene diez meses.', statementHy: 'Տարին ունի տասը ամիս։', isTrue: false, explanationEs: 'Es falso. Un año tiene doce meses.', explanationHy: 'Սուտ է։ Տարին ունի տասներկու ամիս։', hintEs: 'De enero a diciembre.', hintHy: 'Հունվարից դեկտեմբեր։' },
  { id: 'tf13', statementEs: 'El número siete es un número impar.', statementHy: 'Յոթը կենտ թիվ է։', isTrue: true, explanationEs: 'Es verdadero. Siete no se divide exactamente entre dos.', explanationHy: 'Ճիշտ է։ Յոթը հավասար չի բաժանվում երկուսի։', hintEs: '1, 3, 5, 7...', hintHy: '1, 3, 5, 7...' },
  { id: 'tf14', statementEs: 'La pizza es una fruta.', statementHy: 'Պիցցան միրգ է։', isTrue: false, explanationEs: 'Es falso. La pizza es comida, no es una fruta.', explanationHy: 'Սուտ է։ Պիցցան ուտելիք է, միրգ չէ։', hintEs: '¿Crece la pizza en un árbol?', hintHy: 'Պիցցան ծառի վրա՞ է աճում։' },
  { id: 'tf15', statementEs: 'Una hora tiene sesenta minutos.', statementHy: 'Մեկ ժամն ունի վաթսուն րոպե։', isTrue: true, explanationEs: 'Es verdadero. Sesenta minutos forman una hora.', explanationHy: 'Ճիշտ է։ Վաթսուն րոպեն կազմում է մեկ ժամ։', hintEs: 'Mira el reloj.', hintHy: 'Հիշիր ժամացույցը։' },
  { id: 'tf16', statementEs: 'Los peces viven en el cielo.', statementHy: 'Ձկները ապրում են երկնքում։', isTrue: false, explanationEs: 'Es falso. Los peces viven en el agua.', explanationHy: 'Սուտ է։ Ձկները ապրում են ջրում։', hintEs: '¿Dónde nadan los peces?', hintHy: 'Որտե՞ղ են լողում ձկները։' },
  { id: 'tf17', statementEs: 'Cinco por seis es igual a treinta.', statementHy: 'Հինգ անգամ վեց հավասար է երեսունի։', isTrue: true, explanationEs: 'Es verdadero: 5 × 6 = 30.', explanationHy: 'Ճիշտ է՝ 5 × 6 = 30։', hintEs: 'Cuenta de cinco en cinco seis veces.', hintHy: 'Վեց անգամ հաշվիր հինգ։' },
  { id: 'tf18', statementEs: 'El sol sale por la noche.', statementHy: 'Արևը դուրս է գալիս գիշերը։', isTrue: false, explanationEs: 'Es falso. El sol sale por la mañana.', explanationHy: 'Սուտ է։ Արևը դուրս է գալիս առավոտյան։', hintEs: 'Por la noche vemos la luna.', hintHy: 'Գիշերը տեսնում ենք լուսինը։' },
  { id: 'tf19', statementEs: 'Ferrari y Lamborghini son marcas de coches italianos.', statementHy: 'Ֆերարին և Լամբորգինին իտալական մեքենաների մակնիշներ են։', isTrue: true, explanationEs: 'Es verdadero. Las dos marcas son de Italia.', explanationHy: 'Ճիշտ է։ Երկու մակնիշներն էլ Իտալիայից են։', hintEs: 'Piensa en Italia.', hintHy: 'Մտածիր Իտալիայի մասին։' },
  { id: 'tf20', statementEs: 'Treinta es menor que trece.', statementHy: 'Երեսունը փոքր է տասներեքից։', isTrue: false, explanationEs: 'Es falso. Treinta (30) es mayor que trece (13).', explanationHy: 'Սուտ է։ Երեսունը (30) մեծ է տասներեքից (13)։', hintEs: '30 vs 13.', hintHy: '30 և 13։' },
  { id: 'tf21', statementEs: 'El portero puede usar las manos dentro de su área.', statementHy: 'Դարպասապահը կարող է ձեռքերով խաղալ իր տուգանայինում։', isTrue: true, explanationEs: 'Es verdadero. Es el único jugador que puede hacerlo.', explanationHy: 'Ճիշտ է։ Նա միակ խաղացողն է, որ կարող է դա անել։', hintEs: 'Por eso lleva guantes.', hintHy: 'Դրա համար էլ ձեռնոցներ է կրում։' },
  { id: 'tf22', statementEs: 'Una bicicleta tiene motor y cuatro puertas.', statementHy: 'Հեծանիվն ունի շարժիչ և չորս դուռ։', isTrue: false, explanationEs: 'Es falso. Una bicicleta tiene pedales y dos ruedas.', explanationHy: 'Սուտ է։ Հեծանիվն ունի ոտնակներ և երկու անիվ։', hintEs: 'Eso describe un coche.', hintHy: 'Դա ավտոմեքենայի նկարագրությունն է։' },
  { id: 'tf23', statementEs: 'El lunes es el primer día de la semana en España y Armenia.', statementHy: 'Երկուշաբթին շաբաթվա առաջին օրն է Իսպանիայում և Հայաստանում։', isTrue: true, explanationEs: 'Es verdadero. La semana empieza el lunes.', explanationHy: 'Ճիշտ է։ Շաբաթը սկսվում է երկուշաբթիով։', hintEs: 'Lunes, martes, miércoles...', hintHy: 'Երկուշաբթի, երեքշաբթի, չորեքշաբթի...' },
  { id: 'tf24', statementEs: 'Cien dividido entre dos es cuarenta.', statementHy: 'Հարյուրը բաժանած երկուսի քառասուն է։', isTrue: false, explanationEs: 'Es falso. Cien dividido entre dos es cincuenta.', explanationHy: 'Սուտ է։ Հարյուրը բաժանած երկուսի հիսուն է։', hintEs: '¿Cuál es la mitad de 100?', hintHy: 'Ո՞րն է 100-ի կեսը։' },
  { id: 'tf25', statementEs: 'Ereván es la capital de Armenia.', statementHy: 'Երևանը Հայաստանի մայրաքաղաքն է։', isTrue: true, explanationEs: 'Es verdadero. Ereván es una ciudad muy antigua y bonita.', explanationHy: 'Ճիշտ է։ Երևանը շատ հին և գեղեցիկ քաղաք է։', hintEs: 'Una pregunta muy fácil para Raz.', hintHy: 'Շատ հեշտ հարց Ռազի համար։' },
  { id: 'tf26', statementEs: 'El chocolate es salado como el mar.', statementHy: 'Շոկոլադը աղի է՝ ինչպես ծովը։', isTrue: false, explanationEs: 'Es falso. El chocolate es dulce.', explanationHy: 'Սուտ է։ Շոկոլադը քաղցր է։', hintEs: '¿Es dulce o salado?', hintHy: 'Քա՞ղցր է, թե՞ աղի։' },
  { id: 'tf27', statementEs: 'Un triángulo tiene tres lados.', statementHy: 'Եռանկյունն ունի երեք կողմ։', isTrue: true, explanationEs: 'Es verdadero. Tri- significa tres.', explanationHy: 'Ճիշտ է։ Tri- նշանակում է երեք։', hintEs: 'Escucha el inicio: tri-ángulo.', hintHy: 'Լսիր բառի սկիզբը՝ tri-։' },
  { id: 'tf28', statementEs: 'En agosto siempre nieva en la playa de España.', statementHy: 'Օգոստոսին Իսպանիայի լողափերում միշտ ձյուն է գալիս։', isTrue: false, explanationEs: 'Es falso. Agosto es verano y hace mucho calor.', explanationHy: 'Սուտ է։ Օգոստոսն ամառ է և շատ շոգ է։', hintEs: '¿Qué estación es agosto?', hintHy: 'Ո՞ր եղանակն է օգոստոսը։' },
  { id: 'tf29', statementEs: 'El rojo y el amarillo mezclados hacen naranja.', statementHy: 'Կարմիրն ու դեղինը խառնելիս ստացվում է նարնջագույն։', isTrue: true, explanationEs: 'Es verdadero. Rojo más amarillo es naranja.', explanationHy: 'Ճիշտ է։ Կարմիր + դեղին = նարնջագույն։', hintEs: 'Piensa en los colores del fuego.', hintHy: 'Մտածիր կրակի գույների մասին։' },
  { id: 'tf30', statementEs: 'Un día tiene treinta horas.', statementHy: 'Մեկ օրն ունի երեսուն ժամ։', isTrue: false, explanationEs: 'Es falso. Un día tiene veinticuatro horas.', explanationHy: 'Սուտ է։ Մեկ օրն ունի քսանչորս ժամ։', hintEs: '¿Cuántas horas tiene un día?', hintHy: 'Քանի՞ ժամ ունի մեկ օրը։' },
  { id: 'tf31', statementEs: 'Los gatos pueden ladrar como los perros.', statementHy: 'Կատուները կարող են հաչել՝ ինչպես շները։', isTrue: false, explanationEs: 'Es falso. Los gatos dicen «miau».', explanationHy: 'Սուտ է։ Կատուներն ասում են «մյաու»։', hintEs: '¿Qué sonido hace un gato?', hintHy: 'Ի՞նչ ձայն է հանում կատուն։' },
  { id: 'tf32', statementEs: 'Cuarenta menos quince es veinticinco.', statementHy: 'Քառասունից հանած տասնհինգ՝ քսանհինգ է։', isTrue: true, explanationEs: 'Es verdadero: 40 − 15 = 25.', explanationHy: 'Ճիշտ է՝ 40 − 15 = 25։', hintEs: 'Suma 25 + 15 para comprobar.', hintHy: 'Ստուգիր՝ գումարելով 25 + 15։' },
];
