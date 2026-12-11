// =========================================================================
// STORIE INTERATTIVE CON LETTURA VOCALE (IT / PL / EN)
// =========================================================================
window.STORIES = [
  {
    id: 'st_it_1',
    lang: 'it',
    badge: '🇮🇹 Italiano · Livello 1',
    title: 'La civetta Olivia e la biblioteca segreta',
    icon: '🦉',
    paragraphs: [
      'In cima a una grande quercia nel bosco viveva una piccola civetta di nome Olivia. Olivia amava collezionare parole nuove dentro un taccuino verde.',
      'Ogni mattina volava fino alla finestra della scuola per ascoltare i bambini leggere. Quando sentiva una parola difficile, come «arcobaleno» o «tartaruga», la scriveva subito con la sua piuma dorata.',
      'Un giorno trovò un libro misterioso sotto le radici dell’albero. Le pagine erano vuote, ma appena Olivia sussurrava una storia gentile, le parole apparivano luminose come lucciole nella notte.'
    ],
    quiz: [
      { q: 'Dove viveva la civetta Olivia?', a: 'In cima a una grande quercia', o: ['In cima a una grande quercia', 'Dentro una grotta al mare', 'Sopra il tetto di un castello'], ex: 'Il primo paragrafo racconta che Olivia viveva in cima a una grande quercia.' },
      { q: 'Cosa scriveva Olivia nel suo taccuino?', a: 'Le parole nuove', o: ['Le parole nuove', 'I numeri delle case', 'I nomi dei fiori'], ex: 'Olivia scriveva nel taccuino le parole nuove che ascoltava a scuola.' },
      { q: 'Quale parola difficile viene citata nel racconto?', a: 'Tartaruga', o: ['Tartaruga', 'Bicicletta', 'Ombrello'], ex: 'Olivia annotava parole difficili come «arcobaleno» e «tartaruga».' }
    ]
  },
  {
    id: 'st_it_2',
    lang: 'it',
    badge: '🇮🇹 Italiano · Livello 2',
    title: 'Il mistero delle acca scomparse',
    icon: '🔍',
    paragraphs: [
      'Nel paese di Grammatica successe una cosa buffa: tutte le lettere H erano scappate a fare una passeggiata nel prato!',
      'Senza la H, il povero cane non «aveva» più fame, ma «ava» fame, e le formiche diventavano «formice»! Anche la parola «ghiaccio» sembrava tutta storta.',
      'Verde prese il suo retino magico e riportò ogni H al suo posto: davanti a «ho, hai, ha, hanno» e dentro «chi, che, ghi, ghe». Tutto tornò finalmente chiaro!'
    ],
    quiz: [
      { q: 'Quale lettera era scappata nel prato?', a: 'La lettera H', o: ['La lettera H', 'La lettera Z', 'La lettera Q'], ex: 'Tutte le lettere H erano scappate a fare una passeggiata!' },
      { q: 'Dove rimise Verde le lettere H?', a: 'In ho, hai, ha, hanno e in chi, che, ghi, ghe', o: ['In ho, hai, ha, hanno e in chi, che, ghi, ghe', 'Alla fine di tutte le parole', 'Solo all’inizio dei nomi'], ex: 'Verde rimise la H nelle forme del verbo avere e nei gruppi chi, che, ghi e ghe.' },
      { q: 'Che cosa successe quando la H tornò al suo posto?', a: 'Tutto tornò finalmente chiaro', o: ['Tutto tornò finalmente chiaro', 'Le parole scomparvero', 'Il retino diventò invisibile'], ex: 'Il racconto dice che, dopo aver rimesso a posto le H, tutto tornò finalmente chiaro.' }
    ]
  },
  {
    id: 'st_pl_1',
    lang: 'pl',
    badge: '🇵🇱 Polski · Poziom 1',
    title: 'Mały smok i złota róża',
    icon: '🐉',
    paragraphs: [
      'W starym zamku na wysokiej górze mieszkał mały zielony smok. Smok nie lubił ognia, ale bardzo lubił czytać książki i pić ciepłą herbatę.',
      'W ogrodzie za zamkiem rosła piękna złota róża. Każdego ranka przylatywał do niej mały wróbel i śpiewał wesołą piosenkę.',
      'Kiedy padał deszcz, smok otwierał duży parasol, żeby chronić różę i swojego przyjaciela wróbla.'
    ],
    quiz: [
      { q: 'Gdzie mieszkał mały smok?', a: 'W starym zamku na górze', o: ['W starym zamku na górze', 'Nad wielkim morzem', 'W małym lesie'], ex: 'Mały smok mieszkał w starym zamku na wysokiej górze.' },
      { q: 'Co robił wróbel każdego ranka?', a: 'Śpiewał wesołą piosenkę', o: ['Śpiewał wesołą piosenkę', 'Budował zamek', 'Pływał w rzece'], ex: 'Każdego ranka wróbel przylatywał do róży i śpiewał wesołą piosenkę.' },
      { q: 'Czym smok chronił różę i wróbla przed deszczem?', a: 'Dużym parasolem', o: ['Dużym parasolem', 'Czerwonym kocem', 'Liśćmi dębu'], ex: 'Kiedy padał deszcz, smok otwierał duży parasol, aby chronić różę i wróbla.' }
    ]
  },
  {
    id: 'st_pl_2',
    lang: 'pl',
    badge: '🇵🇱 Polski · Poziom 2',
    title: 'Przygoda nad rzeką',
    icon: '🐸',
    paragraphs: [
      'W słoneczną sobotę Kasia wybrała się ze swoim psem Burkiem na spacer nad rzekę. Woda była czysta i błyszczała w słońcu.',
      'Na dużym kamieniu siedziała zielona żaba, a obok niej powoli wędrował mały jeż. Burek zaszczekał radośnie, ale nie chciał ich wystraszyć.',
      'Po spacerze Kasia usiadła na trawie i zjadła pyszną kanapkę z serem oraz czerwone jabłko. Burek położył się obok niej.'
    ],
    quiz: [
      { q: 'Kto siedział na dużym kamieniu?', a: 'Zielona żaba', o: ['Zielona żaba', 'Biały królik', 'Czarny kot'], ex: 'Na dużym kamieniu siedziała zielona żaba.' },
      { q: 'Jak zachował się Burek, gdy zobaczył żabę i jeża?', a: 'Zaszczekał radośnie, ale nie chciał ich wystraszyć', o: ['Zaszczekał radośnie, ale nie chciał ich wystraszyć', 'Zobaczył wielki statek', 'Szukał swojej miski'], ex: 'Burek zaszczekał wesoło, ale nie chciał wystraszyć żaby ani jeża.' },
      { q: 'Gdzie Kasia odpoczęła po spacerze?', a: 'Na trawie', o: ['Na trawie', 'W starej stodole', 'Na łodzi'], ex: 'Po spacerze Kasia usiadła na trawie.' }
    ]
  },
  {
    id: 'st_en_1',
    lang: 'en',
    badge: '🇬🇧 English · Level 1',
    title: 'The Little Fox on Star Island',
    icon: '🦊',
    paragraphs: [
      'On a sunny island in the blue sea lives a clever little fox named Pip. Pip has a red tail and bright green eyes.',
      'Every morning Pip walks along the yellow beach to look for seashells. Sometimes he meets a friendly blue dolphin who jumps out of the water.',
      'In the afternoon Pip sits under a big palm tree, eats a sweet banana, and reads his favourite English book.'
    ],
    quiz: [
      { q: 'What colour are Pip’s eyes?', a: 'Green', o: ['Green', 'Blue', 'Brown'], ex: 'Pip has a red tail and bright green eyes.' },
      { q: 'Where does Pip sit in the afternoon?', a: 'Under a big palm tree', o: ['Under a big palm tree', 'Inside a blue boat', 'On top of a mountain'], ex: 'In the afternoon Pip sits under a big palm tree.' },
      { q: 'Who sometimes jumps out of the water?', a: 'A friendly blue dolphin', o: ['A friendly blue dolphin', 'A little green turtle', 'A yellow fish'], ex: 'Pip sometimes meets a friendly blue dolphin that jumps out of the water.' }
    ]
  },
  {
    id: 'st_en_2',
    lang: 'en',
    badge: '🇬🇧 English · Level 2',
    title: 'A Rainy Day in the Treehouse',
    icon: '🏡',
    paragraphs: [
      'It is raining outside today, so Maya and her brother Leo are in their wooden treehouse. They have warm blankets, crayons, and a plate of cookies.',
      'Maya draws a purple elephant with big ears, while Leo builds a tall castle with wooden blocks.',
      'Suddenly the rain stops and a huge rainbow appears in the sky. They count seven colours together!'
    ],
    quiz: [
      { q: 'Where are Maya and Leo?', a: 'In their treehouse', o: ['In their treehouse', 'At the beach', 'In the kitchen'], ex: 'Maya and her brother Leo are in their wooden treehouse.' },
      { q: 'What does Maya draw?', a: 'A purple elephant', o: ['A purple elephant', 'A yellow train', 'A green robot'], ex: 'Maya draws a purple elephant with big ears.' },
      { q: 'What happens after the rain stops?', a: 'A huge rainbow appears', o: ['A huge rainbow appears', 'The sun disappears', 'It starts snowing'], ex: 'When the rain stops, a huge rainbow appears in the sky.' }
    ]
  }
  ,
  {
    id: 'st_it_3',
    lang: 'it',
    badge: '🇮🇹 Italiano · Livello 3',
    title: 'Il sentiero delle lucciole',
    icon: '✨',
    paragraphs: [
      'Una sera d’estate, Nora vide una piccola luce tremare tra i cespugli. Era una lucciola che aveva perso il gruppo e non riusciva a ritrovare il prato.',
      'Nora spense la torcia e rimase in silenzio. Dopo qualche istante, altre lucine si accesero vicino al vecchio salice: le lucciole stavano cercando la loro amica.',
      'La piccola lucciola volò verso di loro. Nora sorrise e tornò a casa piano piano, facendo attenzione a non disturbare gli animali della notte.'
    ],
    quiz: [
      { q: 'Perché la lucciola era sola?', a: 'Aveva perso il gruppo', o: ['Aveva perso il gruppo', 'Non voleva volare', 'Cercava una torcia'], ex: 'La prima parte racconta che la lucciola aveva perso il gruppo e non trovava il prato.' },
      { q: 'Che cosa fece Nora per aiutare?', a: 'Spense la torcia e rimase in silenzio', o: ['Accese tutte le luci', 'Spense la torcia e rimase in silenzio', 'Chiamò forte gli animali'], ex: 'Nora spense la torcia e aspettò in silenzio: così vide le altre lucciole.' },
      { q: 'Dove si accesero le altre lucine?', a: 'Vicino al vecchio salice', o: ['Vicino al vecchio salice', 'Sopra il tetto', 'Dentro la casa'], ex: 'Dopo qualche istante, altre lucciole si accesero vicino al vecchio salice.' }
    ]
  },
  {
    id: 'st_pl_3',
    lang: 'pl',
    badge: '🇵🇱 Polski · Poziom 3',
    title: 'Trzy skarby leśnej polany',
    icon: '🍃',
    paragraphs: [
      'W sobotni poranek Lena i Kuba wybrali się z dziadkiem na spacer do lasu. Dziadek poprosił ich, aby znaleźli trzy skarby natury: coś miękkiego, coś pachnącego i coś, co ma ciekawy kształt.',
      'Lena znalazła miękki mech, a Kuba zauważył pachnącą sosnową szyszkę. Oboje długo szukali trzeciego skarbu, aż pod starym dębem zobaczyli liść przypominający małą gwiazdę.',
      'Dziadek pochwalił dzieci. Wyjaśnił, że skarby natury najlepiej podziwiać i zostawiać na swoim miejscu, aby mogły cieszyć także innych.'
    ],
    quiz: [
      { q: 'Jakich skarbów szukały dzieci?', a: 'Czegoś miękkiego, czegoś pachnącego i czegoś o ciekawym kształcie', o: ['Złota, srebra i diamentów', 'Czegoś miękkiego, czegoś pachnącego i czegoś o ciekawym kształcie', 'Trzech kolorowych kamieni'], ex: 'Dziadek poprosił o coś miękkiego, coś pachnącego i coś o ciekawym kształcie.' },
      { q: 'Co przypominał trzeci skarb?', a: 'Małą gwiazdę', o: ['Małą gwiazdę', 'Duże serce', 'Okrągłe słońce'], ex: 'Liść pod starym dębem przypominał małą gwiazdę.' },
      { q: 'Dlaczego dzieci zostawiły skarby w lesie?', a: 'Aby inni też mogli je podziwiać', o: ['Aby inni też mogli je podziwiać', 'Bo nie miały plecaków', 'Bo zaczął padać śnieg'], ex: 'Dziadek wyjaśnił, że skarby natury należy zostawiać na miejscu, aby cieszyły także innych.' }
    ]
  },
  {
    id: 'st_en_3',
    lang: 'en',
    badge: '🇬🇧 English · Level 3',
    title: 'The Little Robot’s Big Garden',
    icon: '🤖',
    paragraphs: [
      'Ben found a small robot in his grandad’s shed. Its name was Dot, and it could help in the garden. Dot had one important rule: plants need time, water, and sunlight to grow.',
      'Together, Ben and Dot planted three rows of seeds. Ben watered the soil gently, while Dot made little labels so they would remember what they had planted.',
      'Every day they checked the garden, but they did not pull up the seeds to see if they were growing. After many sunny days, green shoots appeared. Ben learned that good things often need patience.'
    ],
    quiz: [
      { q: 'What was Dot’s important rule?', a: 'Plants need time, water, and sunlight', o: ['Plants need sweets and music', 'Plants need time, water, and sunlight', 'Plants grow best in the dark'], ex: 'Dot explained that plants need time, water, and sunlight to grow.' },
      { q: 'Why did Ben and Dot leave the seeds in the soil?', a: 'Because plants need time to grow', o: ['Because they forgot the seeds', 'Because plants need time to grow', 'Because the garden was closed'], ex: 'They did not pull up the seeds; they waited patiently for the green shoots.' },
      { q: 'What appeared after many sunny days?', a: 'Green shoots', o: ['Green shoots', 'Blue flowers', 'Red apples'], ex: 'After many sunny days, green shoots appeared in the garden.' }
    ]
  }

  ,
  {
    id: 'st_it_4',
    lang: 'it',
    badge: '🇮🇹 Italiano · Livello 4',
    title: 'La mappa del vento',
    icon: '🧭',
    paragraphs: [
      'Nel villaggio sul lago, Mia trovò una piccola mappa infilata in una bottiglia vuota. Non mostrava strade o case: aveva disegnati tre alberi, una collina e una grande freccia.',
      'Mia seguì la mappa con il nonno. Sotto il primo albero sentirono il vento fischiare tra i rami. Sulla collina videro girare una girandola rossa. Vicino al lago trovarono un aquilone impigliato in un cespuglio.',
      'Il nonno aiutò Mia a liberare l’aquilone senza spezzare i rami. Quando il vento lo sollevò di nuovo, Mia capì il segreto della mappa: indicava i luoghi in cui il vento si faceva sentire meglio.'
    ],
    quiz: [
      { q: 'Che cosa trovò Mia nella bottiglia?', a: 'Una piccola mappa', o: ['Una piccola mappa', 'Una fotografia', 'Una lettera lunga'], ex: 'Mia trovò una mappa con tre alberi, una collina e una freccia.' },
      { q: 'Che cosa girava sulla collina?', a: 'Una girandola rossa', o: ['Una girandola rossa', 'Una ruota blu', 'Un ombrello giallo'], ex: 'Sulla collina Mia vide girare una girandola rossa.' },
      { q: 'Che cosa indicava davvero la mappa?', a: 'I luoghi dove il vento si sentiva meglio', o: ['Il posto di un tesoro d’oro', 'I luoghi dove il vento si sentiva meglio', 'La strada per la scuola'], ex: 'La mappa indicava i luoghi in cui il vento si faceva sentire meglio.' }
    ]
  },
  {
    id: 'st_pl_4',
    lang: 'pl',
    badge: '🇵🇱 Polski · Poziom 4',
    title: 'Tajemnica małego dzwonka',
    icon: '🔔',
    paragraphs: [
      'W poniedziałek rano Zosia zauważyła, że przy furtce nie ma małego mosiężnego dzwonka. Zwykle dzwonił cicho, kiedy ktoś wchodził do ogrodu.',
      'Dziewczynka poszła za śladami na miękkiej ziemi. Najpierw zobaczyła kilka piórek pod ławką, potem małe wgłębienia obok doniczki. Na końcu usłyszała delikatne brzęczenie wśród liści porzeczki.',
      'Pod krzewem siedział kos. Wstążka od dzwonka zaplątała się w gałązki, które kos zbierał do gniazda. Zosia ostrożnie uwolniła wstążkę i zawiesiła dzwonek z powrotem. Kos odleciał, a ogród znów cicho zadźwięczał.'
    ],
    quiz: [
      { q: 'Czego brakowało przy furtce?', a: 'Małego mosiężnego dzwonka', o: ['Małego mosiężnego dzwonka', 'Czerwonej doniczki', 'Drewnianej ławki'], ex: 'Zosia zauważyła, że przy furtce nie ma małego mosiężnego dzwonka.' },
      { q: 'Gdzie Zosia usłyszała brzęczenie?', a: 'Wśród liści porzeczki', o: ['Wśród liści porzeczki', 'Pod ławką', 'Na dachu domu'], ex: 'Na końcu usłyszała delikatne brzęczenie wśród liści porzeczki.' },
      { q: 'Dlaczego dzwonek znalazł się przy kosie?', a: 'Wstążka od dzwonka zaplątała się w gałązki', o: ['Kos schował go w gnieździe', 'Wstążka od dzwonka zaplątała się w gałązki', 'Wiatr strącił go z furtki'], ex: 'Wstążka od dzwonka zaplątała się w gałązki, które kos zbierał do gniazda.' }
    ]
  },
  {
    id: 'st_en_4',
    lang: 'en',
    badge: '🇬🇧 English · Level 4',
    title: 'The Clockwork Kite',
    icon: '🪁',
    paragraphs: [
      'Ella found a curious kite in her aunt’s workshop. It had tiny wooden gears on its tail and a small paper note that said, “A kite needs a steady breeze, not a storm.”',
      'Ella took it to the hill with her cousin Sam. They watched the trees first. The leaves moved gently, so Ella held the string while Sam ran a few steps. The kite rose, dipped once, and then floated above the meadow.',
      'A gust pulled the kite towards an old fence. Ella did not yank the string. She stepped to one side, waited for the breeze to change, and guided the kite back into the open sky. Sam smiled: patience had worked better than pulling hard.'
    ],
    quiz: [
      { q: 'What was special about the kite’s tail?', a: 'It had tiny wooden gears', o: ['It had tiny wooden gears', 'It had silver bells', 'It was made of feathers'], ex: 'Ella found tiny wooden gears on the kite’s tail.' },
      { q: 'How did Ella know the breeze was gentle?', a: 'She watched the leaves move', o: ['She watched the leaves move', 'She heard thunder', 'She saw the rain fall'], ex: 'They watched the trees, and the leaves moved gently.' },
      { q: 'What helped Ella bring the kite back?', a: 'Waiting and guiding it gently', o: ['Pulling the string as hard as she could', 'Waiting and guiding it gently', 'Climbing over the fence'], ex: 'Ella waited for the breeze to change and guided the kite gently.' }
    ]
  },
  {
    id: 'st_it_5',
    lang: 'it',
    badge: '🇮🇹 Italiano · Livello 5',
    title: 'Il seme che aveva fretta',
    icon: '🌱',
    paragraphs: [
      'Nel cortile della scuola, Verde trovò un piccolo seme vicino a un vaso vuoto. Lo mise nella terra morbida e gli diede un po’ d’acqua. «Quando diventerai una pianta?» gli chiese con curiosità.',
      'Ogni mattina Verde controllava il vaso. Per alcuni giorni non vide nulla e pensò che il seme si fosse addormentato. La maestra le spiegò che sotto la terra le radici stavano crescendo piano piano.',
      'Una settimana dopo spuntò un piccolo germoglio verde. Verde sorrise: aveva capito che le piante hanno bisogno di tempo, acqua, luce e pazienza.'
    ],
    quiz: [
      { q: 'Dove trovò Verde il seme?', a: 'Nel cortile della scuola', o: ['Nel cortile della scuola', 'Sulla spiaggia', 'Dentro una scatola'], ex: 'Verde trovò il piccolo seme nel cortile della scuola.' },
      { q: 'Che cosa cresceva sotto la terra?', a: 'Le radici', o: ['Le foglie rosse', 'Le radici', 'I fiori gialli'], ex: 'La maestra spiegò che sotto la terra stavano crescendo le radici.' },
      { q: 'Di che cosa hanno bisogno le piante?', a: 'Tempo, acqua, luce e pazienza', o: ['Solo vento forte', 'Tempo, acqua, luce e pazienza', 'Dolci e musica'], ex: 'Alla fine Verde capì che le piante hanno bisogno di tempo, acqua, luce e pazienza.' }
    ]
  },
  {
    id: 'st_pl_5',
    lang: 'pl',
    badge: '🇵🇱 Polski · Poziom 5',
    title: 'Jeżyk i jesienny ogród',
    icon: '🦔',
    paragraphs: [
      'Na skraju parku mieszkał mały jeż o imieniu Ignaś. Pewnego jesiennego poranka znalazł pod krzakiem błyszczący kasztan. Chciał zabrać go do swojej kryjówki, ale zauważył obok małego ślimaka.',
      'Ślimak szukał suchego miejsca, ponieważ po nocnym deszczu ścieżka była mokra. Ignaś zaprowadził go pod szeroki liść łopianu, gdzie było spokojnie i sucho.',
      'Potem jeż zaniósł kasztan do swojej kryjówki. Ucieszył się, że pomógł ślimakowi, zanim zajął się własnym skarbem. Zrozumiał, że życzliwość potrafi rozgrzać nawet chłodny jesienny dzień.'
    ],
    quiz: [
      { q: 'Jak miał na imię mały jeż?', a: 'Ignaś', o: ['Ignaś', 'Kuba', 'Marek'], ex: 'Mały jeż miał na imię Ignaś.' },
      { q: 'Czego szukał ślimak?', a: 'Suchego miejsca', o: ['Kolorowego kamienia', 'Suchego miejsca', 'Dużej kałuży'], ex: 'Ślimak szukał suchego miejsca po nocnym deszczu.' },
      { q: 'Gdzie Ignaś zaprowadził ślimaka?', a: 'Pod szeroki liść łopianu', o: ['Pod szeroki liść łopianu', 'Na wysokie drzewo', 'Do głębokiej rzeki'], ex: 'Ignaś zaprowadził ślimaka pod szeroki liść łopianu, gdzie było sucho.' }
    ]
  },
  {
    id: 'st_en_5',
    lang: 'en',
    badge: '🇬🇧 English · Level 5',
    title: 'The Bird Feeder Surprise',
    icon: '🐦',
    paragraphs: [
      'On Saturday morning, Ava and her grandad made a bird feeder from an empty milk carton. They washed it, cut a small window, and tied a strong string to the top.',
      'They filled the feeder with seeds and hung it on a branch near the kitchen window. At first, no birds came. Ava waited quietly and watched from inside the house.',
      'Soon a little robin landed on the branch. Then two sparrows came to share the seeds. Ava smiled because she had made a safe place where birds could find food.'
    ],
    quiz: [
      { q: 'What did Ava and her grandad make?', a: 'A bird feeder', o: ['A paper boat', 'A bird feeder', 'A toy train'], ex: 'Ava and her grandad made a bird feeder from an empty milk carton.' },
      { q: 'Where did they hang the feeder?', a: 'On a branch near the kitchen window', o: ['On a branch near the kitchen window', 'Inside a cupboard', 'Beside the front door'], ex: 'They hung the feeder on a branch near the kitchen window.' },
      { q: 'Which bird landed first?', a: 'A little robin', o: ['A little robin', 'A large owl', 'A blue parrot'], ex: 'The story says that a little robin landed on the branch first.' }
    ]
  }

];