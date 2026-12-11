
## Snapshot consolidato del controllo banca — 11 dicembre 2026

| Area | Record | ID univoci | Domande duplicate | Spiegazioni identiche | L1/L2/L3 |
|---|---:|---:|---:|---:|---:|
| Italiano | 400 | 400 | 0 | 0 | 173/199/28 |
| Polacco | 400 | 400 | 0 | 0 | 226/154/20 |
| Inglese | 400 | 400 | 0 | 0 | 227/153/20 |
| Logica | 400 | 400 | 0 | 0 | 149/218/33 |

- Totale: 1.600 record; tutti gli esercizi hanno quattro opzioni e risposta presente.
- Marcatori di spiegazioni italiane/polacche nell'area logica inglese: zero.
- La scansione template/risposta individua 42 gruppi candidati su 109 record logici; sono segnalazioni per revisione, non duplicati confermati.
- GitHub Actions run `48735717508` sul commit `9eadb3ad9ebf6cc73725a0f96dbd92ba7ab17435`: 2/2 job superati.


## Verifica finale categorie logica — nessuna frammentazione residua

| Categoria visibile | Esercizi |
|---|---:|
| Sequences and patterns | 80 |
| Word problems | 77 |
| Geometry and shapes | 12 |
| Classification and grouping | 24 |
| Logic and deduction | 67 |
| Mental maths | 91 |
| Spatial reasoning | 21 |
| Measurement and money | 8 |
| Time and calendars | 17 |
| Science and observation | 3 |

- Tutti i 400 esercizi sono assegnati a una categoria; nessuno degli 83 tag storici si divide tra categorie diverse, quindi i progressi legacy non vengono duplicati.
- Lo smoke test verifica tutte le missioni, il recupero degli errori precedenti e l'aggregazione del progresso.
- GitHub Actions run `48735602138` sul commit `b650bd74862cb55db67fb275b443c958bf995b4e`: 2/2 job superati.


## Organizzazione missioni di logica

- Gli 83 tag editoriali storici dell'area logica sono ora presentati in **10 categorie didattiche**: sequenze, calcolo mentale, problemi, geometria, classificazione, deduzione, spazio, tempo, misure/denaro e scienze.
- Gli esercizi non sono stati eliminati: restano 400. La categoria visibile raccoglie più tag storici.
- I progressi e gli errori precedenti restano associati ai tag originari e vengono aggregati/recuperati nella nuova categoria; lo smoke test verifica esplicitamente un vecchio progresso e un errore da ripetere.
- GitHub Actions run `48735345672` sul commit `d40440be86f72d6880b0e68e40202e9e6f49f940`: 2/2 job superati.


## Ultima correzione di coerenza — italiano

- Corretto `it-0305`: la spiegazione ora chiarisce l'accordo tra il soggetto plurale «le bambine» e il verbo «giocano».
- Aggiunta una regressione automatica che controlla i termini chiave della spiegazione.
- GitHub Actions run `48734429017` sul commit `cc1f5e95ee71220f7966dc3486111e8ed4508d52`: 2/2 job superati.


## Progressione a tre livelli — 11 dicembre 2026

| Area | Livello 1 | Livello 2 | Livello 3 |
|---|---:|---:|---:|
| Italiano | 173 | 199 | 28 |
| Polacco | 226 | 154 | 20 |
| Inglese | 227 | 153 | 20 |
| Logica | 149 | 218 | 33 |

- Promossi 20 esercizi di livello avanzato in italiano, polacco e inglese.
- Il gate richiede almeno 10 esercizi di livello 3 per ciascuna area, per evitare regressioni della progressione.
- GitHub Actions run `48734159782` sul commit `8f2cb621d3295f835957eb5e62e2f9352d77e36e`: 2/2 job superati.


## Revisione linguistica mirata — polacco e inglese

- `pl-0001`: chiarita la consegna sull'ortografia di «góra».
- `pl-0240`: resa più diretta la domanda sulle tre sillabe di «latawiec».
- `en-0280`: sostituita la risposta meno precisa `silent` con il sinonimo più naturale `quiet`.
- CI run `48733846211` sul commit `a675cbff55823723796fa7e9a447e32f8c87c775`: 2/2 job superati.


## Spiegazioni logiche — controllo di coerenza

- Individuati e corretti 15 casi di spiegazioni incrociate o nella lingua sbagliata nell'area logica.
- Aggiunte 15 regressioni puntuali e un controllo per marcatori italiani/polacchi nel testo esplicativo inglese di `brain`.
- GitHub Actions run `48733485189` sul commit `a6db8f0a9c501a3f96e5fc9bf5396729cfe32689`: 2/2 job superati.
- Non è ancora una certificazione didattica o madrelingua dell'intero archivio.


## Accesso Area genitore — test esteso

- Il test browser-free ora verifica esplicitamente che il PIN noto `1234` non rimuova lo stato bloccato dell'area genitore e che il PIN personale corretto consenta l'accesso.
- GitHub Actions run `48733056561` sul commit `d06d2eaf3fa5620effdfb1a5586203a547c26e12`: 2/2 job superati.
- La prova è simulata; non certifica la sicurezza del PIN lato client né sostituisce il test fisico su Android.

## Diversificazione logica — 11 dicembre 2026

- Sostituiti 21 problemi ripetitivi di divisione in parti uguali con attività di ragionamento variate; mantenuti tutti gli ID e il totale di 400 esercizi logici.
- Controllo strutturale e smoke test sul commit `40782d32609463ea83f2a339fb3c45cc415feea1`: GitHub Actions run `48732880914`, 2/2 job superati.
- La scansione template/risposta individua ora 42 gruppi candidati su 109 record nell'area logica, rispetto a 51 gruppi su 139 record prima della sostituzione. Non sono duplicati accertati; richiedono valutazione contestuale.


## Aggiornamento release gate — 11 dicembre 2026

- 1.600 esercizi: 400 per area; ID consecutivi e univoci da `0001` a `0400`.
- Quattro opzioni stringa distinte per ogni record; risposta corretta presente; livello 1–3; tipo `choice`.
- Zero consegne duplicate testualmente e zero spiegazioni identiche dopo normalizzazione.
- Smoke test: avvio, tutti gli argomenti, sei storie in tre lingue, salvataggio, setup PIN personale, rifiuto di `1234`, export/import JSON, backup malformato/troppo grande e offline simulato.
- GitHub Actions run `48732299215` sul commit `f3644eb033add699f9728d9da195c98d3e1bc93b`: 2/2 job superati.
- Questi risultati sono strutturali/automatizzati: non certificano la revisione madrelingua, l'unicità semantica completa o il funzionamento su Samsung Galaxy Tab fisico.

## Conteggio cumulativo corretto — aggiornamento al 47° ciclo

Ricalcolo per ID dopo il quarantasettesimo ciclo: **1.600 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; **1.668 operazioni** complessive includono 68 revisioni ripetute. La copertura delle spiegazioni è quindi 100% per ID. Ciò non equivale a revisione madrelingua, certificazione grammaticale o validazione pedagogica completa.

## Revisione spiegazioni — lotto 47: copertura completata

- Aggiornate le ultime 31 spiegazioni: italiano (it-0388–it-0396 e it-0398–it-0400), inglese (en-0388–en-0400) e logica (brain-0379–brain-0384).
- Polacco: i 400 ID risultano già coperti dai lotti precedenti.
- Verifica locale sull'intera banca: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Restano necessari revisione madrelingua di polacco e inglese, audit semantico e validazione didattica indipendente.

## Conteggio cumulativo corretto — aggiornamento al 46° ciclo

Ricalcolo per ID dopo il quarantaseiesimo ciclo: **1.569 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; **1.637 operazioni** complessive includono 68 revisioni su ID già trattati. Restano 31 spiegazioni non ancora revisionate almeno una volta.

## Revisione spiegazioni — lotto 46

- Aggiornate 34 spiegazioni: italiano (it-0379–it-0387), polacco (pl-0394–pl-0400), inglese (en-0379–en-0387) e logica (brain-0385–brain-0393).
- Differenziati tre quesiti inglesi ripetitivi su plurali, articoli e contrari.
- Diversificati due quesiti logici ripetitivi con inferenza e calcolo mentale.
- Verifica locale sull'intera banca: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.

## Conteggio cumulativo corretto — ricalcolo per ID al 45° ciclo

Una verifica della cronologia dei lotti ha rilevato che alcune note precedenti avevano contato come revisioni di spiegazioni anche modifiche alle sole domande e avevano sovrastimato le ripetizioni. Il conteggio corretto è: **1.540 ID distinti** con almeno una spiegazione revisionata; **1.603 operazioni** di aggiornamento delle spiegazioni, incluse 63 revisioni ripetute. Restano 60 spiegazioni non ancora revisionate almeno una volta. Questo ricalcolo sostituisce le precedenti somme cumulative.

## Conteggio cumulativo corretto — aggiornamento al 45° ciclo

Ricalcolo per ID dopo il quarantacinquesimo ciclo: **1.555 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; **1.639 operazioni** complessive includono 84 revisioni su ID già trattati. Questo è il conteggio autorevole corrente.

## Revisione spiegazioni — lotto 45

