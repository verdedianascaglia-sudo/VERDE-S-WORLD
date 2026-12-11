VERDE'S WORLD — INSTALLAZIONE SU SAMSUNG GALAXY TAB

INSTALLAZIONE CONSIGLIATA CON CHROME (PWA)
1. Sul tablet apri Chrome e visita https://verdedianascaglia-sudo.github.io/VERDE-S-WORLD/.
2. Attendi che la schermata iniziale sia caricata completamente mentre sei online.
3. Apri il menu di Chrome (⋮) e scegli “Installa app” oppure “Aggiungi a schermata Home”, se disponibile.
4. Avvia VERDE'S WORLD dalla nuova icona. Per il primo uso offline, apri prima online i quattro mondi e almeno una storia per consentire il salvataggio dei contenuti.
5. Verifica poi la modalità aereo: il controllo automatico del Service Worker è superato, ma la prova fisica offline sul Galaxy Tab resta da eseguire.
6. Esporta periodicamente un backup dei progressi e conservalo in un luogo sicuro.

APK ANDROID (SOLO COLLAUDO)
Il workflow Android genera un APK DEBUG non firmato per distribuzione. Non è una release definitiva né un APK certificato per Google Play. Se il tablet blocca l'installazione, usa la PWA con Chrome e rispetta le impostazioni e le restrizioni del dispositivo; non aggirarle.
Guida: docs/INSTALL-GALAXY-TAB.md

---

VERDE'S WORLD — STATO ATTUALE (11 DICEMBRE 2026)

- Database: 1.600 esercizi (400 per area) e 12 storie interattive (4 per lingua). Gli ultimi interventi hanno corretto consegne ambigue, un quesito polacco privo del testo di riferimento e alcune ridondanze inglesi.
- Revisione PL/EN: controlli strutturali su tutti gli 800 quesiti superati; revisione editoriale AI mirata e correzioni applicate. La revisione indipendente madrelingua non è certificata.
- Revisione pedagogica: scheda pronta per 1.600 quesiti in docs/PEDAGOGICAL-REVIEW-1600.csv; valutazione esterna ancora aperta.
- Privacy Git: branch ricostruito senza cronologia raster raggiungibile dai riferimenti correnti; vecchi blob ancora recuperabili tramite SHA. Repository pubblico: richiedere purga a GitHub Support e renderlo temporaneamente privato prima di ulteriore diffusione. Vedere docs/FORENSIC-HISTORY-REWRITE-2026-12-11.md.
- Android: wrapper Capacitor 9 e workflow per APK debug. Compilazione APK e test emulatore sono ancora in verifica; non dichiarare il test Android superato finché il workflow più recente non termina. APK debug non è una release firmata né un AAB. Vedere docs/ANDROID-BUILD.md.
- Autenticazione: PIN PWA non è autenticazione forte. Vedere docs/LOCAL-PARENT-AUTH-ARCHITECTURE.md.
- PR #1: unita a main l'11 dicembre 2026. GitHub Pages è pubblicato; la versione web è accessibile all'indirizzo indicato sopra.

AGGIORNAMENTO — SNAPSHOT AUDIT BANCA
- 1.600 esercizi: 400 per area, 1.600 ID univoci, zero domande testualmente duplicate e zero spiegazioni identiche.
- Livelli L1/L2/L3: IT 173/199/28; PL 226/154/20; EN 227/153/20; logica 149/218/33.
- 8 famiglie di template restano candidate di revisione nell'area logica (96 record); non sono duplicati confermati.
- CI run `48735717508`: 2/2 job superati.

AGGIORNAMENTO — MAPPATURA STABILE DELLE MISSIONI LOGICA
- I 400 esercizi sono distribuiti in 10 categorie visibili; tutti gli 83 tag storici confluiscono in una sola categoria ciascuno, senza perdere né duplicare i progressi.
- CI run `48735602138`: 2/2 job superati.

AGGIORNAMENTO — MISSIONI LOGICA PIÙ CHIARE
- Gli 83 tag storici di logica sono raggruppati in 10 categorie visibili, senza rimuovere esercizi.
- Progressi e ripetizione degli errori precedenti sono preservati tramite aggregazione dei vecchi tag.
- Smoke test verifica la migrazione dei progressi e degli errori; CI run `48735345672` superata 2/2.

AGGIORNAMENTO — COERENZA SPIEGAZIONI ITALIANO
- Corretto l'esercizio `it-0305` e aggiunta una regressione automatica.
- CI run `48734429017`: entrambi i job superati.

AGGIORNAMENTO — PROGRESSIONE DIDATTICA A TRE LIVELLI
- Italiano: 173/199/28 esercizi nei livelli 1/2/3.
- Polacco: 226/154/20.
- Inglese: 227/153/20.
- Logica: 149/218/33.
- Gate CI: almeno 10 esercizi di livello 3 per area; run `48734159782` superata 2/2.

