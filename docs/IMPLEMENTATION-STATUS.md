## Ultimo stato CI — 11 dicembre 2026, 09:41 CET

- Gate editoriale/strutturale e smoke test sul commit corrente: PASS nei run 48756346896 e 48756355945.
- La nuova build Android sul commit con TCG software abilitato è il run 48756318622; all'ultimo controllo lo step Gradle assembleDebug era in esecuzione. Artefatto non ancora disponibile.
- Il precedente run 48754201480 è terminato con FAIL nell'emulatore, prima di installare l'app. I log hanno individuato la causa: l'emulatore QEMU si arrestava perché il runner Linux non disponeva di accelerazione hardware e la modalità TCG non era stata abilitata. La correzione è stata applicata, ma deve ancora essere confermata dal nuovo run.
- Ultima banca: 1.600 esercizi; 10 sequenze diversificate con ID invariati. Coda semantica: 106 candidati in 8 famiglie, con conteggi per cluster riallineati al numero effettivo di righe.
- Non installare il vecchio APK come versione aggiornata del lotto più recente; attendere il nuovo artefatto Android, quindi eseguire le prove fisiche sul tablet.

---

## Diagnosi emulatore e correzione CI — 11 dicembre 2026

- Analizzati i log del run Android 48754201480: il runner Linux disattivava l'accelerazione hardware e l'emulatore terminava con l'errore esplicito che la CPU software TCG non era abilitata. Per questo ADB non vedeva mai emulator-5554; non era un crash dell'app.
- Corretto il workflow Android nel commit d4ad54af40c622f530ae540c0cc2899a03009f2b: abilitata la variabile ANDROID_I_WANT_MY_TCG=yes, aumentato il boot timeout a 900 secondi e il timeout dello step a 25 minuti. È partita una nuova esecuzione per verificare la correzione.
- La build APK precedente aveva comunque compilato e caricato il pacchetto; il test emulator era fallito prima dell'installazione dell'app.
- Il lotto contenuti più recente ha superato smoke test e gate editoriale/strutturale; queue CSV verificata a 106 candidati in 8 famiglie, cluster_size ricalcolati.
- Non dichiarare PASS emulatore finché il nuovo run non conclude. Il collaudo fisico Galaxy Tab resta necessario.

---

## Ciclo successivo — 11 dicembre 2026

- **Diversificazione:** riscritti 10 esercizi della famiglia delle sequenze numeriche, mantenendo gli ID: brain-0054, brain-0055, brain-0056, brain-0058, brain-0059, brain-0060, brain-0061, brain-0062, brain-0063 e brain-0065. Le regole ora includono incrementi alternati, conteggio decrescente, quadrati, raddoppio, differenze progressive, successione additiva e sottrazioni con quantità crescenti.
- **Controlli del lotto:** ricontrollate manualmente regole, risposte e quattro opzioni. Il record brain-0058 è stato ulteriormente cambiato in una progressione a salti alternati per evitare un altro esempio di semplice incremento costante.
- **Coda semantica:** CSV corrente = **106 candidati in 8 famiglie**. Il cluster delle sequenze scende da 42 a 32. È stata corretta anche una discrepanza nei campi cluster_size del CSV: ora riflettono il numero effettivo di record per famiglia. Candidati non equivalgono a duplicati accertati.
- **Quality gate:** i run successivi al fix della regex sono PASS (48755247315 e 48755235728). I nuovi controlli attivati dalle modifiche a bank.js sono da completare.
- **APK:** la build precedente (run 48754201480) resta scaricabile ma contiene la banca precedente a questo lotto. È partita una nuova build automatica a seguito della modifica di bank.js; usare solo il suo artefatto quando risulta completato.
- **Emulatore:** il run precedente continua a mostrare lo step di installazione/avvio in corso, senza log disponibili e senza conclusione. Non viene dichiarato PASS. Il nuovo workflow servirà anche a verificare se il problema è transitorio.
- **Limiti invariati:** revisione madrelingua PL/EN, revisione pedagogica indipendente, audit semantico completo, test fisico Galaxy Tab, PIN nativo/Keystore e APK release/AAB firmato restano da completare.

---

## Ricontrollo pre-installazione — 11 dicembre 2026, 09:36 CET

- Rivista la configurazione Capacitor e la procedura di staging: l'APK include i file web locali (HTML, CSS, banca, storie, service worker e icone). Il primo avvio dei contenuti inclusi non dovrebbe richiedere Internet; TTS può dipendere dalle voci installate o dalla rete.
- Corretta la guida Galaxy Tab per distinguere APK Capacitor e PWA Chrome, chiarendo backup preventivo, firma debug e test offline.
- Corretto un difetto nel gate editoriale: il controllo delle parole straniere nelle spiegazioni di logica usava due backslash prima della b invece dei confini di parola regex; il controllo non intercettava i termini. La regex è stata corretta nel commit 30e99c3454d67c4b374f5ca257aedfb727bcb364.
- Quality gate e smoke test sul commit della correzione: run 48755247315 e 48755235728, entrambi i job PASS.
- APK di prova invariato: run 48754201480, commit contenuti d200f12f913ceadd41211134e1e2d730cdd8d0e2, artefatto 4.332.101 byte. Build Gradle e upload PASS; emulatore ancora in corso, nessun PASS emulatore dichiarato.
- Coda semantica corrente: 116 candidati in 8 famiglie; non sono duplicati confermati.
- Restano aperti: revisione madrelingua PL/EN, revisione pedagogica e semantica completa, test fisico Galaxy Tab, autenticazione nativa e release firmata/AAB.
- La foto non è un blocco per la prova, come confermato dall'utente.

---

## Stato aggiornato del ciclo — 11 dicembre 2026, 10:28 CET

- **Contenuti:** altri 10 esercizi sono stati riscritti negli ultimi due lotti, mantenendo gli ID `brain-0233`, `brain-0235`, `brain-0237`, `brain-0239`, `brain-0241`, `brain-0206`, `brain-0208`, `brain-0210`, `brain-0212`, `brain-0214`. Sono state alternate divisione, moltiplicazione, distribuzione su scaffali/tavoli, misure e problemi a gruppi; soluzioni, distrattori e spiegazioni sono stati controllati.
- **Coda semantica:** CSV corrente = **116 candidati in 8 famiglie**. Sono pattern da sottoporre a revisione, non duplicati accertati. ID e progressi sono preservati.
- **Quality gate:** i run `48754010794` e `48754003397` sul commit `4591714dd56445cf2e19abcf77fccc02c150f167` sono PASS. La nuova verifica dopo i due lotti è in esecuzione (run `48754201499`, `48754206723`, `48754213756`).
- **Android:** il run `48748247658` ha compilato e caricato APK (4.331.797 byte), ma l'emulatore non è mai apparso in ADB (`emulator-5554` non trovato; timeout di boot). Ho esteso il tempo di avvio a 600 secondi e il timeout dello step a 20 minuti. È in corso una build con questa modifica (`48754079931`) e una nuova build che include anche gli ultimi contenuti (`48754201480`).
- **Installazione:** nessuna prova fisica su Galaxy Tab è stata eseguita da qui. L'APK debug è installabile per sideload solo dopo aver scaricato l'artefatto del run più recente e verificato che sia stato caricato; non è una release firmata.
- **Autenticazione parentale:** PIN ancora gestito in JavaScript/localStorage; Android Keystore/BiometricPrompt non è implementato. Non usare il PIN client-side per proteggere dati sensibili.
- **Fotografia:** l'utente ha confermato che la fotografia non costituisce un problema e che non richiede ulteriori interventi. Non è più considerata un blocco del ciclo o della prova sul tablet.