- Aggiornate 36 spiegazioni: italiano (it-0370–it-0378), polacco (pl-0385–pl-0393), inglese (en-0370–en-0378) e logica (brain-0376–brain-0384).
- Variati otto quesiti inglesi consecutivi di spelling con obiettivi di vocabolario, lettura, calendario e comprensione.
- Diversificati ulteriori quesiti polacchi su opposti, lettura e numeri e problemi logici su inferenza e misura.
- Verifica locale sull'intera banca: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.

## Conteggio cumulativo corretto — aggiornamento al 44° ciclo

Ricalcolo per ID dopo il quarantaquattresimo ciclo: **1.519 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; **1.603 operazioni** complessive includono 84 revisioni su ID già trattati. Questo è il conteggio autorevole corrente.

## Revisione spiegazioni — lotto 44

- Aggiornate 36 spiegazioni: italiano (it-0361–it-0369), polacco (pl-0376–pl-0384), inglese (en-0361–en-0369) e logica (brain-0367–brain-0375).
- Variati otto quesiti inglesi consecutivi di spelling con obiettivi di vocabolario, scienze, calendario e comprensione.
- Corrette spiegazioni disallineate per gli esercizi italiani su verbi, mammiferi e aggettivi.
- Verifica locale sull'intera banca: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.

## Conteggio cumulativo corretto — aggiornamento al 43° ciclo

Ricalcolo per ID dopo il quarantatreesimo ciclo: **1.483 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; **1.567 operazioni** complessive includono 84 revisioni su ID già trattati. Questo è il conteggio autorevole corrente.

## Revisione spiegazioni — lotto 43 e diversificazione semantica

- Aggiornate 36 spiegazioni: italiano (it-0352–it-0360), polacco (pl-0367–pl-0375), inglese (en-0352–en-0360) e logica (brain-0358–brain-0366).
- Variati cinque quesiti inglesi consecutivi di spelling con obiettivi di vocabolario e calendario.
- Diversificati altri nove quesiti logici che ripetevano il modello delle sequenze numeriche: geometria, multipli, deduzione, denaro, pattern, classificazione, orientamento, metà e pianificazione.
- Verifica locale sull'intera banca: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.

## Conteggio cumulativo corretto — aggiornamento al 42° ciclo

Ricalcolo per ID dopo il quarantaduesimo ciclo: **1.447 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; **1.522 operazioni** complessive includono 75 revisioni su ID già trattati. Questo è il conteggio autorevole corrente.

## Revisione spiegazioni — lotto 42

- Aggiornate 36 spiegazioni: italiano (it-0343–it-0351), polacco (pl-0358–pl-0366), inglese (en-0343–en-0351) e logica (brain-0349–brain-0357).
- Differenziati altri quesiti ripetitivi su opposti, punteggiatura, parti delle piante e sequenze.
- Corrette spiegazioni disallineate da modifiche precedenti, tra cui la classificazione del pesce e della persona sincera; aggiornato anche il quesito it-0397 con spiegazione coerente sulla tartaruga rettile.
- Verifica locale sull'intera banca: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.

## Conteggio cumulativo corretto — aggiornamento al 41° ciclo

Ricalcolo per ID dopo il quarantunesimo ciclo: **1.410 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; **1.485 operazioni** complessive includono 75 revisioni su ID già trattati. Questo è il conteggio autorevole corrente.

## Revisione spiegazioni — lotto 41 e diversificazione semantica

- Aggiornate 36 spiegazioni: italiano (it-0334–it-0342), polacco (pl-0349–pl-0357), inglese (en-0334–en-0342) e logica (brain-0340–brain-0348).
- Sostituiti altri nove esercizi italiani del modello ripetuto «mele + 7» con obiettivi di verbi, mammiferi, aggettivi, geometria, lessico, scienze, tempo e comprensione.
- Diversificati nove esercizi logici precedentemente basati su sequenze numeriche con problemi, geometria, misura, calendario, classificazione, deduzione e orientamento.
- Verifica locale sull'intera banca: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.

## Conteggio cumulativo corretto — aggiornamento al 40° ciclo

Ricalcolo per ID dopo il quarantesimo ciclo: **1.365 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; **1.431 operazioni** complessive includono 66 revisioni su ID già trattati. Il conteggio per ID è il riferimento autorevole e sostituisce le precedenti somme cumulative sovrastimate.

## Revisione spiegazioni — intervallo editoriale successivo e diversificazione semantica

- Aggiornate 36 spiegazioni: italiano (it-0325–it-0333), polacco (pl-0340–pl-0348), inglese (en-0325–en-0333) e logica (brain-0331–brain-0339).
- Sostituiti altri sei esercizi italiani appartenenti al modello ripetuto «mele + 7» con obiettivi di geometria, lessico, aggettivi, scienze e verbi.
- Diversificati nove esercizi logici precedentemente basati su sequenze numeriche con problemi a due passaggi, geometria, misura, calendario, classificazione, deduzione e orientamento.
- Verifica locale sull'intera banca: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.

## Conteggio cumulativo corretto — riferimento autorevole

Il conteggio storico dei lotti era stato sovrastimato in alcune note cumulative. Ricalcolando gli ID effettivamente toccati, il dato aggiornato al trentanovesimo ciclo è: **1.323 esercizi distinti** con almeno una revisione delle spiegazioni; **1.377 operazioni di aggiornamento** complessive, di cui 54 revisioni su ID già trattati. Questo conteggio per ID sostituisce le precedenti somme cumulative riportate nei singoli aggiornamenti.

## Audit semantico dei modelli ripetitivi — primo intervento

- L'analisi automatica per similarità ha individuato famiglie di consegne con la stessa struttura, soprattutto nelle sequenze numeriche e nei problemi aritmetici dell'area logica.
- Sostituiti nove esercizi di sequenze ripetitive (brain-0002–brain-0011, escluso brain-0008) con attività diverse: problema a due passaggi, geometria, raggruppamento, ordinamento, confronto, pattern, metà, deduzione e posizione nello spazio.
- Corrette anche alcune consegne italiane e polacche ripetitive o poco specifiche nel lotto 39.
- Il controllo di unicità testuale e struttura resta superato; l'audit semantico completo non è concluso.

## Revisione spiegazioni — lotto 39

- Aggiornate 36 spiegazioni: italiano (it-0316–it-0324), polacco (pl-0331–pl-0339), inglese (en-0316–en-0324) e logica (brain-0316–brain-0324).
- Verifica locale: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.

## Revisione delle spiegazioni — lotto 38 e conteggio cumulativo verificato

- Riscritte 36 spiegazioni: 9 italiane (`it-0307`–`it-0315`), 9 polacche (`pl-0322`–`pl-0330`), 9 inglesi (`en-0307`–`en-0315`) e 9 di logica (`brain-0307`–`brain-0315`).
- Italiano: differenziati problemi aritmetici ripetitivi con ortografia, verbi e comprensione.
- Polacco: chiarite spiegazioni di accordo, mesi, animali e sicurezza.
- Inglese: sostituita una sequenza di spelling ripetitiva con obiettivi su contrari, present simple, articoli e aggettivi.
- Logica: spiegati orientamento, sequenze, classificazione, deduzione e misure.
- Conteggio per ID aggiornato: **1.359 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; 1.416 operazioni di aggiornamento complessive includono 45 revisioni ripetute su ID già trattati.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Revisione madrelingua e validazione pedagogica completa restano da eseguire.

## Revisione delle spiegazioni — lotto 37 e conteggio cumulativo verificato

- Riscritte 36 spiegazioni: 9 italiane (`it-0298`–`it-0306`), 9 polacche (`pl-0313`–`pl-0321`), 9 inglesi (`en-0298`–`en-0306`) e 9 di logica (`brain-0298`–`brain-0306`).
- Italiano: migliorate le opzioni dei verbi e differenziati problemi aritmetici ripetitivi con domande di lessico e comprensione.
- Polacco: corrette consegne ambigue di comprensione e differenziati quesiti su animali e piante.
- Inglese: sostituita una sequenza di esercizi quasi identici di spelling con obiettivi grammaticali, lessicali e di comprensione.
- Logica: rese esplicite le strategie di divisione, moltiplicazione, confronto e lettura dell'orologio; corretti distrattori incoerenti.
- Conteggio per ID aggiornato: **1.323 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; 1.380 operazioni di aggiornamento complessive includono 45 revisioni ripetute su ID già trattati.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Revisione madrelingua e validazione pedagogica completa restano da eseguire.

## Revisione delle spiegazioni — lotto 36 e conteggio cumulativo verificato

- Riscritte 36 spiegazioni: 9 italiane (`it-0289`–`it-0297`), 9 polacche (`pl-0304`–`pl-0312`), 9 inglesi (`en-0289`–`en-0297`) e 9 di logica (`brain-0289`–`brain-0297`).
- Italiano: rese coerenti le opzioni dei verbi e differenziati problemi aritmetici ripetitivi.
- Polacco: chiarite le spiegazioni di professioni, tempi verbali, scienze, ortografia e sicurezza stradale.
- Inglese: differenziati quesiti ripetitivi su parti del corpo, plurali, piante e brevi messaggi.
- Logica: esplicitati i passaggi delle divisioni, moltiplicazioni e sottrazioni.
- Conteggio per ID aggiornato: **1.287 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; 1.344 operazioni di aggiornamento complessive includono 45 revisioni ripetute su ID già trattati.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Revisione madrelingua e validazione pedagogica completa restano da eseguire.

## Revisione delle spiegazioni — lotto 35 e conteggio cumulativo verificato