AGGIORNAMENTO — REVISIONE MIRATA POLACCO/INGLESE
- Migliorate due consegne polacche e precisato un sinonimo inglese.
- CI run `48733846211` sul commit `a675cbff55823723796fa7e9a447e32f8c87c775`: entrambi i job superati.

AGGIORNAMENTO — COERENZA SPIEGAZIONI LOGICA (11 DICEMBRE 2026)
- Corrette 15 spiegazioni associate alla domanda sbagliata o in lingua non coerente nell'area logica.
- Aggiunti controlli di regressione per i 15 record e rilevamento di marcatori italiani/polacchi nelle spiegazioni inglesi di logica.
- CI run `48733485189` sul commit `a6db8f0a9c501a3f96e5fc9bf5396729cfe32689`: 2/2 job superati.

AGGIORNAMENTO — DIVERSIFICAZIONE LOGICA (11 DICEMBRE 2026)
- Sostituiti 21 esercizi ripetitivi di divisione con attività distinte di orientamento, classificazione, inferenza, geometria, frazioni, misure, calendario, pattern e dati.
- Banca invariata: 1.600 esercizi, 400 per area.
- CI run `48733056561` sul commit `d06d2eaf3fa5620effdfb1a5586203a547c26e12`: entrambi i job superati, incluso il test che il PIN predefinito non apra l'area genitore.
- La scansione dei template nell'area logica segnala ora 96 record in 8 famiglie da rivedere; sono candidati euristici, non duplicati confermati.

AGGIORNAMENTO SICUREZZA — CONFIGURAZIONE PIN PERSONALE
- Eliminato il PIN predefinito visibile `1234`; al primo accesso viene richiesto di creare e confermare un PIN personale.
- Gli stati legacy con PIN `1234` vengono considerati non configurati; i backup non trasferiscono il PIN tra dispositivi.
- Gate e smoke test estesi per primo avvio, PIN legacy, accesso con PIN noto e ripristino.
- Limite residuo: il PIN resta in chiaro nel localStorage e il controllo avviene nel client; è una protezione dell'interfaccia, non autenticazione forte.
- CI run `48732299215` sul commit `f3644eb033add699f9728d9da195c98d3e1bc93b`: entrambi i job superati dopo i test di rifiuto del PIN predefinito e i controlli estesi dello schema; PR draft e non unita.

AGGIORNAMENTO — AUDIT SEMANTICO E PRIVACY (11 DICEMBRE 2026)
- Cinque ridondanze didattiche confermate sono state sostituite in place: it-0159, pl-0207, pl-0322, pl-0391, en-0348.
- Verifica post-modifica: 1.600 record (400 per area), zero duplicati esatti delle consegne e zero gruppi di spiegazioni identiche dopo normalizzazione.
- CI sul commit banca f332c59438cf85a48fec087d118380cbb01e45f0: run 48729397683, entrambi i job completati con successo.
- Rapporto: docs/SEMANTIC-REDUNDANCY-AUDIT-2026-12-11.md.
- Rimossi dalla specifica editoriale i dettagli personali non necessari dell'allieva; allineata la scala dei livelli a 1–3, come effettivamente controllata dall'app.
- Il rilevamento automatico delle somiglianze resta un sistema di segnalazione: non certifica l'unicità semantica dei 1.600 esercizi.
- Restano aperti: revisione madrelingua polacco/inglese, validazione pedagogica indipendente, verifica della cronologia Git per la foto personale e collaudo fisico Samsung Galaxy Tab.
- La PR #1 è stata unita a main l'11 dicembre 2026; GitHub Pages è attivo.

AGGIORNAMENTO — 47° CICLO: SPIEGAZIONI REVISIONATE
- Copertura per ID completata: 1.600/1.600 spiegazioni revisionate almeno una volta (400 per area).
- Conteggio corretto: 1.668 operazioni complessive, incluse 68 revisioni ripetute.
- Ultime 31 spiegazioni: it-0388–it-0396 e it-0398–it-0400; en-0388–en-0400; brain-0379–brain-0384. I 400 ID polacchi erano già coperti.
- Verifica locale: zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- La copertura editoriale non sostituisce revisione madrelingua, audit semantico e validazione pedagogica indipendente.

AGGIORNAMENTO — 46° CICLO
- Conteggio ricalcolato per ID: 1.569 esercizi distinti revisionati almeno una volta; 1.637 operazioni complessive, incluse 68 revisioni ripetute.
- Restano 31 spiegazioni da revisionare almeno una volta.
- 34 spiegazioni aggiornate: it-0379–it-0387, pl-0394–pl-0400, en-0379–en-0387, brain-0385–brain-0393.
- Differenziati tre quesiti inglesi e due logici.
- Verifica locale: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.

