# Triage semantico dei candidati logici — 11 dicembre 2026

## Esito della ricognizione

La coda `docs/SEMANTIC-REVIEW-QUEUE.csv` contiene 106 record distribuiti in 8 famiglie. Il controllo automatico individua somiglianze di consegna/risposta, non duplicati semantici confermati.

| Famiglia | Record | Contenuto osservato | Valutazione preliminare |
|---|---:|---|---|
| BRAIN-TEMPLATE-01 | 24 | Addizioni a mente con operandi variabili | Esercizi di fluenza intenzionali; controllare la concentrazione nel percorso |
| BRAIN-TEMPLATE-25 | 2 | Proprietà dei multipli (5 e 3) | Obiettivi distinti; non sostituire per sola somiglianza |
| BRAIN-TEMPLATE-27 | 32 | Sequenze numeriche con incrementi variabili | Famiglia prioritaria: verificare distribuzione, strategie e progressione; variare una parte dei quesiti se il percorso risulta monotono |
| BRAIN-TEMPLATE-79 | 2 | Pattern numerici con multipli | Contenuto affine alle sequenze, ma non duplicato testuale |
| BRAIN-TEMPLATE-81 | 31 | Sottrazioni a mente con operandi variabili | Esercizi di fluenza intenzionali; controllare la concentrazione nel percorso |
| BRAIN-TEMPLATE-112 | 3 | Tabelline dell'8 | Ripasso mirato di fatti moltiplicativi; mantenere varietà di strategie |
| BRAIN-TEMPLATE-115 | 2 | Divisione in parti uguali con adesivi | Stessa struttura di condivisione; variare contesti o richiedere ragionamento aggiuntivo |
| BRAIN-TEMPLATE-122 | 10 | Gruppi uguali descritti come sacchetti di biglie | Famiglia prioritaria: ridurre la ripetizione del contesto e alternare rappresentazioni e problemi inversi |

## Aggiornamento dopo diversificazione

Cinque esercizi della famiglia delle sequenze sono stati riscritti con gli stessi ID (`brain-0039`, `brain-0044`, `brain-0045`, `brain-0046`, `brain-0047`): pattern alternato, conteggio all'indietro, termine mancante, alternanza di incrementi e due sequenze intrecciate. Le risposte sono state ricontrollate rispetto alle opzioni (quattro opzioni distinte e una sola risposta corretta). La coda automatica è stata rigenerata: 121 record candidati restano da valutare; la riduzione di cinque candidati non certifica l'intera famiglia come semanticamente distinta.

## Decisioni di triage

1. Nessuno dei 146 record viene etichettato come duplicato semantico confermato sulla sola base del template.
2. Le famiglie di fluenza (addizione, sottrazione e tabelline) possono essere utili per automatizzare i calcoli; la revisione deve controllare dose, distribuzione e progressione, non eliminare la pratica ripetuta in quanto tale.
3. Le famiglie di sequenze e gruppi uguali meritano la prima revisione editoriale: variare strategie richieste, rappresentazioni, contesti e trasferimento, non soltanto numeri e nomi.
4. Le modifiche devono conservare gli ID esistenti, i tag storici e la mappatura dei progressi.
5. Ogni sostituzione richiede controllo di risposta corretta, distrattori, spiegazione e livello. La verifica automatica resta un controllo di regressione, non una certificazione pedagogica.

## Prossimo protocollo di revisione

Per ogni record, un revisore deve registrare: `KEEP`, `REWRITE` o `REPLACE`; abilità effettivamente esercitata; differenza rispetto agli altri record della famiglia; livello cognitivo; eventuale ambiguità; verifica indipendente della soluzione. Le sostituzioni devono introdurre un obiettivo o una strategia realmente diversa, mantenendo la difficoltà adatta alla progressione.

## Limiti

Questa è una ricognizione strutturale della coda corrente, non una revisione pedagogica indipendente. Non certifica che i 1.600 esercizi siano semanticamente tutti distinti e non sostituisce la valutazione di un pedagogista.


### Second diversification batch