- Riscritte 36 spiegazioni: 9 italiane (`it-0280`–`it-0288`), 9 polacche (`pl-0295`–`pl-0303`), 9 inglesi (`en-0280`–`en-0288`) e 9 di logica (`brain-0280`–`brain-0288`).
- Italiano: corrette forme grammaticali e migliorate le consegne di addizione, sottrazione e lettura.
- Polacco: differenziati quesiti ripetitivi su contrari, mesi, libri e igiene personale.
- Inglese: variati esercizi su nomi, piante, lettura, significati e preposizioni.
- Logica: spiegati orologio, operazioni, sequenze, geometria e denaro.
- Conteggio per ID aggiornato: **1.251 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; 1.308 operazioni di aggiornamento complessive includono 45 revisioni ripetute su ID già trattati.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Revisione madrelingua e validazione pedagogica completa restano da eseguire.

## Revisione delle spiegazioni — lotto 34 e conteggio cumulativo verificato

- Riscritte 36 spiegazioni: 9 italiane (`it-0271`–`it-0279`), 9 polacche (`pl-0286`–`pl-0294`), 9 inglesi (`en-0271`–`en-0279`) e 9 di logica (`brain-0271`–`brain-0279`).
- Italiano: chiariti lessico, ortografia, geometria e calcolo.
- Polacco: differenziati quesiti ripetitivi su radici, stagioni, sottrazione e ortografia, con nuovi obiettivi su animali, giorni e foglie.
- Inglese: spiegati strumenti, piante, lettura, preposizioni e tempi verbali.
- Logica: sostituiti tre problemi seriali su sacchetti/divisione con geometria, sequenze e ragionamento; mantenuti altri problemi variati.
- Conteggio per ID aggiornato: **1.179 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; 1.236 operazioni di aggiornamento complessive includono 45 revisioni ripetute su ID già trattati.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Revisione madrelingua e validazione pedagogica completa restano da eseguire.

## Revisione delle spiegazioni — lotto 33 e conteggio cumulativo verificato

- Riscritte 36 spiegazioni: 9 italiane (`it-0262`–`it-0270`), 9 polacche (`pl-0277`–`pl-0285`), 9 inglesi (`en-0262`–`en-0270`) e 9 di logica (`brain-0262`–`brain-0270`).
- Italiano: differenziati esercizi su biblioteca, casco e tempi verbali.
- Polacco: sostituiti quesiti ripetitivi con classificazione degli animali, momenti della giornata e contrari.
- Inglese: differenziati esercizi su cuccioli, parti delle piante e plurali irregolari.
- Logica: sostituito un intero blocco di nove problemi ripetitivi su sacchetti/marble e divisione con attività varie: addizione, sottrazione, raddoppio, geometria, ragionamento, orologio, sequenze e resto.
- Conteggio per ID aggiornato: **1.107 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; 1.164 operazioni di aggiornamento complessive includono 45 revisioni ripetute su ID già trattati.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Revisione madrelingua e validazione pedagogica completa restano da eseguire.

## Revisione delle spiegazioni — lotto 32 e conteggio cumulativo verificato

- Riscritte 36 spiegazioni: 9 italiane (`it-0253`–`it-0261`), 9 polacche (`pl-0268`–`pl-0276`), 9 inglesi (`en-0253`–`en-0261`) e 9 di logica (`brain-0253`–`brain-0261`).
- Italiano: chiariti tempi verbali, punteggiatura, durata e comprensione.
- Polacco: differenziati quesiti ripetitivi su biblioteca, parti della pianta, uccelli e calendario.
- Inglese: differenziato il quesito sulla professione del veterinario, già presente in un lotto precedente.
- Logica: esplicitati i passaggi delle operazioni.
- Conteggio per ID aggiornato: **1.071 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; 1.128 operazioni di aggiornamento complessive includono 45 revisioni ripetute su ID già trattati.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Revisione madrelingua e validazione pedagogica completa restano da eseguire.

## Revisione delle spiegazioni — lotto 31 e conteggio cumulativo verificato

- Riscritte 36 spiegazioni: 9 italiane (`it-0244`–`it-0252`), 9 polacche (`pl-0259`–`pl-0267`), 9 inglesi (`en-0244`–`en-0252`) e 9 di logica (`brain-0244`–`brain-0252`).
- Italiano: chiariti verbi, accenti, allineamento, orari e ortografia.
- Polacco: spiegati suoni iniziali, plurali, mesi, comprensione e forme verbali; sostituito un quesito ripetitivo sul meteo con un esercizio di comprensione.
- Inglese: differenziato un quesito ripetitivo sugli opposti e chiariti i contenuti di lettura.
- Logica: esplicitati i passaggi delle operazioni.
- Conteggio per ID aggiornato: **1.035 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; 1.092 operazioni di aggiornamento complessive includono 45 revisioni ripetute su ID già trattati.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Revisione madrelingua e validazione pedagogica completa restano da eseguire.

## Revisione delle spiegazioni — lotto 30 e conteggio cumulativo verificato

- Riscritte 36 spiegazioni: 9 italiane (`it-0235`–`it-0243`), 9 polacche (`pl-0250`–`pl-0258`), 9 inglesi (`en-0235`–`en-0243`) e 9 di logica (`brain-0235`–`brain-0243`).
- Italiano: chiariti comprensione, contrari, significato di parole, preposizioni, somme e analisi della frase.
- Polacco: spiegati verbi, nomi, concordanza, lettura e comprensione.
- Inglese: differenziati esercizi su abbigliamento e preposizioni; aggiunti esempi per calendario e lettura.
- Logica: esplicitati i passaggi di moltiplicazione e divisione.
- Audit semantico mirato: differenziati cinque quesiti ripetitivi (`it-0237`, `pl-0251`, `pl-0256`, `en-0238`, `en-0240`).
- Conteggio per ID aggiornato: **999 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; 1.056 operazioni di aggiornamento complessive includono 45 revisioni ripetute su ID già trattati.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Revisione madrelingua e validazione pedagogica completa restano da eseguire.

## Revisione delle spiegazioni — lotto 29 e conteggio cumulativo verificato

- Riscritte 36 spiegazioni: 9 italiane (`it-0226`–`it-0234`), 9 polacche (`pl-0241`–`pl-0249`), 9 inglesi (`en-0226`–`en-0234`) e 9 di logica (`brain-0226`–`brain-0234`).
- Italiano: chiariti sinonimi, coniugazione, ortografia, somme e lettura dell'orologio.
- Polacco: spiegati tempi verbali, accordo, sillabe e sicurezza; sostituito un quesito ripetitivo sulla miscelazione dei colori con uno sugli animali.
- Inglese: rese più esplicite le spiegazioni delle brevi letture e chiarita una consegna sulla forma singolare.
- Logica: esplicitati i passaggi delle divisioni e moltiplicazioni.
- Conteggio per ID aggiornato: **963 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; 1.008 operazioni di aggiornamento complessive includono 45 revisioni ripetute su ID già trattati.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Revisione madrelingua e validazione pedagogica completa restano da eseguire.

## Revisione delle spiegazioni — lotto 28 e conteggio cumulativo verificato

- Riscritte 36 spiegazioni: 9 italiane (`it-0217`–`it-0225`), 9 polacche (`pl-0232`–`pl-0240`), 9 inglesi (`en-0217`–`en-0225`) e 9 di logica (`brain-0217`–`brain-0225`).
- Italiano: chiariti articoli, lettura, tempi verbali, misure e lessico.
- Polacco: spiegati sicurezza stradale, coniugazione, accordo, mesi, contrari e sillabe.
- Inglese: rese più esplicite nove brevi spiegazioni di comprensione.
- Logica: mostrati i passaggi delle moltiplicazioni e divisioni.
- Audit semantico mirato: differenziati tre quesiti vicini (`it-0219`, `pl-0237`, `pl-0238`).
- Conteggio per ID aggiornato: **927 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; 972 operazioni di aggiornamento complessive includono 45 revisioni ripetute su ID già trattati.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Revisione madrelingua e validazione pedagogica completa restano da eseguire.

## Revisione delle spiegazioni — lotto 27 e conteggio cumulativo verificato

- Riscritte 36 spiegazioni: 9 italiane (`it-0208`–`it-0216`), 9 polacche (`pl-0223`–`pl-0231`), 9 inglesi (`en-0208`–`en-0216`) e 9 di logica (`brain-0208`–`brain-0216`).
- Italiano: chiariti significati lessicali, evaporazione, verbi e comprensione.
- Polacco: spiegati rime, numeri, calendario, verbi e oggetti quotidiani.
- Inglese: rese più esplicite le spiegazioni delle nove brevi letture.
- Logica: mostrati i passaggi di moltiplicazione e divisione.
- Audit semantico mirato: differenziati tre quesiti vicini (`it-0216`, `pl-0226`, `pl-0228`).
- Conteggio per ID aggiornato: **891 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; 936 operazioni di aggiornamento complessive includono 45 revisioni ripetute su ID già trattati.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Revisione madrelingua e validazione pedagogica completa restano da eseguire.

## Revisione delle spiegazioni — lotto 26 e conteggio cumulativo verificato