CORREZIONE DEL CONTEGGIO CUMULATIVO
- Ricalcolo per ID al 45° ciclo: 1.540 esercizi distinti con spiegazione revisionata almeno una volta; 1.603 operazioni complessive, incluse 63 revisioni ripetute.
- Restano 60 spiegazioni non ancora revisionate almeno una volta. Le somme cumulative precedenti erano sovrastimate perché includevano modifiche alle sole domande.

AGGIORNAMENTO — 45° CICLO
- Conteggio ricalcolato per ID: 1.555 esercizi distinti revisionati almeno una volta; 1.639 operazioni complessive, incluse 84 revisioni ripetute.
- 36 spiegazioni aggiornate: it-0370–it-0378, pl-0385–pl-0393, en-0370–en-0378, brain-0376–brain-0384.
- Variati otto quesiti inglesi di spelling e differenziati ulteriori esercizi polacchi e logici.
- Verifica locale: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Audit semantico completo, revisione madrelingua e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO — 44° CICLO
- Conteggio ricalcolato per ID: 1.519 esercizi distinti revisionati almeno una volta; 1.603 operazioni complessive, incluse 84 revisioni ripetute.
- 36 spiegazioni aggiornate: it-0361–it-0369, pl-0376–pl-0384, en-0361–en-0369, brain-0367–brain-0375.
- Variati otto quesiti inglesi consecutivi di spelling e corrette spiegazioni italiane disallineate.
- Verifica locale: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Audit semantico completo, revisione madrelingua e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO — 43° CICLO
- Conteggio ricalcolato per ID: 1.483 esercizi distinti revisionati almeno una volta; 1.567 operazioni complessive, incluse 84 revisioni ripetute.
- 36 spiegazioni aggiornate: it-0352–it-0360, pl-0367–pl-0375, en-0352–en-0360, brain-0358–brain-0366.
- Variati cinque quesiti inglesi di spelling e diversificati nove quesiti logici di sequenza.
- Verifica locale: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Audit semantico completo, revisione madrelingua e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO — 42° CICLO
- Conteggio ricalcolato per ID: 1.447 esercizi distinti revisionati almeno una volta; 1.522 operazioni complessive, incluse 75 revisioni ripetute.
- 36 spiegazioni aggiornate: it-0343–it-0351, pl-0358–pl-0366, en-0343–en-0351, brain-0349–brain-0357.
- Corrette spiegazioni non più allineate alle domande e differenziati ulteriori quesiti ripetitivi.
- Verifica locale: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Audit semantico completo, revisione madrelingua e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO — 41° CICLO
- Conteggio ricalcolato per ID: 1.410 esercizi distinti revisionati almeno una volta; 1.485 operazioni complessive, incluse 75 revisioni ripetute.
- 36 spiegazioni aggiornate: it-0334–it-0342, pl-0349–pl-0357, en-0334–en-0342, brain-0340–brain-0348.
- Sostituiti altri nove quesiti italiani della serie «mele + 7» e diversificati nove esercizi logici di sequenza.
- Verifica locale: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Audit semantico completo, revisione madrelingua e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO — REVISIONE EDITORIALE
- Riscritte 36 spiegazioni: it-0325–it-0333, pl-0340–pl-0348, en-0325–en-0333, brain-0325–brain-0333.
- Differenziati tre quesiti italiani consecutivi (moltiplicazione, sottrazione e lettura dell'ora) e due quesiti logici ripetitivi.
- Corretto il razionale di it-0268 e aggiornati i topic di en-0267 e pl-0279.
- Verifica strutturale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo, sicurezza/privacy e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO TECNICO — ACCESSIBILITÀ DELLE MISSIONI
- Corretto il caricamento delle missioni che contengono solo domande di livello 2 o 3: se il livello consigliato non offre domande, l'app usa il livello disponibile più basso e lo mostra correttamente.
- Estesi gate e smoke test per provare l'avvio di ogni argomento nelle quattro aree con un profilo nuovo.
- La CI sul commit che include questa modifica è in esecuzione/verifica; non attribuire esito finché non è completata.

AGGIORNAMENTO AUDIT SEMANTICO — 15 QUESITI
- Differenziati 14 quesiti quasi duplicati tra italiano, polacco e inglese, variando l'obiettivo didattico anziché soltanto i numeri o i nomi.
- Nuovo controllo strutturale: 1.600 record, zero duplicati testuali, quattro opzioni distinte e risposta corretta inclusa.
- La revisione semantica completa e quella madrelingua restano aperte.

AGGIORNAMENTO — CONTEGGIO CORRETTO E AUDIT SEMANTICO
- Il conteggio cumulativo precedente era sovrastimato. Ricalcolo per ID al 39° ciclo: 1.323 esercizi distinti revisionati almeno una volta; 1.377 operazioni di aggiornamento, incluse 54 revisioni ripetute.
- Analisi per similarità: individuati modelli ripetitivi, soprattutto nell'area logica. Sostituiti nove esercizi di sequenza (brain-0002–brain-0011, escluso brain-0008) con attività di ragionamento più varie.
- 39° lotto: 36 spiegazioni aggiornate, nove per area (it-0316–it-0324, pl-0331–pl-0339, en-0316–en-0324, brain-0316–brain-0324).
- Verifica locale: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Audit semantico completo, revisione madrelingua e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Trentottesimo ciclo completato: 36 spiegazioni aggiuntive, nove per area (it-0307–it-0315, pl-0322–pl-0330, en-0307–en-0315, brain-0307–brain-0315).
- Differenziati esercizi ripetitivi di aritmetica e spelling.
- Conteggio verificato per ID: 1.359 esercizi distinti revisionati almeno una volta; 1.416 operazioni complessive, incluse 45 revisioni ripetute.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Trentasettesimo ciclo completato: 36 spiegazioni aggiuntive, nove per area (it-0298–it-0306, pl-0313–pl-0321, en-0298–en-0306, brain-0298–brain-0306).
- Corrette consegne ambigue e differenziati quesiti ripetitivi; la serie inglese di spelling è stata variata.
- Conteggio verificato per ID: 1.323 esercizi distinti revisionati almeno una volta; 1.380 operazioni complessive, incluse 45 revisioni ripetute.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Trentaseiesimo ciclo completato: 36 spiegazioni aggiuntive, nove per area (it-0289–it-0297, pl-0304–pl-0312, en-0289–en-0297, brain-0289–brain-0297).
- Migliorate opzioni di coniugazione e differenziati alcuni quesiti ripetitivi.
- Conteggio verificato per ID: 1.287 esercizi distinti revisionati almeno una volta; 1.344 operazioni complessive, incluse 45 revisioni ripetute.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Trentacinquesimo ciclo completato: 36 spiegazioni aggiuntive, nove per area (it-0280–it-0288, pl-0295–pl-0303, en-0280–en-0288, brain-0280–brain-0288).
- Corrette alcune consegne e opzioni ambigue e differenziati obiettivi ripetitivi.
- Conteggio verificato per ID: 1.251 esercizi distinti revisionati almeno una volta; 1.308 operazioni complessive, incluse 45 revisioni ripetute.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Trentaquattresimo ciclo completato: 36 spiegazioni aggiuntive, nove per area (it-0271–it-0279, pl-0286–pl-0294, en-0271–en-0279, brain-0271–brain-0279).
- Diversificati quesiti ripetitivi polacchi e problemi logici seriali su sacchetti/divisione.
- Conteggio verificato per ID: 1.179 esercizi distinti revisionati almeno una volta; 1.236 operazioni complessive, incluse 45 revisioni ripetute.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Trentatreesimo ciclo completato: 36 spiegazioni aggiuntive, nove per area (it-0262–it-0270, pl-0277–pl-0285, en-0262–en-0270, brain-0262–brain-0270).
- Diversificato il blocco logico con nove obiettivi differenti, non più una ripetizione del modello sacchetti/divisione.
- Conteggio verificato per ID: 1.107 esercizi distinti revisionati almeno una volta; 1.164 operazioni complessive, incluse 45 revisioni ripetute.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Trentaduesimo ciclo completato: 36 spiegazioni aggiuntive, nove per area (it-0253–it-0261, pl-0268–pl-0276, en-0253–en-0261, brain-0253–brain-0261).
- Sei quesiti sono stati differenziati dopo audit semantico.
- Conteggio verificato per ID: 1.071 esercizi distinti revisionati almeno una volta; 1.128 operazioni complessive, incluse 45 revisioni ripetute.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Trentunesimo ciclo completato: 36 spiegazioni aggiuntive, nove per area (it-0244–it-0252, pl-0259–pl-0267, en-0244–en-0252, brain-0244–brain-0252).
- Due quesiti sono stati differenziati dopo audit semantico.
- Conteggio verificato per ID: 1.035 esercizi distinti revisionati almeno una volta; 1.092 operazioni complessive, incluse 45 revisioni ripetute.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Trentesimo ciclo completato: 36 spiegazioni aggiuntive, nove per area (it-0235–it-0243, pl-0250–pl-0258, en-0235–en-0243, brain-0235–brain-0243).
- Cinque quesiti sono stati differenziati dopo audit semantico.
- Conteggio verificato per ID: 999 esercizi distinti revisionati almeno una volta; 1.056 operazioni complessive, incluse 45 revisioni ripetute.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Ventinovesimo ciclo completato: 36 spiegazioni aggiuntive, nove per area (it-0226–it-0234, pl-0241–pl-0249, en-0226–en-0234, brain-0226–brain-0234).
- Sostituito un quesito polacco ripetitivo sulla miscelazione dei colori con un esercizio sugli animali.
- Conteggio verificato per ID: 963 esercizi distinti revisionati almeno una volta; 1.008 operazioni complessive, incluse 45 revisioni ripetute.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Ventottesimo ciclo completato: 36 spiegazioni aggiuntive, nove per area (it-0217–it-0225, pl-0232–pl-0240, en-0217–en-0225, brain-0217–brain-0225).
- Tre quesiti sono stati differenziati dopo audit semantico.
- Conteggio verificato per ID: 927 esercizi distinti revisionati almeno una volta; 972 operazioni complessive, incluse 45 revisioni ripetute.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Ventisettesimo ciclo completato: 36 spiegazioni aggiuntive, nove per area (it-0208–it-0216, pl-0223–pl-0231, en-0208–en-0216, brain-0208–brain-0216).
- Tre quesiti sono stati differenziati dopo audit semantico.
- Conteggio verificato per ID: 891 esercizi distinti revisionati almeno una volta; 936 operazioni complessive, incluse 45 revisioni ripetute.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Ventiseiesimo ciclo completato: 36 spiegazioni aggiuntive, nove per area (it-0199–it-0207, pl-0214–pl-0222, en-0199–en-0207, brain-0199–brain-0207).
- Sei quesiti sono stati differenziati dopo audit semantico.
- Conteggio verificato per ID: 855 esercizi distinti revisionati almeno una volta; 900 operazioni complessive, incluse 45 revisioni ripetute.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Venticinquesimo ciclo completato: 36 spiegazioni aggiuntive, nove per area (it-0190–it-0198, pl-0205–pl-0213, en-0190–en-0198, brain-0190–brain-0198).
- Otto quesiti sono stati corretti dopo audit semantico.
- Conteggio verificato per ID: 819 esercizi distinti revisionati almeno una volta; 864 operazioni complessive, incluse 45 revisioni ripetute.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO ACCESSIBILITÀ E PRIVACY
- Aggiunte etichette ai campi PIN, testo alternativo coerente per la mascotte e annunci accessibili per domanda, feedback e risultato.
- Il gate verifica ora riduzione delle animazioni, focus da tastiera e principali etichette/annunci.
- Il PIN è salvato in chiaro nello storage locale e nel backup JSON: è una protezione dell'interfaccia, non una sicurezza crittografica. Conservare il backup privatamente e cambiare il PIN iniziale.
- La foto personale può restare nella cronologia Git precedente, anche se non è presente nell'albero corrente.

AGGIORNAMENTO REVISIONE EDITORIALE
- Ventiquattresimo ciclo completato: 36 spiegazioni aggiuntive, nove per area (it-0181–it-0189, pl-0196–pl-0204, en-0181–en-0189, brain-0181–brain-0189).
- Cinque quesiti sono stati differenziati dopo audit semantico.
- Conteggio verificato per ID: 783 esercizi distinti revisionati almeno una volta; 828 operazioni complessive, incluse 45 revisioni ripetute.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Ventitreesimo ciclo completato: 36 spiegazioni aggiuntive, nove per area (it-0172–it-0180, pl-0187–pl-0195, en-0172–en-0180, brain-0172–brain-0180).
- Sostituito un esercizio polacco ripetitivo di ortografia con un quesito sul calendario.
- Conteggio verificato per ID: 747 esercizi distinti revisionati almeno una volta; 792 operazioni complessive, incluse 45 revisioni ripetute.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Ventiduesimo ciclo completato: 36 spiegazioni aggiuntive, nove per area (it-0163–it-0171, pl-0178–pl-0186, en-0163–en-0171, brain-0163–brain-0171).
- Cinque quesiti polacchi/inglesi sono stati differenziati dopo audit semantico.
- Conteggio verificato per ID: 711 esercizi distinti revisionati almeno una volta; 756 operazioni complessive, incluse 45 revisioni ripetute.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Ventunesimo ciclo completato: 36 spiegazioni aggiuntive, nove per area (it-0154–it-0162, pl-0169–pl-0177, en-0154–en-0162, brain-0154–brain-0162).
- Sei quesiti polacchi/inglesi sono stati differenziati dopo audit semantico.
- Conteggio verificato per ID: 675 esercizi distinti revisionati almeno una volta; 720 operazioni complessive, incluse 45 revisioni ripetute.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Ventesimo ciclo completato: 36 spiegazioni aggiuntive, nove per area (it-0145–it-0153, pl-0160–pl-0168, en-0145–en-0153, brain-0145–brain-0153).
- Sostituita una consegna italiana duplicata su «vado» con un esercizio distinto su «hanno».
- Conteggio verificato per ID: 639 esercizi distinti revisionati almeno una volta; 684 operazioni complessive, incluse 45 revisioni ripetute.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Diciannovesimo ciclo completato: 36 spiegazioni aggiuntive, nove per area (it-0136–it-0144, pl-0151–pl-0159, en-0136–en-0144, brain-0136–brain-0144).
- Sostituita una serie polacca di nove domande troppo simili a quella precedente.
- Conteggio verificato per ID: 603 esercizi distinti revisionati almeno una volta; 648 operazioni complessive, incluse 45 revisioni ripetute.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Diciottesimo ciclo completato: 36 spiegazioni aggiuntive, nove per area (it-0127–it-0135, pl-0142–pl-0150, en-0127–en-0135, brain-0127–brain-0135).
- Conteggio ricalcolato per ID: 567 esercizi distinti revisionati almeno una volta; 612 operazioni complessive, incluse 45 revisioni ripetute.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Diciassettesimo lotto completato: 36 spiegazioni aggiuntive, nove per ciascuna area (ID it-0118–it-0126, pl-0133–pl-0141, en-0118–en-0126, brain-0118–brain-0126).
- Migliorate opzioni di coniugazione italiane, distrattori inglesi e una sequenza logica ripetuta.
- Diciassette lotti hanno aggiornato 612 spiegazioni in totale.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Sedicesimo lotto completato: 36 spiegazioni aggiuntive, nove per ciascuna area (ID it-0109–it-0117, pl-0133–pl-0141, en-0109–en-0117, brain-0109–brain-0117).
- Tre consegne sono state corrette dopo audit semantico: it-0115, pl-0134 ed en-0110.
- Sedici lotti hanno aggiornato 576 spiegazioni in totale.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Quindicesimo lotto completato: 36 spiegazioni aggiuntive, nove per ciascuna area (ID it-0100–it-0108, pl-0124–pl-0132, en-0100–en-0108, brain-0100–brain-0108).
- Sostituito in polacco un quesito ripetitivo sulla rima con un quesito sul termometro.
- Quindici lotti hanno aggiornato 504 spiegazioni in totale.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Quattordicesimo lotto completato: 36 spiegazioni aggiuntive, nove per ciascuna area (ID it-0091–it-0099, pl-0115–pl-0123, en-0091–en-0099, brain-0091–brain-0099).
- Quattordici lotti hanno aggiornato 468 spiegazioni in totale.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Tredicesimo lotto completato: 36 spiegazioni aggiuntive, nove per ciascuna area (ID it-0082–it-0090, pl-0106–pl-0114, en-0082–en-0090, brain-0082–brain-0090).
- Corretta anche una consegna italiana ambigua sull'aggettivo invariabile.
- Tredici lotti hanno aggiornato 432 spiegazioni in totale.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Dodicesimo lotto completato: 36 spiegazioni aggiuntive, nove per ciascuna area (ID it-0073–it-0081, pl-0097–pl-0105, en-0073–en-0081, brain-0073–brain-0081).
- Dodici lotti hanno aggiornato 396 spiegazioni in totale.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Undicesimo lotto completato: 36 spiegazioni aggiuntive, nove per ciascuna area (ID it-0064–it-0072, pl-0088–pl-0096, en-0064–en-0072, brain-0064–brain-0072).
- Undici lotti hanno aggiornato 360 spiegazioni in totale.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Decimo lotto completato: 36 spiegazioni aggiuntive, nove per ciascuna area (ID it-0055–it-0063, pl-0079–pl-0087, en-0055–en-0063, brain-0055–brain-0063).
- Dieci lotti hanno aggiornato 324 spiegazioni in totale.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Nono lotto completato: 36 spiegazioni aggiuntive, nove per ciascuna area (ID it-0046–it-0054, pl-0070–pl-0078, en-0046–en-0054, brain-0046–brain-0054).
- Nove lotti hanno aggiornato 288 spiegazioni in totale.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO REVISIONE EDITORIALE
- Ottavo lotto completato: 36 spiegazioni aggiuntive, nove per ciascuna area (ID it-0037–it-0045, pl-0061–pl-0069, en-0037–en-0045, brain-0037–brain-0045).
- Otto lotti hanno aggiornato 252 spiegazioni in totale.
- Controllo locale sull'intera banca: 1.600 record, zero duplicati testuali, quattro opzioni distinte con risposta corretta presente e nessuna spiegazione vuota.
- Revisione madrelingua, audit semantico completo e collaudo fisico Galaxy Tab restano aperti.

VERDE'S WORLD — BUILD DI SVILUPPO
PWA educativa per bambini: quattro mondi, dodici storie, progressi locali, ripasso degli errori, area genitore e backup JSON.

STATO MISURATO DEL PROGETTO
- Banca dati: 1.600 esercizi, 400 per area (italiano, polacco, inglese, intelligenza/logica).
- Normalizzazione testuale del gate: 1.600 consegne distinte, zero ripetizioni testuali.
- Controlli strutturali: quattro opzioni distinte per esercizio, risposta corretta presente e livelli validi nei controlli automatici.
- Quattro lotti di audit semantico hanno corretto 22 consegne con sovrapposizioni o formulazioni deboli. L'audit semantico completo non è ancora concluso.
- Test automatici: avvio/gioco, export JSON, ripristino valido, protezione dei progressi contro backup malformati o oltre 1 MB, precache della shell e fallback offline simulato del Service Worker.
- CI sul commit `b2ad6cd7aa3c3a031cf6d52f72f380ac66590d23`: entrambi i job superati dopo il quarto lotto semantico.
- Revisione madrelingua di polacco e inglese, revisione pedagogica completa e collaudo fisico Samsung Galaxy Tab restano da fare.

COME PROVARLA
1. Pubblicare l'intera cartella su hosting statico HTTPS; non basta aprire index.html come file locale.
2. Aprire l'indirizzo HTTPS con Chrome sul Samsung Galaxy Tab.
3. Attendere il caricamento completo online; visitare almeno una missione per ciascun mondo e una storia.
4. Aggiungere alla schermata Home / installare l'app dal menu di Chrome.
5. Avviare una volta l'app online per consentire al Service Worker di memorizzare i file.
6. Provare la modalità aereo e verificare che home, missioni e storie si aprano ancora.
7. In Area genitore esportare un backup JSON e provarne il ripristino dopo aver conservato una copia dei progressi correnti.

DATI E LIMITI
- I progressi vengono salvati nel localStorage del browser/app sul tablet. Se si cancellano i dati di Chrome/app, i progressi possono andare persi: usare il backup.
- Al primo accesso creare un PIN personale da 4 a 8 cifre; non esiste un PIN predefinito. Il codice resta memorizzato in chiaro nel localStorage e protegge soltanto l'interfaccia, non l'accesso tecnico al browser/dispositivo.
- L'audio usa le voci TTS presenti nel browser/Android. Non include registrazioni di doppiatori; disponibilità offline e qualità dipendono dai pacchetti vocali installati.
- I controlli automatici non certificano la correttezza semantica o pedagogica di ogni esercizio. La revisione madrelingua è ancora necessaria.
- Il test browser-free usa un DOM simulato: non sostituisce le prove reali di installazione, offline, persistenza e backup sul tablet.
- La mascotte è un'illustrazione SVG generica, non un ritratto personale. Nei file della PR corrente e nei commit iniziali ispezionati non è stata trovata una fotografia incorporata o un file immagine personale; il vecchio codice permetteva però di caricare una foto sul dispositivo e salvarla nel localStorage. La cronologia Git non è stata riscritta e l'audit forense completo resta aperto.

NON È UNA RELEASE DEFINITIVA
La pull request #1 è ancora draft e non è stata unita a main. Non promuovere la build finché audit semantico, revisione linguistica/didattica, controlli di sicurezza/privacy e collaudo fisico sul Galaxy Tab non sono completati.

PUBBLICAZIONE SU GITHUB PAGES
- È predisposto .github/workflows/deploy-pages.yml: avvio manuale, solo dal branch main, con conferma esplicita per la pubblicazione pubblica.
- Il deploy richiede il superamento dei controlli di qualità. Il gate strutturale e lo smoke test sono stati superati sul commit `b2ad6cd7aa3c3a031cf6d52f72f380ac66590d23`; la documentazione PR è aggiornata successivamente.
- La guida è in docs/PUBLICATION-GUIDE.md.

AGGIORNAMENTO SPIEGAZIONI — INTERVALLI SUCCESSIVI
- Riscritte 36 spiegazioni: it-0334–it-0342, pl-0349–pl-0357, en-0334–en-0342, brain-0334–brain-0342.
- Precisata la spiegazione grammaticale polacca di pl-0353.
- Verifica strutturale: 1.600 record, zero duplicati testuali, quattro opzioni distinte e risposta corretta presente.
- Revisione madrelingua, audit semantico completo e collaudo fisico restano aperti.

AGGIORNAMENTO SPIEGAZIONI — QUATTRO INTERVALLI SUCCESSIVI
- Aggiornate 144 spiegazioni, 36 per ciascuna area complessiva: it-0334–it-0369, pl-0349–pl-0384, en-0334–en-0369, brain-0334–brain-0369.
- Differenziate altre 18 consegne con sovrapposizioni semantiche evidenti; totale delle modifiche mirate di quesiti in questa sessione: 32.
- Il controllo strutturale continua a confermare 1.600 esercizi, zero duplicati testuali, quattro opzioni distinte e risposta corretta presente.
- Revisione madrelingua, audit semantico completo, sicurezza/privacy e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO FINALE CONTENUTI
- Riscritte altre 36 spiegazioni (it-0370–it-0378, pl-0385–pl-0393, en-0370–en-0378, brain-0370–brain-0378) e altre 88 spiegazioni negli intervalli 379–400, 22 per area.
- Corrette quattro spiegazioni italiane con calcoli estranei alla domanda; chiarita it-0396 e sostituite le consegne pl-0395 ed en-0386.
- Nel proseguimento corrente: 304 modifiche alle spiegazioni e 52 quesiti differenziati/corretti.
- La banca mantiene 1.600 record, zero duplicati testuali, quattro opzioni distinte e risposta corretta presente.
- Revisione madrelingua, audit semantico completo, sicurezza/privacy e collaudo fisico Galaxy Tab restano aperti.

AGGIORNAMENTO PRIVACY BACKUP
- Il backup JSON non esporta più il PIN dell'Area genitore; durante il ripristino viene conservato il PIN locale corrente. I vecchi backup con PIN restano compatibili.
- Il PIN è ancora in chiaro nel localStorage: è una protezione dell'interfaccia, non una sicurezza crittografica.

AGGIORNAMENTO CONTROLLO INCROCIATO
- Corretti altri 8 disallineamenti tra domanda e spiegazione: it-0259, it-0293, pl-0134, en-0372, en-0375, en-0377, en-0383, en-0387.
- In questa continuazione: 317 modifiche alle spiegazioni (operazioni) e 52 quesiti differenziati/corretti.
- Verifica strutturale: 1.600 record, zero duplicati testuali, quattro opzioni distinte e risposta corretta presente.


## Ultime tre differenziazioni semantiche

Sostituiti altri tre quesiti troppo simili: `it-0323` (aggettivo su strada larga), `brain-0371` (problema di confronto tra quantità) e `brain-0283` (sequenza alfabetica). Il totale aggiornato delle domande differenziate/corrette in questa continuazione è 52. Il controllo strutturale continua a confermare 1.600 record e zero duplicati testuali.


## Rettifica del conteggio delle spiegazioni

Il conteggio aggiornato include anche cinque correzioni aggiuntive individuate dal controllo incrociato: `it-0281`, `it-0309`, `brain-0346`, `brain-0353` e `brain-0357`. Totale aggiornato: 317 operazioni di revisione delle spiegazioni (non 317 ID unici), 13 correzioni finali di spiegazioni disallineate e 52 quesiti differenziati/corretti.


AGGIORNAMENTO — DIVERSIFICAZIONE LOGICA E RISCONTRO SUL TABLET (11 DICEMBRE 2026)
- Sostituiti 10 esercizi della serie ripetitiva di progressioni numeriche con attività di scienze, sicurezza stradale, classificazione, ciclo vitale, frazioni, risparmio idrico, dati e misure.
- Banca invariata a 1.600 esercizi; candidati euristici di ripetizione nell'area logica ridotti da 106 a 96, senza considerarli duplicati confermati.
- L'utente ha provato la PWA sul Samsung Galaxy Tab e riferisce che sembra funzionare. Il collaudo pratico è quindi iniziato; offline, backup e ripristino sul tablet devono ancora essere confermati.
- Run Android 48820251860: build, upload, installazione e avvio nell'emulatore superati sul commit 7c68f318. Il run 48823122867 sta verificando l'APK con le ultimissime revisioni PL/EN.
- Cache PWA: service worker v40, aggiornato per includere le ultime revisioni di logica, polacco e inglese.


AGGIORNAMENTO — REVISIONE LINGUISTICA PL/EN
- Polacco: riformulate le 18 consegne iniziali di ortografia con la domanda naturale «Jak zapisujemy wyraz…?»; corretta inoltre la coerenza narrativa e del quiz nella storia del dzwonek.
- Inglese: rese più naturali le domande su colori e rapporti familiari.
- Controlli automatici: 400 esercizi PL e 400 EN; zero duplicati testuali, zero ID duplicati, zero risposte/opzioni non valide e zero marcatori di lingua errata nel controllo dedicato.
- Queste verifiche non sostituiscono una certificazione madrelingua.
- Revisione PL aggiuntiva: precisate quattro consegne di ortografia con più segni speciali (stół, mówić, wąż, późno) per identificare senza ambiguità il carattere richiesto.
