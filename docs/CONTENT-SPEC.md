# VERDE'S WORLD — specifica editoriale per i 1.600 esercizi

## Struttura del database

Quattro aree da 400 esercizi ciascuna:
- Italiano
- Polacco
- Inglese
- Intelligenza e logica

Ogni record mantiene un ID stabile, un argomento, una consegna, una risposta, quattro opzioni, una spiegazione e un livello da 1 a 3. La banca non deve essere considerata pedagogicamente certificata solo perché supera i controlli automatici.

## Regole di unicità e qualità

- Ogni esercizio deve verificare un obiettivo di apprendimento identificabile.
- Non riutilizzare la stessa consegna cambiando soltanto nome, numero, colore o ordine delle opzioni.
- Non creare varianti che richiedono la stessa identica operazione mentale quando è possibile introdurre un'abilità diversa.
- Le domande di comprensione devono riferirsi a testi differenti e le risposte devono essere ricavabili dal testo.
- Ogni distrattore deve essere plausibile per l'abilità verificata, ma inequivocabilmente errato.
- Le ripetizioni intenzionali per il ripasso devono essere tracciate come tali e non conteggiate come nuovi obiettivi didattici.
- Le spiegazioni devono motivare la risposta con una regola o un procedimento breve e comprensibile.

## Progressione

- Livello 1 — Avvio: riconoscimento e abilità di base.
- Livello 2 — Consolidamento: applicazione in contesti familiari e collegamento di informazioni.
- Livello 3 — Sfida: problemi a più passaggi, inferenze e trasferimento delle conoscenze.

La difficoltà effettiva deve essere verificata con prove iniziali non valutative e adattata ai risultati. Età, classe frequentata e competenza linguistica non devono essere trattate come equivalenti. Non mostrare voti o classifiche comparative: valorizzare impegno, curiosità, strategie e miglioramento personale.

## Progettazione multilingue

Le tre lingue hanno obiettivi e progressioni propri; non sono semplici copie letterali dello stesso corso.

- Italiano: consolidare alfabetizzazione, comprensione, lessico e uso consapevole della lingua.
- Polacco: sostenere lessico scolastico, comprensione delle consegne, lettura, scrittura e spiegazione del ragionamento.
- Inglese: privilegiare ascolto, lessico quotidiano, frasi semplici, comprensione e uso comunicativo, aumentando gradualmente la complessità.

Le consegne per l'allievo devono essere nella lingua selezionata. Le istruzioni per adulti, le impostazioni e i report devono essere disponibili in italiano chiaro. Evitare penalizzazioni per interferenze tra lingue: quando un errore può dipendere dal trasferimento linguistico, offrire una spiegazione gentile e contrastiva con esempi brevi.

## Ritmo e accessibilità

- Sessioni brevi, con possibilità di interrompere e riprendere.
- Una consegna chiara per schermata, testo leggibile e audio facoltativo.
- Alternare attività linguistiche, matematiche e logiche.
- Ogni errore deve offrire un indizio o una spiegazione e una possibilità di riprovare.
- La difficoltà si adatta ai risultati recenti senza rendere il percorso casuale o troppo facile.
- Rispettare le preferenze di movimento ridotto, la navigazione da tastiera e le tecnologie assistive.

## Requisiti per ogni record

- ID stabile e univoco.
- Area, argomento e livello da 1 a 3.
- Consegna completa, naturale e non ambigua.
- Una risposta corretta verificata.
- Quattro opzioni non vuote e distinte, con la risposta corretta inclusa.
- Spiegazione breve che insegna la regola o il procedimento.
- Nessun testo segnaposto.
- Lingua coerente con l'area o con il percorso dichiarato.
- Quando opportuno, fonte o nota editoriale per le affermazioni fattuali.

## Revisione linguistica

- Polacco: ortografia e diacritici, casi, genere, accordo, aspetto verbale, ordine delle parole e naturalezza per il livello.
- Inglese: spelling, grammar, collocations, natural phrasing, punctuation e reading comprehension.
- Italiano: ortografia, morfosintassi, lessico, punteggiatura e chiarezza.
- Le traduzioni non devono essere letterali quando producono frasi innaturali.
- Una revisione automatica o del modello non equivale a revisione madrelingua.
- La certificazione editoriale richiede un revisore competente e la registrazione delle correzioni.

## Gate automatici

La pipeline `node scripts/qa.cjs` controlla:
- 400 record per area;
- 400 consegne uniche per area dopo normalizzazione;
- ID univoci;
- presenza di consegna, risposta, spiegazione e opzioni;
- risposta presente tra le opzioni;
- assenza di opzioni segnaposto e opzioni duplicate;
- livello intero da 1 a 3;
- sintassi degli script;
- manifest, asset, collegamenti CSS/JS e file precaricati;
- struttura delle storie e dei quiz.

Il gate strutturale non prova l'unicità semantica, la correttezza di ogni risposta, la qualità madrelingua o la validazione pedagogica. Questi controlli richiedono audit contestuale e revisori competenti.

## Collaudo sul dispositivo

Sul Samsung Galaxy Tab reale:
- installazione e primo avvio online;
- successivo avvio in modalità aereo;
- apertura delle quattro aree e delle storie senza rete;
- completamento di una missione, chiusura forzata e riapertura;
- controllo di stelle, errori, progressi e storie lette;
- esportazione e ripristino di un backup;
- rotazione e dimensioni dello schermo;
- verifica audio/TTS e comportamento quando il motore vocale non è disponibile;
- verifica di TalkBack e dimensioni del testo.

## Stato editoriale

La banca attuale supera i controlli strutturali automatici sul commit verificato, ma questo non certifica che tutti i 1.600 record siano didatticamente distinti o corretti. L'audit semantico, la revisione madrelingua PL/EN, la validazione pedagogica indipendente e il collaudo sul tablet sono approvazioni separate e restano necessari.