---

## Diversificazione aggiuntiva — 11 dicembre 2026

- Riscritti altri cinque esercizi della famiglia dei gruppi uguali, mantenendo gli ID `brain-0223`, `brain-0225`, `brain-0227`, `brain-0229` e `brain-0231`. Le nuove richieste coprono divisione equa, ripartizione, numero di gruppi, confronto tra prodotti commutati e ragionamento su righe coperte.
- La coda semantica passa da 131 a **126 candidati in 8 famiglie**. Il gate di revisione coda sul commit `2e57f1ac784e4c1ab27ec5fa412946864c46ea4c` è PASS; entrambi i job quality sono PASS.
- La riduzione dei candidati non dimostra che gli esercizi rimanenti siano duplicati o distinti semanticamente: resta necessaria la revisione umana indipendente.

## Verifica operativa più recente — 11 dicembre 2026

Questa sezione prevale sui riepiloghi storici più sotto quando conteggi o stato CI differiscono.

- **Banca:** il gate `48747278418` sul commit `1ea9c9dfe1e78c767b6305b14e78d1646e274d1e` è PASS su entrambi i job: controllo editoriale/strutturale e smoke test di avvio/gioco. Il gate controlla struttura, unicità testuale, opzioni/risposte e controlli linguistici/aritmetici automatici; non certifica unicità semantica o revisione madrelingua.
- **Coda semantica:** il CSV corrente contiene 131 record in 8 famiglie. Sono candidati da valutare, non duplicati confermati. Quindici riscritture sono documentate in tre lotti; gli ID sono stati conservati.
- **Emulatore:** il run `48745168330` ha compilato correttamente l'APK, ma il test emulatore è fallito per mancato avvio del dispositivo virtuale (`emulator-5554` assente e timeout di boot). Non è un errore Gradle o di compilazione.
- **Build debug successiva:** il run `48746761316` ha compilato e caricato `verdes-world-android-debug` (4.331.594 byte; scadenza 25 dicembre 2026). All'ultima lettura, lo step di installazione/avvio in emulatore era ancora in corso: non registrare PASS finché il run non termina con esito positivo.
- **Sicurezza:** il PIN resta nel livello JavaScript/localStorage; Android Keystore/BiometricPrompt non è implementato. Nessuna release firmata/AAB o prova su Galaxy Tab è attestata.
- **Privacy:** repository ancora pubblico; la rimozione dal tree corrente non elimina i blob storici raggiungibili tramite vecchi SHA. La purga server-side resta da completare con l'intervento dell'amministratore del repository e GitHub Support.

# Stato operativo — aggiornamento 11 dicembre 2026

## Ultimo ciclo verificato
- Cronologia: branch di lavoro ricostruito su `main` con snapshot corrente; il diff è ora un solo commit ahead. Il repository è tuttora pubblico e i vecchi file raster sono ancora leggibili usando i vecchi SHA dei commit: la bonifica server-side non è completa. Consultare `FORENSIC-HISTORY-REWRITE-2026-12-11.md`.
- Riferimenti enumerati: due branch, nessun tag, PR #1 head/merge refs. I tree correnti di main, branch e merge ref non contengono file raster.
- Area logica: creato `SEMANTIC-REVIEW-QUEUE.csv`; dopo la prima sostituzione di 8 problemi ripetitivi restano 146 candidati in 8 famiglie di template numerici. Non sono duplicati confermati.
- Revisione PL/EN: creato `PL-EN-EDITORIAL-REVIEW.csv` con tutti gli 800 record.
- Revisione pedagogica: creato `PEDAGOGICAL-REVIEW-1600.csv` con tutti i 1.600 record.
- Sicurezza: documentato che il PIN client-side non può fornire autenticazione forte. Per protezione reale offline è necessario un componente Android nativo con Android Keystore/BiometricPrompt o un'altra architettura fidata.
- Android: aggiunti wrapper Capacitor 9 e workflow CI per APK debug. APK debug generato con successo sul commit `c95d660` (run Actions `48742486336`, artefatto `verdes-world-android-debug`, circa 4,3 MB, retention 14 giorni); workflow ora include anche installazione/avvio in emulatore Android API 35. È un pacchetto di test, non firmato per distribuzione. Nessun AAB o collaudo fisico eseguito. Nessun APK release firmato, AAB o collaudo fisico eseguito.

## Gate ancora aperti
1. Rendere temporaneamente privato il repository e richiedere a GitHub Support la purga dei due blob storici; verificare che i vecchi URL non siano più recuperabili.
2. Ottenere revisione effettiva da revisori indipendenti PL/EN e pedagogici; i CSV sono strumenti di lavoro, non certificazioni.
3. Valutare i 146 candidati e sostituire le varianti non didatticamente distinte, mantenendo compatibilità dei progressi.
4. Sviluppare l'autenticazione nativa e cifratura locale se il requisito di sicurezza reale resta obbligatorio.
5. Generare, firmare e installare il pacchetto Android; completare test Galaxy Tab, TalkBack, voci offline, backup/ripristino.

---

## Conteggio cumulativo corretto — aggiornamento al 47° ciclo

Ricalcolo per ID: **1.600 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; **1.668 operazioni** complessive includono 68 revisioni ripetute. Copertura delle spiegazioni: 100% degli ID. Questo non certifica la correttezza madrelingua né la validazione pedagogica completa.

## Revisione spiegazioni — lotto 47: copertura completata

Aggiornate le ultime 31 spiegazioni: italiano (it-0388–it-0396 e it-0398–it-0400), inglese (en-0388–en-0400) e logica (brain-0379–brain-0384). I 400 ID polacchi erano già coperti. Verifica locale completa: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota. Revisione madrelingua e validazione pedagogica indipendente restano necessarie.

## Conteggio cumulativo corretto — aggiornamento al 46° ciclo

Ricalcolo per ID: **1.569 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; **1.637 operazioni** complessive includono 68 revisioni su ID già trattati. Restano 31 spiegazioni non ancora revisionate almeno una volta.