- Riscritte 36 spiegazioni: 9 italiane (`it-0199`–`it-0207`), 9 polacche (`pl-0214`–`pl-0222`), 9 inglesi (`en-0199`–`en-0207`) e 9 di logica (`brain-0199`–`brain-0207`).
- Italiano: chiariti grafia, sinonimi, significato di parole e comprensione.
- Polacco: differenziati quattro quesiti ripetitivi su api, nidi, biblioteca e rime/lessico, sostituendoli con misure, animali, oggetti e comprensione.
- Inglese: rese più varie le domande di comprensione, modificando due consegne che ripetevano il tema dell'aquilone e del colore.
- Logica: esplicitati i passaggi di moltiplicazione e divisione.
- Conteggio per ID aggiornato: **855 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; 900 operazioni di aggiornamento complessive includono 45 revisioni ripetute su ID già trattati.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Revisione madrelingua e validazione pedagogica completa restano da eseguire.

## Revisione delle spiegazioni — lotto 25 e conteggio cumulativo verificato

- Riscritte 36 spiegazioni: 9 italiane (`it-0190`–`it-0198`), 9 polacche (`pl-0205`–`pl-0213`), 9 inglesi (`en-0190`–`en-0198`) e 9 di logica (`brain-0190`–`brain-0198`).
- Italiano: chiariti punteggiatura, uso di h, futuro, ordine alfabetico e ortografia.
- Polacco: spiegati casi grammaticali, tempi verbali, stagioni, animali e numeri.
- Inglese: aggiunti esempi per cibo, preposizioni, passato, possessivi e comprensione.
- Logica: esplicitati i passaggi di calcolo e il conteggio dei vertici.
- Audit semantico mirato: corretti otto quesiti ambigui o ripetitivi (`it-0192`, `pl-0209`, `pl-0210`, `pl-0211`, `en-0193`, `en-0197`, `en-0198`, `brain-0193`).
- Conteggio per ID aggiornato: **819 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; 864 operazioni di aggiornamento complessive includono 45 revisioni ripetute su ID già trattati.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Revisione madrelingua e validazione pedagogica completa restano da eseguire.

## Accessibilità e privacy — aggiornamento

- Aggiunte etichette ai campi PIN, descrizioni alternative della mascotte e annunci live per domanda, feedback e risultato.
- Il gate controlla ora riduzione del movimento, focus da tastiera e principali etichette/annunci accessibili.
- Il PIN resta in chiaro nello storage locale del browser, quindi la protezione è solo a livello di interfaccia. L'esportazione JSON esclude il PIN e l'importazione ignora l'eventuale campo PIN, preservando quello già configurato sul dispositivo.
- La cronologia Git precedente può contenere la foto personale rimossa dal tree corrente; questa cronologia non è stata riscritta.

## Revisione delle spiegazioni — lotto 24 e conteggio cumulativo verificato

- Riscritte 36 spiegazioni: 9 italiane (`it-0181`–`it-0189`), 9 polacche (`pl-0196`–`pl-0204`), 9 inglesi (`en-0181`–`en-0189`) e 9 di logica (`brain-0181`–`brain-0189`).
- Italiano: chiariti accenti, apostrofo, ortografia, comprensione e analisi della frase.
- Polacco: spiegati modi di dire, concordanza, tempi verbali e luoghi quotidiani.
- Inglese: aggiunti esempi per lessico, presente, articoli, animali e comprensione.
- Logica: esplicitati calcolo, denaro e sequenze numeriche.
- Audit semantico mirato: differenziati cinque quesiti ripetitivi/ambigui (`it-0189`, `pl-0199`, `pl-0201`, `en-0184`, `brain-0184`).
- Conteggio per ID aggiornato: **783 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; 828 operazioni di aggiornamento complessive includono 45 revisioni ripetute su ID già trattati.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Revisione madrelingua e validazione pedagogica completa restano da eseguire.

## Revisione delle spiegazioni — lotto 23 e conteggio cumulativo verificato

- Riscritte 36 spiegazioni: 9 italiane (`it-0172`–`it-0180`), 9 polacche (`pl-0187`–`pl-0195`), 9 inglesi (`en-0172`–`en-0180`) e 9 di logica (`brain-0172`–`brain-0180`).
- Italiano: chiariti quadrilateri, uso di «ha/a», apostrofo e ortografia.
- Polacco: spiegati stagioni, parti del discorso, sillabe, piante e calendario.
- Inglese: aggiunti esempi per present continuous, sinonimi, preposizioni, comparativi e tempi verbali.
- Logica: esplicitati i passaggi di sottrazione, addizione, divisione e lettura delle figure.
- Audit semantico mirato: sostituita una ripetizione ortografica in `pl-0194` con un esercizio sul calendario.
- Conteggio per ID aggiornato: **747 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; 792 operazioni di aggiornamento complessive includono 45 revisioni ripetute su ID già trattati.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Revisione madrelingua e validazione pedagogica completa restano da eseguire.

## Revisione delle spiegazioni — lotto 22 e conteggio cumulativo verificato

- Riscritte 36 spiegazioni: 9 italiane (`it-0163`–`it-0171`), 9 polacche (`pl-0178`–`pl-0186`), 9 inglesi (`en-0163`–`en-0171`) e 9 di logica (`brain-0163`–`brain-0171`).
- Italiano: chiariti sottrazione, nomi propri, passato, rime, accordo, misure e uso di «ha».
- Polacco: spiegati colori, grammatica, animali, geometria e professioni.
- Inglese: differenziati esercizi ripetuti su orologio, oppositi e giorni della settimana, sostituendoli con professioni, meteo e calendario.
- Logica: esplicitati orologio, divisione, numeri pari/dispari, resto, sequenze e perimetro.
- Audit semantico mirato: differenziati cinque quesiti polacchi/inglesi (`pl-0182`, `pl-0186`, `en-0163`, `en-0168`, `en-0169`).
- Conteggio per ID aggiornato: **711 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; 756 operazioni di aggiornamento complessive includono 45 revisioni ripetute su ID già trattati.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Revisione madrelingua e validazione pedagogica completa restano da eseguire.

## Revisione delle spiegazioni — lotto 21 e conteggio cumulativo verificato

- Riscritte 36 spiegazioni: 9 italiane (`it-0154`–`it-0162`), 9 polacche (`pl-0169`–`pl-0177`), 9 inglesi (`en-0154`–`en-0162`) e 9 di logica (`brain-0154`–`brain-0162`).
- Italiano: chiariti coniugazione, analisi della frase e lessico delle emozioni.
- Polacco: spiegati calendario, accordo, sillabe, scienze e ortografia.
- Inglese: aggiunti esempi per accordo, professioni, animali, rime e lessico.
- Logica: esplicitati i passaggi delle operazioni e dei confronti.
- Audit semantico mirato: sostituiti sei quesiti troppo simili a esercizi precedenti (`pl-0174`, `pl-0176`, `en-0156`, `en-0158`, `en-0159`, `en-0161`) con obiettivi distinti.
- Conteggio per ID aggiornato: **675 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; 720 operazioni di aggiornamento complessive includono 45 revisioni ripetute su ID già trattati.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Revisione madrelingua e validazione pedagogica completa restano da eseguire.

## Revisione delle spiegazioni — lotto 20 e conteggio cumulativo verificato

- Riscritte 36 spiegazioni: 9 italiane (`it-0145`–`it-0153`), 9 polacche (`pl-0160`–`pl-0168`), 9 inglesi (`en-0145`–`en-0153`) e 9 di logica (`brain-0145`–`brain-0153`).
- Italiano: migliorate le spiegazioni e sostituita una consegna duplicata su «vado» con un esercizio su «hanno».
- Polacco: chiarite spiegazioni di famiglia, animali, grammatica e sicurezza stradale.
- Inglese: precisati l'obiettivo della domanda su «Do you like pears?» e gli esempi grammaticali.
- Logica: mostrati i passaggi delle operazioni e della classificazione.
- Conteggio per ID aggiornato: **639 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; 684 operazioni di aggiornamento complessive includono 45 revisioni ripetute su ID già trattati.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Revisione madrelingua e validazione pedagogica completa restano da eseguire.

## Revisione delle spiegazioni — lotto 19 e conteggio cumulativo verificato

- Riscritte 36 spiegazioni: 9 italiane (`it-0136`–`it-0144`), 9 polacche (`pl-0151`–`pl-0159`), 9 inglesi (`en-0136`–`en-0144`) e 9 di logica (`brain-0136`–`brain-0144`).
- Italiano: rese coerenti le opzioni dei verbi e le forme verbali.
- Polacco: sostituita una serie di nove domande che ripeteva quasi interamente il vocabolario del lotto precedente, con obiettivi diversi di lessico, numeri, calendario, cortesia, geometria e ortografia.
- Inglese: chiariti comparativi, tempi verbali, possessivi e forme grammaticali.
- Logica: esplicitati i passaggi di calcolo.
- Conteggio per ID aggiornato: **603 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; 648 operazioni di aggiornamento complessive includono 45 revisioni ripetute su ID già trattati.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Revisione madrelingua e validazione pedagogica completa restano da eseguire.

## Revisione delle spiegazioni — lotto 18 e conteggio cumulativo verificato

