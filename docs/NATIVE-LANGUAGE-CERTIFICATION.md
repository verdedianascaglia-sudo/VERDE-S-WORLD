# VERDE'S WORLD — protocollo di revisione linguistica madrelingua

## Stato
**Revisione automatica superata; certificazione madrelingua umana ancora da completare.**

Questo documento definisce il controllo necessario per poter dichiarare una revisione linguistica indipendente. I test automatici non certificano grammatica, naturalezza, adeguatezza didattica o uso idiomatico.

## Ambito obbligatorio

- **Polacco:** 400 esercizi, incluse tutte le domande, le quattro opzioni, le risposte corrette e le spiegazioni; 5 storie con relativi quiz.
- **Inglese:** 400 esercizi, incluse tutte le domande, le quattro opzioni, le risposte corrette e le spiegazioni; 5 storie con relativi quiz.
- **Interfaccia:** tutte le etichette, i messaggi di errore, i messaggi di feedback e le istruzioni nelle due lingue.
- **Contesto:** bambina di 7–8 anni che frequenta la seconda classe in Polonia. Verificare che lessico, difficoltà, esempi e istruzioni siano comprensibili e appropriati all'età e al contesto scolastico.
- **Audio:** verificare che la formulazione sia naturale quando letta ad alta voce; le voci TTS dipendono dal dispositivo e non fanno parte della certificazione testuale.

## Criteri di revisione

Per ogni elemento il revisore deve controllare:
1. correttezza grammaticale, ortografica, accenti e punteggiatura;
2. naturalezza e uso idiomatico, evitando traduzioni letterali dall'italiano;
3. chiarezza della domanda e assenza di ambiguità;
4. correttezza e unicità della risposta esatta;
5. plausibilità dei distrattori, senza più risposte ragionevolmente corrette;
6. corrispondenza tra domanda, risposta, spiegazione e livello di difficoltà;
7. adeguatezza all'età, al programma e alla terminologia scolastica locale;
8. coerenza terminologica in tutto il mondo linguistico e nelle storie.

Per l'inglese dichiarare la varietà di riferimento (preferibilmente British English, salvo motivazione diversa) e mantenere coerenza. Per il polacco usare ortografia e uso contemporanei standard in Polonia.

## Metodo e tracciabilità

- Esaminare il 100% degli elementi elencati nell'ambito, non un campione.
- Registrare ogni correzione con ID dell'esercizio/storia, testo originale, testo approvato e motivazione.
- Ricontrollare la risposta e la spiegazione dopo ogni modifica.
- Rieseguire i controlli automatici e i test di gioco dopo l'applicazione delle correzioni.
- Non dichiarare una lingua certificata finché il revisore non ha firmato la sezione corrispondente.

## Verbale di certificazione — polacco

- Revisore madrelingua / qualificazione: **DA COMPILARE**
- Data e versione/commit esaminato: **DA COMPILARE**
- Copertura 100% (400 esercizi + 5 storie + interfaccia): **DA CONFERMARE**
- Elenco delle correzioni e verifica finale: **DA ALLEGARE**
- Esito: **IN ATTESA DI REVISIONE UMANA**
- Firma/approvazione del revisore: **DA COMPILARE**

## Verbale di certificazione — inglese

- Revisore madrelingua / qualificazione: **DA COMPILARE**
- Varietà inglese verificata: **DA COMPILARE**
- Data e versione/commit esaminato: **DA COMPILARE**
- Copertura 100% (400 esercizi + 5 storie + interfaccia): **DA CONFERMARE**
- Elenco delle correzioni e verifica finale: **DA ALLEGARE**
- Esito: **IN ATTESA DI REVISIONE UMANA**
- Firma/approvazione del revisore: **DA COMPILARE**

## Pacchetto operativo per i revisori

Il repository contiene `docs/NATIVE-LANGUAGE-REVIEW-PACK.csv`, preparato per la revisione riga per riga. Comprende:
- 400 esercizi polacchi e 400 inglesi, con domanda, opzioni, risposta e spiegazione;
- 5 storie per lingua, testo completo e 3 domande di comprensione per storia;
- 126 etichette e messaggi d'interfaccia rilevati automaticamente;
- colonne per stato della revisione, correzione proposta e note del revisore.

Ogni riga parte con stato `PENDING`. Il revisore deve esaminare tutte le righe della propria lingua, aggiornare lo stato e documentare le correzioni. Il pacchetto facilita e rende tracciabile il lavoro, ma la sua generazione non costituisce una revisione né una firma.

## Baseline automatica attuale

I controlli automatici correnti verificano struttura, ID, duplicati esatti, opzioni, risposte, alcuni casi editoriali, contaminazioni linguistiche note, coerenza aritmetica e funzionamento. Nell'ultima esecuzione completa disponibile: 400 esercizi per area, zero duplicati esatti di domande e spiegazioni, zero marcatori di contaminazione linguistica rilevati e zero errori nei 107 controlli aritmetici. Questi risultati sono un filtro preliminare, non un parere madrelingua né una certificazione didattica.

**Regola di pubblicazione:** la dicitura “certificato madrelingua” è consentita soltanto dopo la compilazione e l'approvazione indipendente del verbale della lingua interessata.