## Revisione spiegazioni — lotto 46

Aggiornate 34 spiegazioni (it-0379–it-0387, pl-0394–pl-0400, en-0379–en-0387, brain-0385–brain-0393). Differenziati tre quesiti inglesi e due logici. Verifica locale: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.

## Conteggio cumulativo corretto — ricalcolo per ID al 45° ciclo

Le somme precedenti sovrastimavano il numero di spiegazioni revisionate perché includevano modifiche alle sole domande e contavano in modo impreciso le ripetizioni. Il conteggio corretto è **1.540 ID distinti**, **1.603 operazioni** di aggiornamento e 63 revisioni ripetute; restano 60 spiegazioni da revisionare almeno una volta.

## Conteggio cumulativo corretto — aggiornamento al 45° ciclo

Ricalcolo per ID: **1.555 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; **1.639 operazioni** complessive includono 84 revisioni su ID già trattati. Questo è il conteggio autorevole corrente.

## Revisione spiegazioni — lotto 45

Aggiornate 36 spiegazioni, nove per area (it-0370–it-0378, pl-0385–pl-0393, en-0370–en-0378, brain-0376–brain-0384). Variati otto quesiti inglesi di spelling e differenziati ulteriori esercizi polacchi e logici. Verifica locale: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.

## Conteggio cumulativo corretto — aggiornamento al 44° ciclo

Ricalcolo per ID: **1.519 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; **1.603 operazioni** complessive includono 84 revisioni su ID già trattati. Questo è il conteggio autorevole corrente.

## Revisione spiegazioni — lotto 44

Aggiornate 36 spiegazioni, nove per area (it-0361–it-0369, pl-0376–pl-0384, en-0361–en-0369, brain-0367–brain-0375). Variati otto quesiti inglesi consecutivi di spelling e corrette spiegazioni italiane disallineate. Verifica locale: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.

## Conteggio cumulativo corretto — aggiornamento al 43° ciclo

Ricalcolo per ID: **1.483 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; **1.567 operazioni** complessive includono 84 revisioni su ID già trattati. Questo è il conteggio autorevole corrente.

## Revisione spiegazioni — lotto 43

Aggiornate 36 spiegazioni, nove per area (it-0352–it-0360, pl-0367–pl-0375, en-0352–en-0360, brain-0358–brain-0366). Variati cinque quesiti inglesi di spelling e diversificati nove quesiti logici di sequenza. Verifica locale: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.

## Conteggio cumulativo corretto — aggiornamento al 42° ciclo

Ricalcolo per ID: **1.447 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; **1.522 operazioni** complessive includono 75 revisioni su ID già trattati. Questo è il conteggio autorevole corrente.

## Revisione spiegazioni — lotto 42

Aggiornate 36 spiegazioni, nove per area (it-0343–it-0351, pl-0358–pl-0366, en-0343–en-0351, brain-0349–brain-0357). Corrette alcune spiegazioni disallineate da revisioni delle domande e differenziati ulteriori quesiti ripetitivi. Verifica locale: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.

## Conteggio cumulativo corretto — aggiornamento al 41° ciclo

Ricalcolo per ID: **1.410 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; **1.485 operazioni** complessive includono 75 revisioni su ID già trattati. Questo è il conteggio autorevole corrente.

## Revisione spiegazioni — lotto 41

Aggiornate 36 spiegazioni, nove per area (it-0334–it-0342, pl-0349–pl-0357, en-0334–en-0342, brain-0340–brain-0348). Altri nove quesiti italiani della serie «mele + 7» sono stati sostituiti con obiettivi differenti; nove quesiti logici basati su sequenze sono stati diversificati con attività di ragionamento e matematica applicata. Verifica locale: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.

## Conteggio cumulativo corretto — aggiornamento al 40° ciclo

Ricalcolo per ID: **1.365 esercizi distinti** hanno ricevuto almeno una revisione delle spiegazioni; **1.431 operazioni** complessive includono 66 revisioni su ID già trattati. Questo è il conteggio autorevole corrente.

## Revisione spiegazioni — lotto 40

Aggiornate 36 spiegazioni, nove per area (it-0325–it-0333, pl-0340–pl-0348, en-0325–en-0333, brain-0331–brain-0339). Altri sei quesiti italiani del modello ripetuto «mele + 7» sono stati sostituiti con obiettivi diversi; nove quesiti di logica basati su sequenze sono stati diversificati con attività di ragionamento e matematica applicata. Verifica locale: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.

## Conteggio cumulativo corretto — riferimento autorevole

Alcune note cumulative precedenti contenevano somme sovrastimate. Il ricalcolo per ID al trentanovesimo ciclo dà **1.323 esercizi distinti** con almeno una revisione delle spiegazioni e **1.377 operazioni** complessive, incluse 54 revisioni su ID già trattati. Questo è il conteggio autorevole corrente.

## Audit semantico dei modelli ripetitivi — primo intervento

L'analisi per similarità ha evidenziato famiglie di consegne con struttura ripetuta, soprattutto sequenze numeriche e problemi aritmetici dell'area logica. Nove esercizi (brain-0002–brain-0011, escluso brain-0008) sono stati sostituiti con attività diverse di calcolo a due passaggi, geometria, raggruppamento, ordinamento, confronto, pattern, metà, deduzione e posizione spaziale. L'audit semantico completo resta aperto.

## Revisione spiegazioni — lotto 39

Aggiornate 36 spiegazioni nelle quattro aree (9 per area, ID it-0316–it-0324, pl-0331–pl-0339, en-0316–en-0324, brain-0316–brain-0324). Verifica strutturale locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.

## Revisione spiegazioni — lotto 38 e conteggio cumulativo

Sono state aggiornate 36 spiegazioni: italiano (`it-0307`–`it-0315`), polacco (`pl-0322`–`pl-0330`), inglese (`en-0307`–`en-0315`) e logica (`brain-0307`–`brain-0315`). Sono stati differenziati esercizi ripetitivi di aritmetica e spelling. Conteggio per ID: 1.359 record distinti revisionati almeno una volta, a fronte di 1.416 operazioni complessive (45 revisioni ripetute). Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. Revisione madrelingua e pedagogica completa ancora da eseguire.

## Revisione spiegazioni — lotto 37 e conteggio cumulativo

Sono state aggiornate 36 spiegazioni: italiano (`it-0298`–`it-0306`), polacco (`pl-0313`–`pl-0321`), inglese (`en-0298`–`en-0306`) e logica (`brain-0298`–`brain-0306`). Sono state corrette consegne ambigue, differenziati quesiti ripetitivi e resi più coerenti i distrattori. Conteggio per ID: 1.323 record distinti revisionati almeno una volta, a fronte di 1.380 operazioni complessive (45 revisioni ripetute). Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. Revisione madrelingua e pedagogica completa ancora da eseguire.