- Riscritte 36 spiegazioni: 9 italiane (`it-0127`–`it-0135`), 9 polacche (`pl-0142`–`pl-0150`), 9 inglesi (`en-0127`–`en-0135`) e 9 di logica (`brain-0127`–`brain-0135`).
- Italiano: rese coerenti le opzioni dei verbi «avere», «essere», «andare», «giocare» e «leggere».
- Polacco: chiarite le spiegazioni di lessico quotidiano e comprensione.
- Inglese: spiegati contrari, passato di «be», modali, comparativi, present simple e quantificatori.
- Logica: mostrati i passaggi delle operazioni e delle sequenze.
- Conteggio ricalcolato per ID: **567 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni. Sono state eseguite 612 operazioni di aggiornamento, incluse 45 revisioni su ID già toccati in lotti precedenti. Il totale non va interpretato come 612 record distinti.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- La revisione madrelingua e la validazione pedagogica completa restano da eseguire.

## Revisione delle spiegazioni — lotto 17 (tutte le aree)

- Riscritte 36 spiegazioni: 9 italiane (`it-0118`–`it-0126`), 9 polacche (`pl-0133`–`pl-0141`), 9 inglesi (`en-0118`–`en-0126`) e 9 di logica (`brain-0118`–`brain-0126`).
- Italiano: chiariti gli accordi e rese più didattiche le opzioni per la coniugazione di «mangiare» e «avere».
- Polacco: rese più esplicite le spiegazioni di lessico, verbi e comprensione.
- Inglese: aggiunti esempi per domande, plurali, preposizioni, possessivi e forme verbali; resi più plausibili i distrattori di `en-0122`.
- Logica: mostrati i passaggi delle operazioni e sostituita una sequenza ripetuta con una progressione a incrementi crescenti (`brain-0118`).
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Diciassette lotti hanno aggiornato 612 spiegazioni in totale. Revisione mirata, non revisione madrelingua né validazione pedagogica completa.

## Revisione delle spiegazioni — lotto 16 (tutte le aree)

- Riscritte 36 spiegazioni: 9 italiane (`it-0109`–`it-0117`), 9 polacche (`pl-0133`–`pl-0141`), 9 inglesi (`en-0109`–`en-0117`) e 9 di logica (`brain-0109`–`brain-0117`).
- Italiano: chiariti genere, accordo, comprensione e lessico.
- Polacco: spiegati concordanza, fonetica, sicurezza stradale, professioni, verbi e animali.
- Inglese: aggiunti esempi per lessico, present simple, passato, preposizioni e comprensione.
- Logica: mostrati passaggi di calcolo per operazioni aritmetiche.
- Audit semantico mirato: corretta la domanda italiana `it-0115` (prima ripeteva quasi lo stesso obiettivo di `it-0112`), sostituita la domanda polacca `pl-0134` (ripeteva il confronto fonetico di `pl-0121`) e corretta la consegna/soluzione inglese `en-0110` (il soggetto Sam richiede «Sam sees»).
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Sedici lotti hanno aggiornato 576 spiegazioni in totale. Revisione mirata, non revisione madrelingua né validazione pedagogica completa.

## Revisione delle spiegazioni — lotto 15 (tutte le aree)

- Riscritte 36 spiegazioni: 9 italiane (`it-0100`–`it-0108`), 9 polacche (`pl-0124`–`pl-0132`), 9 inglesi (`en-0100`–`en-0108`) e 9 di logica (`brain-0100`–`brain-0108`).
- Italiano: chiariti coniugazione e accordo degli aggettivi.
- Polacco: arricchite spiegazioni di comprensione, numeri, sinonimi, ordine alfabetico, abbigliamento, calendario e sottrazione.
- Inglese: aggiunti esempi per misure di tempo, oggetti quotidiani, accordo, possessivi e ortografia.
- Logica: mostrati passaggi di calcolo per addizione, sottrazione e moltiplicazione.
- Audit mirato: sostituita in `pl-0128` una seconda domanda quasi identica sulla rima con «kura» con un quesito distinto sull'uso del termometro.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Quindici lotti hanno aggiornato 504 spiegazioni in totale. Revisione mirata, non revisione madrelingua né validazione pedagogica completa.

## Revisione delle spiegazioni — lotto 14 (tutte le aree)

- Riscritte 36 spiegazioni: 9 italiane (`it-0091`–`it-0099`), 9 polacche (`pl-0115`–`pl-0123`), 9 inglesi (`en-0091`–`en-0099`) e 9 di logica (`brain-0091`–`brain-0099`).
- Italiano: chiariti gli accordi di genere e numero tra nomi e aggettivi.
- Polacco: spiegati stagioni, punteggiatura, conteggio delle lettere, aggettivi, coniugazione e lessico delle emozioni.
- Inglese: aggiunti esempi per domande con «when», luoghi, articoli, stagioni, rime, present continuous e possessivi.
- Logica: esplicitati i passaggi delle sequenze e della sottrazione.
- Migliorato il distrattore di `en-0091` sostituendo la forma non naturale «Why colour» con «Where». Risposta corretta mantenuta.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Quattordici lotti hanno aggiornato 468 spiegazioni in totale. Revisione mirata, non revisione madrelingua né validazione pedagogica completa.

## Revisione delle spiegazioni — lotto 13 (tutte le aree)

- Riscritte 36 spiegazioni: 9 italiane (`it-0082`–`it-0090`), 9 polacche (`pl-0106`–`pl-0114`), 9 inglesi (`en-0082`–`en-0090`) e 9 di logica (`brain-0082`–`brain-0090`).
- Italiano: chiariti gli accordi tra nomi e aggettivi; resa non ambigua la consegna `it-0084`, che ora chiede l'aggettivo invariabile al singolare.
- Polacco: arricchite spiegazioni di vocabolario, comprensione, tempo passato e significato di «odważny».
- Inglese: aggiunti esempi per plurali, richieste educate, nomi non numerabili, giorni della settimana e possessivi.
- Logica: esplicitati i passaggi delle sequenze e il conteggio degli angoli.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Tredici lotti hanno aggiornato 432 spiegazioni in totale. Revisione mirata, non revisione madrelingua né validazione pedagogica completa.

## Revisione delle spiegazioni — lotto 12 (tutte le aree)

- Riscritte 36 spiegazioni: 9 italiane (`it-0073`–`it-0081`), 9 polacche (`pl-0097`–`pl-0105`), 9 inglesi (`en-0073`–`en-0081`) e 9 di logica (`brain-0073`–`brain-0081`).
- Italiano: chiariti grafia, plurali, genere e accordo degli aggettivi.
- Polacco: spiegati plurale, tempo passato, contrari, lessico e traduzioni verso l'inglese.
- Inglese: aggiunti esempi per accordo, articoli, mesi, rime, possessivi e nomi degli animali.
- Logica: esplicitati i passaggi delle sequenze e della classificazione.
- Risposte corrette e opzioni sono rimaste invariate.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Dodici lotti hanno aggiornato 396 spiegazioni in totale. Revisione mirata, non revisione madrelingua né validazione pedagogica completa.

## Revisione delle spiegazioni — lotto 11 (tutte le aree)

- Riscritte 36 spiegazioni: 9 italiane (`it-0064`–`it-0072`), 9 polacche (`pl-0088`–`pl-0096`), 9 inglesi (`en-0064`–`en-0072`) e 9 di logica (`brain-0064`–`brain-0072`).
- Italiano: chiariti articoli, genere, plurali e accordo tra nome e aggettivo.
- Polacco: spiegati comprensione, punteggiatura, rime, ordine delle parole, verbi e ortografia.
- Inglese: aggiunti esempi per formule di cortesia, modali, sinonimi, spelling, tempi verbali e possessivi.
- Logica: mostrati i passaggi delle sequenze e della deduzione per confronto di altezze.
- Risposte corrette e opzioni sono rimaste invariate.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Undici lotti hanno aggiornato 360 spiegazioni in totale. Revisione mirata, non revisione madrelingua né validazione pedagogica completa.

## Revisione delle spiegazioni — lotto 10 (tutte le aree)

- Riscritte 36 spiegazioni: 9 italiane (`it-0055`–`it-0063`), 9 polacche (`pl-0079`–`pl-0087`), 9 inglesi (`en-0055`–`en-0063`) e 9 di logica (`brain-0055`–`brain-0063`).
- Italiano: chiariti genere, articoli e plurale irregolare «uovo/uova» e comprensione del testo.
- Polacco: spiegati punteggiatura, necessità delle piante, diminutivi, coniugazione, classificazione, professioni e sottrazione.
- Inglese: aggiunti esempi per parti della giornata, rime, present simple, possessivi e comprensione lessicale.
- Logica: esplicitati i passaggi delle sequenze e dell'alternanza dei colori.
- Corrette alcune consegne/spiegazioni per eliminare ambiguità: grafia di «l'uovo» e formulazione di `pl-0087`. Risposte corrette e opzioni sono rimaste invariate.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Dieci lotti hanno aggiornato 324 spiegazioni in totale. Revisione mirata, non revisione madrelingua né validazione pedagogica completa.

## Revisione delle spiegazioni — lotto 9 (tutte le aree)