Altri cinque esercizi della famiglia delle sequenze sono stati riscritti, conservando gli ID: `brain-0048` (incrementi alternati), `brain-0049` (termine mancante), `brain-0051` (due sequenze intrecciate), `brain-0052` (numeri quadrati) e `brain-0053` (regola alternata raddoppia/aggiungi uno). Per tutti sono state verificate manualmente la regola, la risposta e le quattro opzioni. La coda scende da 141 a 131 record; restano da valutare semanticamente e didatticamente.


### Diversificazione dei problemi a gruppi uguali

Cinque problemi della famiglia delle biglie sono stati trasformati in contesti distinti, mantenendo gli ID: biscotti distribuiti su piatti (`brain-0213`), posti in file di teatro (`brain-0215`), matite in confezioni (`brain-0217`), fiori in vasi (`brain-0219`) e conchiglie raccolte da bambini (`brain-0221`). La struttura matematica resta la moltiplicazione come gruppi uguali; cambiano contesto e formulazione. Risposte e distrattori sono stati verificati. La coda scende da 136 a 131 record, non certificati come duplicati.


### Terzo lotto di diversificazione — problemi a gruppi uguali

Cinque record della famiglia `BRAIN-TEMPLATE-122` sono stati riscritti conservando gli ID: `brain-0223` (divisione equa tra bambini), `brain-0225` (ripartizione in scatole), `brain-0227` (numero di gruppi da un totale), `brain-0229` (confronto tra prodotti commutati) e `brain-0231` (ragionamento su righe coperte). Sono stati verificati calcoli, risposta corretta, quattro opzioni distinte e livello. La coda passa da 131 a 126 record; la revisione semantica indipendente resta aperta.


### Quarto lotto di diversificazione — problemi a gruppi e divisione

Cinque esercizi della famiglia `BRAIN-TEMPLATE-122` sono stati riscritti conservando gli ID: `brain-0233` (distribuzione in file), `brain-0235` (gruppi da 4), `brain-0237` (moltiplicazione in contesto di pasticceria), `brain-0239` (condivisione tra amici) e `brain-0241` (array rettangolare). Il lotto alterna divisione, moltiplicazione e rappresentazione spaziale; ogni risposta e i quattro distrattori sono stati controllati. La coda scende da 126 a 121 candidati in 8 famiglie. La revisione semantica indipendente resta necessaria.


### Quinto lotto di diversificazione — divisione in parti uguali

Cinque record della famiglia `BRAIN-TEMPLATE-115` sono stati riscritti conservando gli ID: `brain-0206` (libri distribuiti su scaffali), `brain-0208` (punti per partita), `brain-0210` (condivisione di conchiglie), `brain-0212` (misura di segmenti di nastro) e `brain-0214` (matite distribuite ai tavoli). La famiglia ora include contesti, unità di misura e formulazioni differenti; sono stati ricontrollati divisioni, opzioni e spiegazioni. La coda scende da 121 a 116 candidati in 8 famiglie. La revisione semantica indipendente resta necessaria.


### Sesto lotto di diversificazione — sequenze numeriche

Dieci esercizi della famiglia `BRAIN-TEMPLATE-27` sono stati riscritti conservando gli ID: `brain-0054` (incrementi alternati), `brain-0055` (conteggio decrescente), `brain-0056` (numeri quadrati), `brain-0058` (progressione contestualizzata), `brain-0059` (raddoppio), `brain-0060` (differenze dispari crescenti), `brain-0061` (salti regolari in un contesto spaziale), `brain-0062` (successione additiva tipo Fibonacci), `brain-0063` (sottrazioni con quantità crescenti) e `brain-0065` (differenze progressive). Per ciascuno sono state ricontrollate regola, risultato e quattro opzioni. La coda è stata aggiornata rimuovendo i dieci record modificati e ricalcolando le dimensioni effettive dei cluster: da 116 a 106 candidati in 8 famiglie; la famiglia delle sequenze passa da 42 a 32 record. I candidati residui richiedono comunque valutazione semantica indipendente.