## Revisione spiegazioni — lotto 36 e conteggio cumulativo

Sono state aggiornate 36 spiegazioni: italiano (`it-0289`–`it-0297`), polacco (`pl-0304`–`pl-0312`), inglese (`en-0289`–`en-0297`) e logica (`brain-0289`–`brain-0297`). Sono state migliorate le opzioni di coniugazione e differenziati alcuni quesiti ripetitivi. Conteggio per ID: 1.287 record distinti revisionati almeno una volta, a fronte di 1.344 operazioni complessive (45 revisioni ripetute). Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. Revisione madrelingua e pedagogica completa ancora da eseguire.

## Revisione spiegazioni — lotto 35 e conteggio cumulativo

Sono state aggiornate 36 spiegazioni: italiano (`it-0280`–`it-0288`), polacco (`pl-0295`–`pl-0303`), inglese (`en-0280`–`en-0288`) e logica (`brain-0280`–`brain-0288`). Sono state corrette alcune consegne e opzioni ambigue e variati obiettivi ripetitivi. Conteggio per ID: 1.251 record distinti revisionati almeno una volta, a fronte di 1.308 operazioni complessive (45 revisioni ripetute). Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. Revisione madrelingua e pedagogica completa ancora da eseguire.

## Revisione spiegazioni — lotto 34 e conteggio cumulativo

Sono state aggiornate 36 spiegazioni: italiano (`it-0271`–`it-0279`), polacco (`pl-0286`–`pl-0294`), inglese (`en-0271`–`en-0279`) e logica (`brain-0271`–`brain-0279`). Tre problemi logici seriali sono stati sostituiti con obiettivi più variati; alcuni quesiti polacchi sono stati differenziati semanticamente. Conteggio per ID: 1.179 record distinti revisionati almeno una volta, a fronte di 1.236 operazioni complessive (45 revisioni ripetute). Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. Revisione madrelingua e pedagogica completa ancora da eseguire.

## Revisione spiegazioni — lotto 33 e conteggio cumulativo

Sono state aggiornate 36 spiegazioni: italiano (`it-0262`–`it-0270`), polacco (`pl-0277`–`pl-0285`), inglese (`en-0262`–`en-0270`) e logica (`brain-0262`–`brain-0270`). Il blocco logico è stato differenziato con nove obiettivi variati invece di ripetere il modello sacchetti/divisione. Conteggio per ID: 1.107 record distinti revisionati almeno una volta, a fronte di 1.164 operazioni complessive (45 revisioni ripetute). Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. Revisione madrelingua e pedagogica completa ancora da eseguire.

## Revisione spiegazioni — lotto 32 e conteggio cumulativo

Sono state aggiornate 36 spiegazioni: italiano (`it-0253`–`it-0261`), polacco (`pl-0268`–`pl-0276`), inglese (`en-0253`–`en-0261`) e logica (`brain-0253`–`brain-0261`). Sei quesiti sono stati differenziati dopo audit semantico. Conteggio per ID: 1.071 record distinti revisionati almeno una volta, a fronte di 1.128 operazioni complessive (45 revisioni ripetute). Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. Revisione madrelingua e pedagogica completa ancora da eseguire.

## Revisione spiegazioni — lotto 31 e conteggio cumulativo

Sono state aggiornate 36 spiegazioni: italiano (`it-0244`–`it-0252`), polacco (`pl-0259`–`pl-0267`), inglese (`en-0244`–`en-0252`) e logica (`brain-0244`–`brain-0252`). Due quesiti sono stati differenziati dopo audit semantico. Conteggio per ID: 1.035 record distinti revisionati almeno una volta, a fronte di 1.092 operazioni complessive (45 revisioni ripetute). Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. Revisione madrelingua e pedagogica completa ancora da eseguire.

## Revisione spiegazioni — lotto 30 e conteggio cumulativo

Sono state aggiornate 36 spiegazioni: italiano (`it-0235`–`it-0243`), polacco (`pl-0250`–`pl-0258`), inglese (`en-0235`–`en-0243`) e logica (`brain-0235`–`brain-0243`). Cinque quesiti sono stati differenziati dopo audit semantico. Conteggio per ID: 999 record distinti revisionati almeno una volta, a fronte di 1.056 operazioni complessive (45 revisioni ripetute). Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. Revisione madrelingua e pedagogica completa ancora da eseguire.

## Revisione spiegazioni — lotto 29 e conteggio cumulativo

Sono state aggiornate 36 spiegazioni: italiano (`it-0226`–`it-0234`), polacco (`pl-0241`–`pl-0249`), inglese (`en-0226`–`en-0234`) e logica (`brain-0226`–`brain-0234`). Un quesito polacco ripetitivo sulla miscelazione dei colori è stato sostituito con un esercizio sugli animali. Conteggio per ID: 963 record distinti revisionati almeno una volta, a fronte di 1.008 operazioni complessive (45 revisioni ripetute). Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. Revisione madrelingua e pedagogica completa ancora da eseguire.

## Revisione spiegazioni — lotto 28 e conteggio cumulativo

Sono state aggiornate 36 spiegazioni: italiano (`it-0217`–`it-0225`), polacco (`pl-0232`–`pl-0240`), inglese (`en-0217`–`en-0225`) e logica (`brain-0217`–`brain-0225`). Tre quesiti sono stati differenziati dopo audit semantico. Conteggio per ID: 927 record distinti revisionati almeno una volta, a fronte di 972 operazioni complessive (45 revisioni ripetute). Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. Revisione madrelingua e pedagogica completa ancora da eseguire.

## Revisione spiegazioni — lotto 27 e conteggio cumulativo

Sono state aggiornate 36 spiegazioni: italiano (`it-0208`–`it-0216`), polacco (`pl-0223`–`pl-0231`), inglese (`en-0208`–`en-0216`) e logica (`brain-0208`–`brain-0216`). Tre quesiti sono stati differenziati dopo audit semantico. Conteggio per ID: 891 record distinti revisionati almeno una volta, a fronte di 936 operazioni complessive (45 revisioni ripetute). Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. Revisione madrelingua e pedagogica completa ancora da eseguire.

## Revisione spiegazioni — lotto 26 e conteggio cumulativo

Sono state aggiornate 36 spiegazioni: italiano (`it-0199`–`it-0207`), polacco (`pl-0214`–`pl-0222`), inglese (`en-0199`–`en-0207`) e logica (`brain-0199`–`brain-0207`). Sei quesiti sono stati differenziati dopo audit semantico. Conteggio per ID: 855 record distinti revisionati almeno una volta, a fronte di 900 operazioni complessive (45 revisioni ripetute). Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. Revisione madrelingua e pedagogica completa ancora da eseguire.

## Revisione spiegazioni — lotto 25 e conteggio cumulativo