- Riscritte 36 spiegazioni: 9 italiane (`it-0046`–`it-0054`), 9 polacche (`pl-0070`–`pl-0078`), 9 inglesi (`en-0046`–`en-0054`) e 9 di logica (`brain-0046`–`brain-0054`).
- Italiano: chiariti plurali, genere, articoli e comprensione del testo.
- Polacco: spiegati concordanza, sillabe, ortografia, tempi verbali, aggettivi e lessico.
- Inglese: aggiunti esempi per contrari, spelling, preposizioni, passato, plurali e articoli.
- Logica: esplicitati i passaggi delle sequenze e le proprietà delle figure geometriche.
- Corrette le spiegazioni sull'articolo davanti a «orologio» per usare la grafia senza spazio (`l'orologio`). Risposte corrette e opzioni sono rimaste invariate.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Nove lotti hanno aggiornato 288 spiegazioni in totale. Revisione mirata, non revisione madrelingua né validazione pedagogica completa.

## Revisione delle spiegazioni — lotto 8 (tutte le aree)

- Riscritte 36 spiegazioni: 9 italiane (`it-0037`–`it-0045`), 9 polacche (`pl-0061`–`pl-0069`), 9 inglesi (`en-0037`–`en-0045`) e 9 di logica (`brain-0037`–`brain-0045`).
- Italiano: chiariti articoli, genere, plurali e lessico dei luoghi.
- Polacco: spiegati segni di punteggiatura, parti del discorso, concordanza, ortografia e comprensione di brevi situazioni.
- Inglese: aggiunti esempi per sinonimi, pronomi, spelling, lettura, lessico e forme verbali.
- Logica: mostrati i passaggi di calcolo delle sequenze e della deduzione sull'ordine in fila.
- Corrette le spiegazioni sull'articolo di «aquilone» per usare la grafia senza spazio (`l'aquilone`). Risposte corrette e opzioni sono rimaste invariate.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Otto lotti hanno aggiornato 252 spiegazioni in totale. Revisione mirata, non revisione madrelingua né validazione pedagogica completa.

## Revisione delle spiegazioni — lotto 7 (tutte le aree)

- Riscritte 36 spiegazioni: 9 italiane (`it-0028`–`it-0036`), 9 polacche (`pl-0052`–`pl-0060`), 9 inglesi (`en-0028`–`en-0036`) e 9 di logica (`brain-0028`–`brain-0036`).
- Italiano: chiariti articoli davanti a gruppi consonantici, coniugazione, plurali, genere e grafia «sce».
- Polacco: rese più esplicite ortografia, punteggiatura, concordanza, sillabe, rime e comprensione; precisata anche la consegna di `pl-0052` per indicare chiaramente la parola da scrivere.
- Inglese: aggiunti esempi contestuali per oggetti, preposizioni, passato, accordo soggetto-verbo e routine.
- Logica: mostrati i passaggi delle sequenze e dei problemi con gruppi e cambiamenti di quantità.
- Risposte corrette e opzioni sono rimaste invariate.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Sette lotti hanno aggiornato 216 spiegazioni in totale. Revisione mirata, non revisione madrelingua né validazione pedagogica completa.

## Revisione delle spiegazioni — lotto 6 (tutte le aree)

- Riscritte 36 spiegazioni: 9 italiane (`it-0019`–`it-0027`), 9 polacche (`pl-0043`–`pl-0051`), 9 inglesi (`en-0019`–`en-0027`) e 9 di logica (`brain-0019`–`brain-0027`).
- Italiano: chiariti genere, articoli davanti alle vocali, plurali e funzione degli aggettivi.
- Polacco: spiegati in modo diretto coniugazione, contrari, conteggio, digrammi, punteggiatura e comprensione di una breve situazione.
- Inglese: aggiunti esempi d'uso per avverbi di frequenza, lessico, articoli, rime, plurali irregolari e present simple.
- Logica: esplicitati gli incrementi delle sequenze e i passaggi di calcolo.
- Corretto anche il testo esplicativo di `it-0020` per allinearlo alla risposta già presente (`l'amica`). Le risposte corrette e le opzioni non sono state modificate.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Sei lotti di revisione delle spiegazioni: 180 record aggiornati cumulativamente. La revisione è mirata, non equivale a revisione madrelingua né a validazione pedagogica completa.

## Revisione delle spiegazioni — lotto 5 (tutte le aree)

- Riscritte 36 spiegazioni: 9 italiane (`it-0010`–`it-0018`), 9 polacche (`pl-0034`–`pl-0042`), 9 inglesi (`en-0010`–`en-0018`) e 9 di logica (`brain-0010`–`brain-0018`).
- Italiano: chiariti plurali, genere, articoli davanti a vocali e consonanti, punteggiatura e uso della «h» nel plurale di «amica».
- Polacco: aggiunti contesti concreti per strumenti di misura, luoghi, parti del discorso, comprensione del testo, forme plurali e lessico.
- Inglese: spiegati significati e uso di parole di base con esempi brevi e traduzioni italiane.
- Logica: mostrati i passaggi per riconoscere incrementi regolari e calcolare somme mentalmente.
- Risposte corrette e opzioni sono rimaste invariate.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Revisione editoriale mirata: non equivale a revisione madrelingua né a validazione pedagogica completa.

## Revisione delle spiegazioni — lotto 4 (tutte le aree)

- Riscritte 36 spiegazioni: 9 italiane (`it-0001`–`it-0009`), 9 polacche (`pl-0025`–`pl-0033`), 9 inglesi (`en-0001`–`en-0009`) e 9 di logica (`brain-0001`–`brain-0009`).
- Italiano: chiariti articolo davanti a gruppi consonantici e vocali, plurali e accordo tra nome e aggettivo.
- Polacco: aggiunti contesti quotidiani per stagioni, animali, abbigliamento, contrari, calendario, colori, coniugazione e ortografia.
- Inglese: rese più esplicite le traduzioni e aggiunti esempi concreti per lessico di base.
- Logica: mostrati i passaggi per individuare incrementi regolari e ripetizioni di sequenze.
- Le risposte corrette e le opzioni sono rimaste invariate.
- Verifica locale sull'intera banca dopo la modifica: 400 record per area (1.600 totali), zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- È una revisione editoriale mirata di 36 spiegazioni, non una revisione completa né una certificazione madrelingua.

## Audit semantico — quarto lotto (polacco e inglese)

- Corrette cinque consegne con sovrapposizioni o abilità ripetute troppo da vicino: pl-0032, pl-0040, pl-0049, en-0187 ed en-0194.
- Polacco: sostituita una seconda domanda sulla stessa grafia di «książka» con una verifica diversa su «rz»; distinta la misura della temperatura dalla misura della lunghezza; trasformata una ripetizione dell'opposto di «wysoki» in comprensione di una breve situazione.
- Inglese: sostituita una seconda domanda quasi equivalente sul present simple di «are» con l'uso del possessivo «their»; differenziato un secondo quesito sul past simple usando il verbo irregolare «bought».
- Verifica locale sull'intera banca: 400 record per area, zero collisioni testuali con la normalizzazione CI, quattro opzioni distinte per ciascun record e risposta corretta inclusa.
- L'audit semantico resta parziale e non equivale a revisione madrelingua o certificazione pedagogica.

# VERDE'S WORLD — rapporto di qualità

Ultimo aggiornamento: 10 dicembre 2026  
Branch: `work/verde-world-rebuild`

## Stato attuale della banca dati

La banca contiene 1.600 record (400 per area). L'unicità misurata è testuale secondo la normalizzazione del gate; non misura l'unicità semantica e non certifica la qualità didattica.

| Area | Record | Consegne distinte | Ripetizioni | Strutturalmente giocabili |
|---|---:|---:|---:|---:|
| Italiano | 400 | 400 | 0 | 400 |
| Polacco | 400 | 400 | 0 | 400 |
| Inglese | 400 | 400 | 0 | 400 |
| Intelligenza | 400 | 400 | 0 | 400 |
| **Totale** | **1.600** | **1600** | **0** | **1.600** |

## Audit semantico — terzo lotto

- Corrette altre sei consegne: pl-0311, pl-0337, pl-0375, en-0068, en-0115 ed en-0152.
- Polacco: differenziato un duplicato lessicale sull'opposto di «głośno», precisata la funzione delle radici e distinta la sicurezza stradale con semaforo.
- Inglese: differenziati due esercizi di preposizioni troppo sovrapposti e un esercizio sul past simple.
- Dopo il lotto: 400 record per area, zero duplicati testuali e nessun record con opzioni duplicate o risposta corretta assente nel controllo strutturale locale.

## Audit semantico — secondo lotto

- Corrette altre sei consegne con difetti o sovrapposizioni evidenti: it-0117, it-0119, it-0260, pl-0369, en-0114 ed en-0249.
- In italiano sono state corrette due frasi con accordo nome/aggettivo errato e differenziato un esercizio sugli articoli; in polacco è stata distinta la concordanza del verbo con un soggetto singolare; in inglese sono stati differenziati un esercizio lessicale e uno sulla forma di *to be*.
- Dopo il lotto: 400 record per area, zero duplicati testuali secondo il gate e nessun record con numero/opzioni duplicati o risposta corretta assente nel controllo strutturale locale.

## Audit semantico — primo lotto

- La CI sul commit precedente ha superato sia lo smoke test sia il gate editoriale.
- Il primo confronto semantico ha individuato e corretto cinque casi di sovrapposizione o formulazione debole: it-0115, pl-0351, en-0259, en-0313 ed en-0315.
- Le correzioni differenziano l'obiettivo della domanda o il problema da risolvere; sono state ricontrollate opzioni, risposta e spiegazione.
- Dopo il lotto, tutte le 1.600 domande restano distinte secondo la normalizzazione testuale del gate; tutte le opzioni dei record controllati sono quattro, distinte e includono la risposta corretta.
- L'audit semantico è ancora parziale: il confronto automatico per similarità genera anche falsi positivi legittimi (per esempio esercizi di coniugazione o sequenze numeriche con dati diversi). Ogni coppia va valutata didatticamente, non eliminata solo per somiglianza di modello.

