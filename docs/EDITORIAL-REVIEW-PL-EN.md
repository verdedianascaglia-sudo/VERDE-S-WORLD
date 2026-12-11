# Revisione editoriale indipendente — polacco e inglese

## Stato
Questo documento prepara una revisione esterna indipendente. **Non attesta che la revisione madrelingua sia già stata eseguita.**

La banca contiene 400 record polacchi (`pl-0001`–`pl-0400`) e 400 inglesi (`en-0001`–`en-0400`). I controlli automatici correnti cercano alcuni marcatori di contaminazione linguistica e controllano un sottoinsieme riconoscibile dei calcoli; non misurano naturalezza, adeguatezza didattica o correttezza pragmatica.

## Requisiti per i revisori
- Polacco: revisore madrelingua con competenza nell'uso scolastico del polacco per bambini della prima fascia primaria.
- Inglese: revisore madrelingua o editor professionale con competenza in inglese britannico per bambini della scuola primaria.
- Idealmente, un secondo revisore pedagogico indipendente per verificare carico cognitivo, difficoltà e progressione.
- I revisori devono lavorare sul commit esatto indicato nel rapporto, non su una copia non identificata.

## Scheda di valutazione per ogni quesito
Valutare separatamente consegna, quattro opzioni, risposta corretta e spiegazione.

| Campo | Esito ammesso |
|---|---|
| Grammatica e ortografia | OK / Correggere |
| Naturalezza per un bambino | OK / Correggere |
| Lessico e registro per età primaria | OK / Correggere |
| Ambiguità della consegna | Nessuna / Presente |
| Una sola risposta corretta | Sì / No |
| Distrattori plausibili ma non ingannevoli | Sì / No |
| Spiegazione coerente con risposta e consegna | Sì / No |
| Adeguatezza culturale e scolastica | OK / Correggere |
| Livello di difficoltà | 1 / 2 / 3 / Fuori livello |
| Decisione | Approva / Modifica / Sostituisci |

## Formato di segnalazione
Per ogni problema annotare: ID, testo originale, testo proposto, motivazione, categoria, gravità (bloccante / importante / minore) e nome/ruolo del revisore. Non modificare la risposta corretta senza documentare il motivo e rieseguire i controlli aritmetici o strutturali pertinenti.

## Sequenza di lavoro
1. Verificare tutti i 400 quesiti PL e tutti i 400 EN, non solo un campione.
2. Verificare ogni spiegazione rispetto alla domanda e alla risposta.
3. Controllare le varianti linguistiche coerenti (inglese britannico; polacco standard contemporaneo).
4. Identificare traduzioni letterali, calchi, falsi amici, opzioni innaturali e riferimenti culturali non adatti.
5. Restituire un elenco di modifiche con ID e motivazioni.
6. Applicare le modifiche in un commit separato e rieseguire CI.

## Materiali pronti per la revisione
- `PL-EN-EDITORIAL-REVIEW.csv`: tutti gli 800 record polacchi e inglesi con colonne di valutazione vuote per il revisore.
- `PEDAGOGICAL-REVIEW-1600.csv`: tutti i 1.600 record con scheda di valutazione didattica.

## Limite di attestazione
Una scansione automatica senza errori non equivale a revisione madrelingua. Il gate editoriale resta aperto fino alla registrazione di un revisore indipendente, del commit revisionato e dell'esito completo.