Sono state aggiornate 36 spiegazioni: italiano (`it-0190`–`it-0198`), polacco (`pl-0205`–`pl-0213`), inglese (`en-0190`–`en-0198`) e logica (`brain-0190`–`brain-0198`). Otto quesiti sono stati corretti dopo audit semantico. Conteggio per ID: 819 record distinti revisionati almeno una volta, a fronte di 864 operazioni complessive (45 revisioni ripetute). Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. Revisione madrelingua e pedagogica completa ancora da eseguire.

## Accessibilità e privacy — controllo incrementale

- Aggiunte etichette esplicite ai campi PIN, testo alternativo coerente per la mascotte illustrata e annunci live per domanda, feedback e risultato.
- Il gate automatico ora verifica il supporto a `prefers-reduced-motion`, indicatori di focus da tastiera e le etichette/annunci principali.
- Il tema aveva già una regola di riduzione delle animazioni e uno stile `:focus-visible`; ora questi requisiti sono anche controllati dalla CI.
- Limite di sicurezza da non sottovalutare: il PIN resta conservato in chiaro nello stato locale del browser, ma l'esportazione JSON lo esclude e l'importazione non può sovrascrivere il PIN già configurato. È una barriera dell'interfaccia, non un'autenticazione sicura né una protezione contro chi può usare gli strumenti del browser.
- La mascotte è generica; la foto personale può comunque essere presente nella cronologia Git precedente. Non pubblicare il repository senza una decisione consapevole su tale cronologia.

## Revisione spiegazioni — lotto 24 e conteggio cumulativo

Sono state aggiornate 36 spiegazioni: italiano (`it-0181`–`it-0189`), polacco (`pl-0196`–`pl-0204`), inglese (`en-0181`–`en-0189`) e logica (`brain-0181`–`brain-0189`). Cinque quesiti sono stati differenziati dopo audit semantico. Conteggio per ID: 783 record distinti revisionati almeno una volta, a fronte di 828 operazioni complessive (45 revisioni ripetute). Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. Revisione madrelingua e pedagogica completa ancora da eseguire.

## Revisione spiegazioni — lotto 23 e conteggio cumulativo

Sono state aggiornate 36 spiegazioni: italiano (`it-0172`–`it-0180`), polacco (`pl-0187`–`pl-0195`), inglese (`en-0172`–`en-0180`) e logica (`brain-0172`–`brain-0180`). Un esercizio polacco ripetitivo di ortografia è stato sostituito con un quesito sul calendario. Conteggio per ID: 747 record distinti revisionati almeno una volta, a fronte di 792 operazioni complessive (45 revisioni ripetute). Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. Revisione madrelingua e pedagogica completa ancora da eseguire.

## Revisione spiegazioni — lotto 22 e conteggio cumulativo

Sono state aggiornate 36 spiegazioni: italiano (`it-0163`–`it-0171`), polacco (`pl-0178`–`pl-0186`), inglese (`en-0163`–`en-0171`) e logica (`brain-0163`–`brain-0171`). Cinque quesiti polacchi/inglesi sono stati differenziati dopo audit semantico. Conteggio per ID: 711 record distinti revisionati almeno una volta, a fronte di 756 operazioni complessive (45 revisioni ripetute). Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. Revisione madrelingua e pedagogica completa ancora da eseguire.

## Revisione spiegazioni — lotto 21 e conteggio cumulativo

Sono state aggiornate 36 spiegazioni: italiano (`it-0154`–`it-0162`), polacco (`pl-0169`–`pl-0177`), inglese (`en-0154`–`en-0162`) e logica (`brain-0154`–`brain-0162`). Sei quesiti sono stati differenziati dopo un audit semantico. Conteggio per ID: 675 record distinti revisionati almeno una volta, a fronte di 720 operazioni di aggiornamento complessive (45 revisioni ripetute). Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. Revisione madrelingua e pedagogica completa ancora da eseguire.

## Revisione spiegazioni — lotto 20 e conteggio cumulativo

Sono state aggiornate 36 spiegazioni: italiano (`it-0145`–`it-0153`), polacco (`pl-0160`–`pl-0168`), inglese (`en-0145`–`en-0153`) e logica (`brain-0145`–`brain-0153`). Una consegna italiana duplicata è stata sostituita con un esercizio distinto. Conteggio per ID: 639 record distinti revisionati almeno una volta, a fronte di 684 operazioni di aggiornamento complessive (45 revisioni ripetute). Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. Revisione madrelingua e pedagogica completa ancora da eseguire.

## Revisione spiegazioni — lotto 19 e conteggio cumulativo

Sono state aggiornate 36 spiegazioni: italiano (`it-0136`–`it-0144`), polacco (`pl-0151`–`pl-0159`), inglese (`en-0136`–`en-0144`) e logica (`brain-0136`–`brain-0144`). La serie polacca è stata sostituita con nove obiettivi differenti per eliminare una ripetizione semantica. Conteggio per ID: 603 record distinti revisionati almeno una volta, a fronte di 648 operazioni di aggiornamento complessive (45 revisioni ripetute). Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. Revisione madrelingua e pedagogica completa ancora da eseguire.

## Revisione spiegazioni — lotto 18 e conteggio cumulativo

Sono state aggiornate 36 spiegazioni: italiano (`it-0127`–`it-0135`), polacco (`pl-0142`–`pl-0150`), inglese (`en-0127`–`en-0135`) e logica (`brain-0127`–`brain-0135`). Le opzioni di coniugazione italiane sono state rese più coerenti. Conteggio per ID verificato: 567 record distinti revisionati almeno una volta, a fronte di 612 operazioni di aggiornamento complessive (45 revisioni ripetute su ID già trattati). Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. Revisione madrelingua e pedagogica completa ancora da eseguire.

## Revisione spiegazioni — lotto 17

Sono state riscritte 36 spiegazioni, nove per ciascuna area: italiano (`it-0118`–`it-0126`), polacco (`pl-0133`–`pl-0141`), inglese (`en-0118`–`en-0126`) e logica (`brain-0118`–`brain-0126`). Le opzioni di coniugazione italiane e i distrattori inglesi sono stati resi più coerenti; una sequenza logica ripetuta è stata sostituita. Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. I diciassette lotti hanno aggiornato 612 spiegazioni complessivamente. Revisione madrelingua e pedagogica complessiva ancora da eseguire.

## Revisione spiegazioni — lotto 16

Sono state riscritte 36 spiegazioni, nove per ciascuna area: italiano (`it-0109`–`it-0117`), polacco (`pl-0133`–`pl-0141`), inglese (`en-0109`–`en-0117`) e logica (`brain-0109`–`brain-0117`). Tre quesiti sono stati corretti dopo un confronto semantico: una ripetizione italiana, una polacca e un errore di accordo soggetto-verbo in inglese. Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. I sedici lotti hanno aggiornato 576 spiegazioni complessivamente. Revisione madrelingua e pedagogica complessiva ancora da eseguire.