## Ultimo ciclo editoriale

- Riscritti gli ultimi 8 quesiti di logica (brain-0390, brain-0392, brain-0395, brain-0396, brain-0397, brain-0398, brain-0399, brain-0400) su orari, sequenze, classificazione, sottrazione, deduzione, orientamento, ordine e raggruppamento.
- Le nuove consegne sono state confrontate con tutte le altre domande dell'area logica: nessuna collisione testuale. Ogni esercizio ha quattro opzioni distinte, risposta corretta inclusa e spiegazione.
- La coda editoriale CSV è stata rigenerata direttamente dalla banca effettiva: 0 ripetizioni testuali residue.

## Controlli e limiti

- Il lotto logica ha superato i controlli locali su unicità testuale, opzioni e risposta.
- L'unicità testuale non prova l'unicità semantica; resta necessaria una revisione pedagogica.
- Inglese e polacco richiedono revisione madrelingua.
- Il collaudo fisico sul Samsung Galaxy Tab non è stato eseguito.
- La CI sul commit `d34ee2725cbc95a2b2563a6bd871364d1f53f199` ha superato sia lo smoke test sia il gate editoriale/strutturale.

## Copertura aggiunta per backup e ripristino

- Lo smoke test verifica la generazione del file JSON con identificativo app e versione del formato.
- Verifica il ripristino di un backup valido e il recupero dei progressi principali.
- Verifica che JSON malformato e file oltre 1 MB non sovrascrivano i progressi già salvati.
- La copertura è eseguita in ambiente simulato; non dimostra ancora il comportamento di download/selezione file nel browser Android né il salvataggio persistente del dispositivo.
- Aggiunta anche una simulazione del Service Worker: installazione/precache della shell, fallback della navigazione quando la rete non è disponibile e mancata intercettazione di richieste cross-origin.
- CI sul commit `fe1a8de6d04e25cc4250b779ea37f7adc91c5dec`: entrambi i job sono terminati con esito `success`.

## Esperienza didattica e app

- Missioni da 8 domande, con durata indicativa 8–12 minuti.
- Progressione suggerita su tre livelli basata sui risultati osservati.
- Ripasso degli errori, area genitore e backup JSON.
- Supporto offline tramite service worker; la disponibilità effettiva va collaudata su dispositivo.
- Mascotte SVG illustrata non identificativa; nessuna foto personale è presente nell'albero corrente del branch.

## Verifiche ancora necessarie

1. Controllo di unicità semantica e revisione pedagogica dei 1.600 esercizi.
2. Revisione madrelingua di polacco e inglese.
3. Revisione didattica completa dei quattro mondi.
4. Collaudo fisico: installazione PWA, modalità aereo, riavvio, salvataggio, export e import del backup. La simulazione automatica offline non sostituisce questa prova.
5. CI della nuova copertura backup/restore da superare; revisione della pull request prima di qualsiasi pubblicazione.

La pubblicazione non è stata eseguita. La PR resta in draft e non è stata unita.


## Revisione delle spiegazioni — lotto inglese 1

- Revisionate e riscritte le spiegazioni dei primi 12 esercizi di vocabolario inglese (`en-0001`–`en-0012`).
- Le spiegazioni ora collegano la parola inglese a un significato concreto o a un contesto d'uso e mantengono esplicita la traduzione italiana.
- Le risposte corrette e le quattro opzioni sono state mantenute: il lotto interveniva sulle spiegazioni, non su quesiti o soluzioni.
- Questa è una revisione editoriale mirata, non una certificazione madrelingua né la revisione completa delle 400 spiegazioni inglesi.


## Revisione delle spiegazioni — lotto 2 (polacco e inglese)

- Revisionate 24 spiegazioni: `pl-0001`–`pl-0012` ed `en-0013`–`en-0024`.
- Polacco: le spiegazioni ora contestualizzano parole con `ó`, `rz` e `ch`; dove la regola è affidabile viene esplicitata (per esempio `rz` dopo `p` in «przyjaciel» e dopo `g` in «grzyb»), senza inventare regole generali per parole da memorizzare.
- Inglese: aggiunti significato, contesto d'uso o frase modello per lessico, rima, articolo e present simple.
- Le risposte corrette e le opzioni non sono state modificate.
- Verifica locale sull'intera banca: 400 record per area (1.600 totali), quattro opzioni distinte per record, risposta corretta presente e zero duplicati testuali secondo la normalizzazione del gate.
- Questo è un controllo editoriale mirato di 24 spiegazioni, non una revisione completa né una certificazione madrelingua.


## Revisione delle spiegazioni — lotto 3 (polacco, inglese e logica)

- Revisionate 36 spiegazioni: 12 polacche (`pl-0013`–`pl-0024`), 12 inglesi (`en-0025`–`en-0036`) e 12 di logica (`brain-0389`–`brain-0400`).
- Polacco: chiarite grafie e segni diacritici, parti del discorso e comprensione del testo con esempi brevi.
- Inglese: aggiunti modelli grammaticali, esempi d'uso e spiegazioni di lessico e routine.
- Logica: rese esplicite le strategie per inferenza, orari, classificazione, sequenze, sottrazione, relazioni spaziali e ordinamento.
- Non sono state modificate risposte corrette né opzioni.
- Verifica locale sull'intera banca: 400 record per area, 1.600 totali, zero collisioni testuali secondo la normalizzazione del gate e nessun record con opzioni duplicate, risposta corretta assente o spiegazione mancante.
- La revisione resta parziale e non sostituisce revisione madrelingua, audit semantico completo o collaudo sul tablet.


## Revisione spiegazioni — intervallo editoriale successivo e correzioni mirate

- Riscritte 36 spiegazioni: italiano (`it-0325`–`it-0333`), polacco (`pl-0340`–`pl-0348`), inglese (`en-0325`–`en-0333`) e logica (`brain-0325`–`brain-0333`).
- Differenziati due quesiti troppo simili nell'area logica: `brain-0326` ora verifica il riconoscimento di un mezzo di trasporto; `brain-0331` verifica una deduzione tra categorie.
- Differenziati tre quesiti italiani consecutivi di addizione: ora verificano moltiplicazione, sottrazione e lettura dell'ora.
- Corretto il perché di `it-0268`, che prima spiegava la funzione del fiore anziché quella delle radici; aggiornati anche i topic incoerenti di `en-0267` e `pl-0279`.
- Verifica strutturale ricalcolata sull'intera banca: 1.600 record (400 per area), zero collisioni testuali con la normalizzazione del gate, quattro opzioni distinte, risposta corretta inclusa e nessuna spiegazione vuota.
- La revisione è mirata e assistita; non equivale a revisione madrelingua né a certificazione pedagogica. Audit semantico completo, sicurezza/privacy e test fisico Galaxy Tab restano aperti.


## Correzione accessibilità delle missioni per profili nuovi

- Un controllo aggiuntivo ha rilevato argomenti con soli esercizi di livello 2 o 3: il filtro iniziale di livello 1 poteva lasciare vuota la missione pur mostrando l'argomento come disponibile.
- Corretto `startLesson`: se il livello consigliato non contiene esercizi, seleziona il livello disponibile più basso e mostra il livello effettivamente caricato.
- Esteso `scripts/qa.cjs` per segnalare ogni argomento senza almeno un esercizio giocabile.
- Esteso `scripts/smoke.cjs` per avviare tutti gli argomenti delle quattro aree con un profilo senza progressi, verificando che le domande corrispondano al livello mostrato.
- Verifica di sintassi JavaScript eseguita sui file app, banca, gate e smoke test: nessun errore di parsing. L'esecuzione CI sul commit aggiornato è ancora da confermare.


## Audit semantico mirato — ulteriore differenziazione

Un confronto delle consegne con similarità lessicale elevata ha evidenziato altri gruppi quasi identici. Sono stati sostituiti 14 quesiti con obiettivi più vari: italiano (punteggiatura dell'elenco e calcolo inverso dell'orario), polacco (sottrazione e uso del passato), inglese (plurale irregolare, pronomi, comprensione, scienze, rima e tempo verbale). Il controllo sull'intera banca conferma 1.600 record, zero duplicati testuali, quattro opzioni distinte e risposta corretta presente. La similarità automatica è uno strumento di triage, non una prova di unicità semantica; l'audit completo resta aperto.


## Revisione spiegazioni — lotto editoriale successivo

- Riscritte 36 spiegazioni: italiano (`it-0334`–`it-0342`), polacco (`pl-0349`–`pl-0357`), inglese (`en-0334`–`en-0342`) e logica (`brain-0334`–`brain-0342`).
- Corretto il razionale polacco di `pl-0353`: l'accordo dell'aggettivo è spiegato senza attribuire impropriamente un genere grammaticale al nome al plurale.
- Verifica strutturale locale sull'intera banca: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo, sicurezza/privacy e collaudo fisico Galaxy Tab restano aperti.


## Revisioni spiegazioni — lotti successivi

