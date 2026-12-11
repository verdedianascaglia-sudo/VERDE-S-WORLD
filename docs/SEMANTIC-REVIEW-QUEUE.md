# Coda di revisione semantica — area logica

## Risultato dell'analisi ampliata
La banca contiene 1.600 record (400 per area). Un raggruppamento aggiuntivo dei 400 record `brain`, che sostituisce ogni numero nella consegna con un segnaposto, ha trovato **8 famiglie di consegne numeriche ricorrenti per 162 record**.

Dimensioni delle famiglie:
- 52 record: modello di consegna "What number comes next?" (include sequenze e alcuni item che richiedono classificazione/problemi; necessita separazione editoriale).
- 24 record: modello di calcolo mentale additivo.
- 31 record: modello di sottrazione mentale.
- 25 record: problemi di gruppi di biglie in sacchetti.
- 7 record: problemi di divisione equa di adesivi.
- 3 record: moltiplicazioni mentali con consegna a schema fisso.
- 2 record: riconoscimento di multipli di 5.
- 2 record: altra consegna di sequenza numerica.

La coda completa con ID, consegna, risposta e spiegazione è in `SEMANTIC-REVIEW-QUEUE.csv`.

## Interpretazione
Questi 146 record sono **candidati da rivedere**, non 162 duplicati semantici confermati. Le operazioni e i valori possono differire e l'esercizio ripetuto può essere utile per la pratica; tuttavia, la specifica del progetto chiede di non contare come nuovi esercizi semplici sostituzioni di numeri, nomi o colori. Ogni record va valutato per obiettivo e operazione cognitiva, non solo per testo.

## Regola decisionale
Per ogni item:
1. Identificare l'obiettivo didattico e la strategia richiesta.
2. Confrontare con tutti gli altri item dello stesso gruppo.
3. Conservare le ripetizioni solo se sono esplicitamente classificate come pratica intenzionale e contribuiscono a una progressione misurabile.
4. Sostituire le varianti ridondanti con obiettivi distinti (inferenza, ordinamento, geometria, orientamento, classificazione, stima, scelta di strategia, problemi multi-passaggio, spiegazione del ragionamento).
5. Conservare gli ID e i topic quando possibile; se cambia il topic, verificare la mappatura dei progressi storici in `topicCategory` e `lessonId`.
6. Rieseguire QA, smoke test, audit aritmetico e verifica delle spiegazioni.

Primi lotti applicati: 8 problemi ripetitivi di biglie/adesivi sono stati sostituiti con problemi a più passaggi, divisione equa, tempo, area/perimetro e sottrazione contestuale; altri 8 esercizi di calcolo ripetitivo sono stati sostituiti con quesiti su valore posizionale, stima, uguaglianze, composizione numerica e misure. Gli ID e i topic legacy sono stati conservati per non alterare la mappatura dei progressi. Restano 146 candidati in coda; la revisione completa e le ulteriori sostituzioni sono ancora aperte.