## Revisione spiegazioni — lotto 15

Sono state riscritte 36 spiegazioni, nove per ciascuna area: italiano (`it-0100`–`it-0108`), polacco (`pl-0124`–`pl-0132`), inglese (`en-0100`–`en-0108`) e logica (`brain-0100`–`brain-0108`). L'audit ha anche sostituito una domanda polacca ripetitiva con un quesito distinto sul termometro. Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. I quindici lotti hanno aggiornato 504 spiegazioni complessivamente. Revisione madrelingua e pedagogica complessiva ancora da eseguire.

## Revisione spiegazioni — lotto 14

Sono state riscritte 36 spiegazioni, nove per ciascuna area: italiano (`it-0091`–`it-0099`), polacco (`pl-0115`–`pl-0123`), inglese (`en-0091`–`en-0099`) e logica (`brain-0091`–`brain-0099`). È stato migliorato anche un distrattore inglese poco naturale. Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. I quattordici lotti hanno aggiornato 468 spiegazioni complessivamente. Revisione madrelingua e pedagogica complessiva ancora da eseguire.

## Revisione spiegazioni — lotto 13

Sono state riscritte 36 spiegazioni, nove per ciascuna area: italiano (`it-0082`–`it-0090`), polacco (`pl-0106`–`pl-0114`), inglese (`en-0082`–`en-0090`) e logica (`brain-0082`–`brain-0090`). È stata corretta una consegna italiana ambigua sull'accordo dell'aggettivo. Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. I tredici lotti hanno aggiornato 432 spiegazioni complessivamente. Revisione madrelingua e pedagogica complessiva ancora da eseguire.

## Revisione spiegazioni — lotto 12

Sono state riscritte 36 spiegazioni, nove per ciascuna area: italiano (`it-0073`–`it-0081`), polacco (`pl-0097`–`pl-0105`), inglese (`en-0073`–`en-0081`) e logica (`brain-0073`–`brain-0081`). Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. I dodici lotti hanno aggiornato 396 spiegazioni complessivamente. Revisione madrelingua e pedagogica complessiva ancora da eseguire.

## Revisione spiegazioni — lotto 11

Sono state riscritte 36 spiegazioni, nove per ciascuna area: italiano (`it-0064`–`it-0072`), polacco (`pl-0088`–`pl-0096`), inglese (`en-0064`–`en-0072`) e logica (`brain-0064`–`brain-0072`). Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. Gli undici lotti hanno aggiornato 360 spiegazioni complessivamente. Revisione madrelingua e pedagogica complessiva ancora da eseguire.

## Revisione spiegazioni — lotto 10

Sono state riscritte 36 spiegazioni, nove per ciascuna area: italiano (`it-0055`–`it-0063`), polacco (`pl-0079`–`pl-0087`), inglese (`en-0055`–`en-0063`) e logica (`brain-0055`–`brain-0063`). Sono state precisate alcune consegne e chiarite le spiegazioni; risposte corrette e opzioni sono rimaste invariate. Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. I dieci lotti hanno aggiornato 324 spiegazioni complessivamente. Revisione madrelingua e pedagogica complessiva ancora da eseguire.

## Revisione spiegazioni — lotto 9

Sono state riscritte 36 spiegazioni, nove per ciascuna area: italiano (`it-0046`–`it-0054`), polacco (`pl-0070`–`pl-0078`), inglese (`en-0046`–`en-0054`) e logica (`brain-0046`–`brain-0054`). È stata corretta anche la grafia dell'articolo davanti a «orologio». Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. I nove lotti hanno aggiornato 288 spiegazioni complessivamente. Revisione madrelingua e pedagogica complessiva ancora da eseguire.

## Revisione spiegazioni — lotto 8

Sono state riscritte 36 spiegazioni, nove per ciascuna area: italiano (`it-0037`–`it-0045`), polacco (`pl-0061`–`pl-0069`), inglese (`en-0037`–`en-0045`) e logica (`brain-0037`–`brain-0045`). Sono stati chiariti i passaggi linguistici e di ragionamento; corretta anche la grafia dell'articolo davanti ad «aquilone». Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. Gli otto lotti hanno aggiornato 252 spiegazioni complessivamente. Revisione madrelingua e pedagogica complessiva ancora da eseguire.

## Revisione spiegazioni — lotto 7

Sono state riscritte 36 spiegazioni, nove per ciascuna area: italiano (`it-0028`–`it-0036`), polacco (`pl-0052`–`pl-0060`), inglese (`en-0028`–`en-0036`) e logica (`brain-0028`–`brain-0036`). È stata resa più precisa anche la consegna polacca `pl-0052`, senza cambiare risposta o opzioni. Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. I sette lotti hanno aggiornato 216 spiegazioni complessivamente; revisione madrelingua e pedagogica complessiva ancora da eseguire.

## Revisione spiegazioni — lotto 6

Sono state riscritte 36 spiegazioni, nove per ciascuna area: italiano (`it-0019`–`it-0027`), polacco (`pl-0043`–`pl-0051`), inglese (`en-0019`–`en-0027`) e logica (`brain-0019`–`brain-0027`). Sono stati chiariti i passaggi linguistici e matematici, mantenendo le risposte corrette e le opzioni. Una spiegazione italiana (`it-0020`) è stata allineata alla risposta `l'amica`. Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. I sei lotti hanno aggiornato 180 spiegazioni in totale; revisione madrelingua e pedagogica complessiva ancora da eseguire.

## Revisione spiegazioni — lotto 5

Sono state riscritte altre 36 spiegazioni, nove per ciascuna area: italiano (`it-0010`–`it-0018`), polacco (`pl-0034`–`pl-0042`), inglese (`en-0010`–`en-0018`) e logica (`brain-0010`–`brain-0018`). Le spiegazioni includono regole linguistiche, traduzioni contestualizzate ed esempi di calcolo. Risposte e opzioni sono rimaste invariate. Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, quattro opzioni distinte con risposta corretta inclusa e nessuna spiegazione vuota. Revisione madrelingua e pedagogica complessiva ancora da eseguire.

## Revisione spiegazioni — lotto 4

Sono state riscritte 36 spiegazioni, nove per ciascuna area: italiano (`it-0001`–`it-0009`), polacco (`pl-0025`–`pl-0033`), inglese (`en-0001`–`en-0009`) e logica (`brain-0001`–`brain-0009`). Le spiegazioni sono state rese più chiare e concrete per bambini; risposte corrette e opzioni sono rimaste invariate. Verifica locale completa: 1.600 record (400 per area), zero duplicati testuali, opzioni distinte e risposta corretta presente per ogni record, nessuna spiegazione vuota. La revisione madrelingua e pedagogica complessiva resta da fare.

# Stato lavori — VERDE'S WORLD

Branch di sviluppo: `work/verde-world-rebuild`  
Pull request: #1 (draft, non unita a `main`).