- 36 spiegazioni aggiornate: italiano (`it-0334`–`it-0342`), polacco (`pl-0349`–`pl-0357`), inglese (`en-0334`–`en-0342`) e logica (`brain-0334`–`brain-0342`).
- 36 spiegazioni aggiornate: italiano (`it-0343`–`it-0351`), polacco (`pl-0358`–`pl-0366`), inglese (`en-0343`–`en-0351`) e logica (`brain-0343`–`brain-0351`).
- 36 spiegazioni aggiornate: italiano (`it-0352`–`it-0360`), polacco (`pl-0367`–`pl-0375`), inglese (`en-0352`–`en-0360`) e logica (`brain-0352`–`brain-0360`).
- 36 spiegazioni aggiornate: italiano (`it-0361`–`it-0369`), polacco (`pl-0376`–`pl-0384`), inglese (`en-0361`–`en-0369`) e logica (`brain-0361`–`brain-0369`).
- Corrette formulazioni/obiettivi ripetitivi e variate ulteriori 18 consegne tra i quattro ambiti; il totale delle sostituzioni semantiche mirate in questa sessione è 32 (conteggio delle modifiche, non certificazione di unicità assoluta).
- Controllo strutturale: 1.600 record, 400 per area, zero duplicati testuali, quattro opzioni distinte e risposta corretta presente.
- Revisione madrelingua, audit semantico completo, sicurezza/privacy e test fisico restano aperti.


## Revisione finale degli intervalli disponibili e correzioni residue

- Riscritte altre 36 spiegazioni: `it-0370`–`it-0378`, `pl-0385`–`pl-0393`, `en-0370`–`en-0378`, `brain-0370`–`brain-0378`.
- Riscritte altre 88 spiegazioni, 22 per area: `it-0379`–`it-0400`, `pl-0379`–`pl-0400`, `en-0379`–`en-0400`, `brain-0379`–`brain-0400`.
- Corrette quattro spiegazioni italiane che contenevano calcoli estranei alla domanda (`it-0381`, `it-0385`, `it-0389`, `it-0393`).
- Chiarita la domanda italiana sui guanti (`it-0396`), sostituita una consegna polacca duplicata (`pl-0395`) e variato un quesito inglese sul plurale (`en-0386`).
- Nel proseguimento corrente sono state riscritte 304 spiegazioni (conteggio delle modifiche, non di ID unici nella cronologia) e differenziati/corretti 49 quesiti.
- Verifica strutturale sull'intera banca: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte, risposta corretta presente e spiegazioni non vuote.
- Revisione madrelingua, audit semantico completo, sicurezza/privacy e collaudo fisico Galaxy Tab restano aperti.


## Smoke test ampliato — biblioteca multilingue

- `scripts/smoke.cjs` ora verifica che la biblioteca mostri tutte le sei storie, apre ciascuna storia, seleziona la risposta corretta a ogni domanda del quiz, completa la storia e controlla che il progresso venga salvato.
- Il controllo copre le storie in italiano, polacco e inglese. La disponibilità e la qualità delle voci TTS restano da verificare su browser/Android reali.
- La nuova versione dello smoke test è stata sottoposta a controllo di sintassi; l'esecuzione CI sul commit che la contiene è in attesa di conferma.


## Privacy backup — PIN locale escluso dall'esportazione

- L'esportazione JSON non include più il PIN dell'Area genitore.
- Quando si importa un backup privo del PIN, l'app conserva quello già impostato sul dispositivo. I backup precedenti che contengono il campo PIN restano importabili per compatibilità.
- Lo smoke test verifica che il PIN non compaia nel backup, che un vecchio backup con PIN venga importato e che un backup nuovo senza PIN preservi il PIN locale.
- Limite residuo: il PIN resta memorizzato in chiaro nel localStorage del browser. È un blocco di interfaccia per uso familiare, non una barriera di sicurezza contro accesso tecnico al dispositivo.


## PWA install metadata

- Il manifest dichiara l'icona SVG scalabile nelle dimensioni 192×192 e 512×512; il gate controlla la presenza di entrambe le dimensioni dichiarate e del file icona.
- Questo controllo verifica il manifest, non dimostra l'effettiva installabilità su Android/Chrome. L'installazione e la resa dell'icona devono essere confermate sul Samsung Galaxy Tab reale.


## Ultimo controllo incrociato domanda–spiegazione

- Una seconda scansione lessicale e dei calcoli ha individuato altri 13 razionali non pertinenti o disallineati: `it-0259`, `it-0293`, `pl-0134`, `en-0372`, `en-0375`, `en-0377`, `en-0383`, `en-0387`. Tutti corretti e ricontrollati rispetto alla consegna e alla risposta.
- Il controllo strutturale completo conferma 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte, risposta corretta inclusa e nessuna spiegazione vuota.
- In questa continuazione: 317 modifiche alle spiegazioni (conteggio operazioni, incluse correzioni ripetute) e 52 quesiti differenziati/corretti. Non è una certificazione madrelingua o pedagogica.
- La CI sul commit che include le correzioni è in esecuzione; non attribuire esito finché entrambi i job non sono terminati.


## Ultime tre differenziazioni semantiche

Sostituiti altri tre quesiti troppo simili: `it-0323` (aggettivo su strada larga), `brain-0371` (problema di confronto tra quantità) e `brain-0283` (sequenza alfabetica). Il totale aggiornato delle domande differenziate/corrette in questa continuazione è 52. Il controllo strutturale continua a confermare 1.600 record e zero duplicati testuali.


## Esito CI verificato

- Run GitHub Actions `48666175588` sul commit `3d3afdde7c2accd9e62363f4e424cd4160af9861`: `completed / success`.
- Job `Editorial and structural release gate`: success.
- Job `App startup and gameplay smoke test`: success.
- La PR #1 resta draft e non unita. Nessun deploy o collaudo fisico Galaxy Tab è stato eseguito.


## Verifica conclusiva della banca e CI aggiornata

- Audit strutturale finale: quattro aree con 400 record ciascuna; ID completi da 0001 a 0400; 1.600 record totali; nessun campo obbligatorio mancante; livelli 1–3; quattro opzioni distinte; risposta corretta presente; zero duplicati testuali dopo normalizzazione.
- GitHub Actions run `48666353894` sul commit `938b34b791d93e67ea04aa6d21c6d8c32a850438`: entrambi i job completati con successo (`App startup and gameplay smoke test` e `Editorial and structural release gate`).
- L'audit semantico completo e la revisione da madrelingua non sono certificati. I test su TalkBack, Android reale e Samsung Galaxy Tab restano manuali e non eseguiti.


## Nota privacy sulla cronologia Git

La foto personale precedentemente caricata non è presente nel branch corrente; l'app usa una mascotte SVG generica. La cronologia Git non è stata riscritta: se il repository è pubblico, una versione precedente della foto potrebbe restare raggiungibile nei vecchi commit. Non è stato eseguito un force-push o un filtro della cronologia perché è un'operazione distruttiva che richiede decisione esplicita del proprietario. Questo punto resta aperto prima di qualsiasi rilascio pubblico.


## Rettifica del conteggio delle spiegazioni

Il conteggio aggiornato include anche cinque correzioni aggiuntive individuate dal controllo incrociato: `it-0281`, `it-0309`, `brain-0346`, `brain-0353` e `brain-0357`. Totale aggiornato: 317 operazioni di revisione delle spiegazioni (non 317 ID unici), 13 correzioni finali di spiegazioni disallineate e 52 quesiti differenziati/corretti.


## Rettifica riproducibile dei gruppi candidati di logica — 11 dicembre 2026

La scansione è stata ripetuta direttamente su `bank.js` con questo criterio: normalizzazione NFKC/minuscole/spazi; sostituzione dei numeri nella sola consegna con `#`; raggruppamento per modello della consegna e risposta corretta esatta. Il risultato riproducibile è **42 gruppi su 102 record**, non 109. Il conteggio precedente di 109 non è riproducibile con questo criterio e viene rettificato.

| Famiglia di consegna | Gruppi | Record candidati |
|---|---:|---:|
| Sequenze numeriche | 18 | 38 |
| Sottrazioni | 8 | 29 |
| Addizioni | 8 | 16 |
| Moltiplicazioni in gruppi di oggetti | 8 | 19 |
| **Totale** | **42** | **102** |

Il controllo è ora riproducibile con `node scripts/audit-logic-candidates.cjs` ed è eseguito in GitHub Actions come report non bloccante. Non elimina né modifica esercizi: numeri diversi possono richiedere calcoli diversi e costituire pratica intenzionale. La revisione pedagogica deve valutare se ciascuna variante consolida un'abilità necessaria o ripete inutilmente lo stesso obiettivo.


## Controllo lessicale e aritmetico automatizzato — 11 dicembre 2026

È stato aggiunto `scripts/audit-content-consistency.cjs` alla pipeline. Il controllo esamina consegne, risposte, opzioni e spiegazioni dei 400 record polacchi e dei 400 inglesi per un insieme dichiarato di marcatori incrociati; inoltre ricontrolla i calcoli aritmetici, i problemi di gruppi uguali e le sequenze numeriche riconoscibili nell'area logica.

- Polacco: 400 record esaminati; zero marcatori italiani del dizionario di controllo.
- Inglese: 400 record esaminati; zero marcatori polacchi del dizionario di controllo.
- Calcoli riconosciuti: zero discrepanze.

È un filtro di regressione limitato a regole e pattern espliciti. Non certifica grammatica, collocazioni, naturalezza, comprensione o qualità madrelingua e non sostituisce una revisione umana indipendente.