## Implementato

- Interfaccia responsive, palette pastello, animazioni leggere e rispetto di `prefers-reduced-motion`.
- Mascotte SVG illustrata non identificativa e icona PWA SVG; gli asset raster personali sono stati rimossi dall'albero corrente del branch, senza riscrivere la cronologia Git.
- Manifest PWA e service worker con cache versionata e fallback offline per la navigazione.
- Biblioteca di sei storie in italiano, polacco e inglese, con lettura, sintesi vocale e quiz.
- Stato locale normalizzato, persistenza storage best-effort, salvataggio quando la pagina passa in background e backup JSON versionato con validazione d'importazione.
- Quattro mondi didattici, argomenti dinamici, missioni da otto domande, ripasso degli errori e progressione suggerita su tre livelli.
- Filtro runtime che esclude record con opzioni segnaposto, opzioni duplicate, risposta assente o struttura non valida.
- Smoke test browser-free per avvio, raggiungibilità delle missioni, risposta e persistenza.
- Copertura smoke aggiunta per export JSON, ripristino di un backup valido, rifiuto di JSON malformato e limite di 1 MB senza sovrascrivere i progressi correnti.
- Simulazione del Service Worker: precache shell, fallback offline della navigazione e mancata intercettazione cross-origin.
- Gate editoriale/strutturale in GitHub Actions e checklist Galaxy Tab in `docs/GALAXY-TAB-TEST.md`.

## Banca dati — stato misurato

Sono presenti 1.600 record (400 per area). Nel controllo testuale con la normalizzazione del gate risultano 1.600 consegne distinte e zero ripetizioni testuali. I controlli strutturali verificano opzioni distinte, presenza della risposta corretta e livelli validi.

| Area | Record | Distinte testualmente | Ripetizioni |
|---|---:|---:|---:|
| Italiano | 400 | 400 | 0 |
| Polacco | 400 | 400 | 0 |
| Inglese | 400 | 400 | 0 |
| Intelligenza/logica | 400 | 400 | 0 |
| **Totale** | **1.600** | **1.600** | **0** |

Quattro lotti di audit semantico hanno corretto 22 consegne con sovrapposizioni evidenti o formulazioni deboli. L'audit semantico completo e la revisione pedagogica dei 1.600 esercizi non sono conclusi; similarità di formulazione non equivale automaticamente a duplicazione didattica.

## Test automatici

- CI sul commit `b2ad6cd7aa3c3a031cf6d52f72f380ac66590d23`: entrambi i job superati dopo il quarto lotto semantico.
- CI sul commit `fe1a8de6d04e25cc4250b779ea37f7adc91c5dec`: entrambi i job superati, inclusi export/restore e simulazione del fallback offline.
- Il DOM simulato non prova l'installazione PWA, la cache offline effettiva, la persistenza reale Android o il download/upload tramite Chrome sul tablet.

## Da completare

1. Proseguire l'audit semantico e la revisione pedagogica dei 1.600 esercizi.
2. Revisione madrelingua di polacco e inglese.
3. Revisione didattica completa dei quattro mondi.
4. Verifica di accessibilità, leggibilità e dimensioni touch.
5. Collaudo fisico sul Samsung Galaxy Tab: installazione, modalità aereo, chiusura forzata, riavvio, persistenza, export e import.
6. Verifica finale di sicurezza e privacy prima della pubblicazione.

## Release e pubblicazione

La pull request #1 è draft e non è stata unita a `main`. Il workflow GitHub Pages è predisposto, ma la pubblicazione non è stata eseguita. Non considerare questa build una release definitiva.


## Revisione spiegazioni — aggiornamento

È stato completato il primo lotto di revisione didattica delle spiegazioni inglesi: 12 record (`en-0001`–`en-0012`). Le spiegazioni sono state rese più esplicative con definizioni semplici o contesti d'uso; le risposte corrette e le opzioni sono rimaste invariate. Restano da rivedere le altre spiegazioni, il polacco e l'area logica.


## Revisione spiegazioni — lotto 2

Sono state migliorate 24 spiegazioni: 12 in polacco (`pl-0001`–`pl-0012`) e 12 in inglese (`en-0013`–`en-0024`). Sono stati aggiunti esempi e contesti adatti a bambini; le risposte corrette e le opzioni sono rimaste invariate. La banca mantiene 400 record per ciascuna delle quattro aree. Restano da verificare tutte le altre spiegazioni e da ottenere una revisione madrelingua.


## Revisione spiegazioni — lotto 3

Sono state riscritte 36 spiegazioni: 12 polacche (`pl-0013`–`pl-0024`), 12 inglesi (`en-0025`–`en-0036`) e 12 di logica (`brain-0389`–`brain-0400`). Le spiegazioni rendono più visibili le regole e i passaggi del ragionamento; risposte corrette e opzioni sono rimaste invariate. La banca mantiene 400 record in ciascuna area. Restano da verificare le altre spiegazioni e da ottenere una revisione madrelingua di polacco e inglese.


## Lotto editoriale 40 e audit mirato

Sono state riscritte 36 spiegazioni (9 per area: it-0325–it-0333, pl-0340–pl-0348, en-0325–en-0333, brain-0325–brain-0333). Sono stati differenziati due quesiti logici ripetitivi e tre quesiti italiani consecutivi che ripetevano la stessa struttura di addizione. Corretto inoltre il razionale errato di it-0268 e due etichette tematiche incoerenti. Il controllo strutturale sull'intera banca conferma 1.600 record, zero duplicati testuali, quattro opzioni distinte, risposta corretta presente e spiegazioni non vuote. La verifica semantica completa, la revisione madrelingua, i controlli sicurezza/privacy e il collaudo fisico restano aperti.


## Accessibilità delle missioni e test ampliati

Corretto il caso in cui un argomento contenga soltanto domande di livello superiore a quello iniziale: l'app ora seleziona il livello disponibile più basso e lo indica nell'interfaccia. Il gate editoriale controlla che ogni argomento abbia almeno un esercizio giocabile; lo smoke test prova ad avviare ogni argomento di tutte e quattro le aree con un profilo nuovo. La sintassi dei file JavaScript aggiornati è stata controllata; la nuova esecuzione CI è ancora da confermare.


## Audit semantico mirato — 15 quesiti differenziati

L'analisi di similarità ha segnalato quesiti con struttura e obiettivo ripetuti. Sostituiti 15 record tra italiano, polacco e inglese con esercizi diversi su punteggiatura, calcolo, grammatica, pronomi, comprensione, scienze e fonetica. Il controllo strutturale continua a confermare 1.600 record, 400 per area, zero duplicati testuali e opzioni/risposte coerenti. La similarità lessicale non certifica l'unicità semantica; revisione madrelingua e audit pedagogico completo sono ancora necessari.


## Revisione spiegazioni — intervalli successivi

Aggiornate 36 spiegazioni (9 per area: it-0334–it-0342, pl-0349–pl-0357, en-0334–en-0342, brain-0334–brain-0342). Precisata anche la spiegazione grammaticale polacca di pl-0353. Controllo strutturale: 1.600 record, zero duplicati testuali e risposte/opzioni coerenti. La revisione madrelingua e pedagogica completa resta da fare.


## Avanzamento editoriale e differenziazione semantica

Quattro lotti successivi hanno aggiornato 144 spiegazioni, 36 per area complessiva: intervalli it-0334–it-0369, pl-0349–pl-0384, en-0334–en-0369 e brain-0334–brain-0369. Sono state inoltre sostituite 18 consegne aggiuntive per ridurre ripetizioni semantiche evidenti; insieme alle 14 sostituzioni documentate nel precedente audit e agli interventi successivi, il totale delle modifiche mirate di quesiti in questa sessione è 32. Verifica strutturale: 1.600 record, 400 per area, zero duplicati testuali, opzioni distinte e risposte corrette presenti. Audit semantico completo, revisione madrelingua e collaudo reale restano aperti.


## Ultimi intervalli della banca e correzioni

Completata una revisione aggiuntiva di 36 spiegazioni negli intervalli 370–378 e di 88 spiegazioni negli intervalli 379–400, 22 per area. Corrette quattro spiegazioni italiane con calcoli non pertinenti; chiarita la domanda it-0396, sostituito un quesito polacco duplicato e variato un quesito inglese sul plurale. Nel proseguimento corrente: 304 modifiche alle spiegazioni e 52 quesiti differenziati/corretti. Verifica strutturale: 1.600 record, zero duplicati testuali, quattro opzioni distinte e risposta corretta presente. Restano necessari revisione madrelingua, audit semantico completo, sicurezza/privacy e test fisico.


## Smoke test ampliato — biblioteca multilingue

- `scripts/smoke.cjs` ora verifica che la biblioteca mostri tutte le sei storie, apre ciascuna storia, seleziona la risposta corretta a ogni domanda del quiz, completa la storia e controlla che il progresso venga salvato.
- Il controllo copre le storie in italiano, polacco e inglese. La disponibilità e la qualità delle voci TTS restano da verificare su browser/Android reali.
- La nuova versione dello smoke test è stata sottoposta a controllo di sintassi; l'esecuzione CI sul commit che la contiene è in attesa di conferma.


## Privacy backup — PIN locale escluso dall'esportazione

- L'esportazione JSON non include più il PIN dell'Area genitore.
- Quando si importa un backup privo del PIN, l'app conserva quello già impostato sul dispositivo. I backup precedenti che contengono il campo PIN restano importabili per compatibilità, ma il campo PIN viene ignorato: il PIN locale non viene trasferito né sovrascritto.
- Lo smoke test verifica che il PIN non compaia nel backup e che l'importazione di file con o senza un campo PIN preservi sempre il PIN locale.
- Limite residuo: il PIN resta memorizzato in chiaro nel localStorage del browser. È un blocco di interfaccia per uso familiare, non una barriera di sicurezza contro accesso tecnico al dispositivo.


## PWA install metadata

- Il manifest dichiara l'icona SVG scalabile nelle dimensioni 192×192 e 512×512; il gate controlla la presenza di entrambe le dimensioni dichiarate e del file icona.
- Questo controllo verifica il manifest, non dimostra l'effettiva installabilità su Android/Chrome. L'installazione e la resa dell'icona devono essere confermate sul Samsung Galaxy Tab reale.


## Ultimo controllo incrociato domanda–spiegazione

- Una seconda scansione lessicale e dei calcoli ha individuato altri 8 razionali non pertinenti o disallineati: `it-0259`, `it-0293`, `pl-0134`, `en-0372`, `en-0375`, `en-0377`, `en-0383`, `en-0387`. Tutti corretti e ricontrollati rispetto alla consegna e alla risposta.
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


## Aggiornamento 11 dicembre 2026 — PIN e gate editoriale
- PIN predefinito `1234` rimosso dalla schermata e dal fallback; il primo accesso richiede impostazione e conferma di un PIN personale.
- Stati legacy con `1234` richiedono nuova configurazione. Il backup esclude il PIN e non trasferisce il codice tra dispositivi.
- Gate esteso per verificare l'assenza del PIN noto e di spiegazioni identiche normalizzate.
- Smoke test verifica configurazione iniziale, legacy PIN, backup valido/non valido e offline simulato.
- CI run `48731771484`: 2/2 job superati.
- Limiti: il PIN resta in chiaro nel localStorage e il controllo resta lato client; nessuna prova fisica su Android/Tab è stata eseguita.


## Aggiornamenti tecnici successivi — 11 dicembre 2026

- Service worker v7: la pulizia delle cache elimina soltanto le versioni precedenti con prefisso `verdes-world-shell-`; le cache di altre applicazioni sullo stesso dominio vengono preservate. Smoke test aggiunto. Run `48737984658`: 2/2 job superati.
- Audit logica riproducibile: `scripts/audit-logic-candidates.cjs` segnala 42 gruppi e 102 record (18 sequenze/38 record, 8 sottrazioni/29, 8 addizioni/16, 8 problemi di gruppi/19). Il conteggio precedente di 109 è rettificato. Run `48738295476`: 2/2 job superati.
- Controllo lessicale/aritmetico: 400 record polacchi e 400 inglesi esaminati, zero marcatori incrociati rilevati dal dizionario dichiarato; 158 calcoli riconosciuti, zero discrepanze. Run `48738521822`: 2/2 job superati.
- Lettura vocale delle storie: aggiunto messaggio esplicito quando Speech Synthesis non è supportato o la voce linguistica non è disponibile. Run `48738889118`: 2/2 job superati.
- Limiti: gli audit automatici non equivalgono a revisione madrelingua/pedagogica; il PIN resta nel localStorage in chiaro; test fisici Galaxy Tab e audit completo dei 748 commit rispetto alla privacy restano aperti.


## Conferma cambio PIN e avviso sul livello di protezione — 11 dicembre 2026

- Il cambio del PIN nell'Area genitore richiede ora la conferma del nuovo codice; i campi vengono svuotati dopo il salvataggio.
- Lo smoke test verifica che due valori non coincidenti non modifichino il PIN corrente e che la coppia corretta lo aggiorni.
- L'interfaccia chiarisce che il PIN limita l'accesso casuale alla schermata, ma non protegge i dati da chi può accedere tecnicamente al browser/dispositivo.
- Limite non risolto: PIN ancora in chiaro nel localStorage e verifica lato client. Non va usato per proteggere dati sensibili o come controllo di accesso forte.
- GitHub Actions run `48739253130`: gate editoriale/strutturale e smoke test completati con successo (2/2).
