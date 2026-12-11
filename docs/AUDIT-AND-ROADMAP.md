# VERDE'S WORLD — audit tecnico e didattico

Data: 10 dicembre 2026  
Branch di lavoro: `work/verde-world-rebuild`  
Base analizzata: branch `main`

## Esito sintetico

Il repository contiene una PWA statica in HTML, CSS e JavaScript. La struttura è semplice e può essere mantenuta come base, ma la versione attuale non è pronta per essere considerata definitiva.

## Archivio esercizi

Il file `bank.js` contiene 1.600 record: 400 per ciascuna area. Il conteggio dei record non corrisponde però al numero di quesiti realmente distinti.

| Area | Record | Quesiti distinti (testo normalizzato) | Problemi automatici rilevati |
|---|---:|---:|---|
| Italiano | 400 | 170 | 89 record con almeno un'opzione segnaposto |
| Polacco | 400 | 42 | 18 risposte corrette assenti dalle opzioni; 22 con segnaposto |
| Inglese | 400 | 53 | 100 record con almeno un'opzione segnaposto |
| Intelligenza | 400 | 246 | 15 record con almeno un'opzione segnaposto |

Totale: 1.600 record, 511 testi di domanda distinti dopo normalizzazione. Il controllo automatico individua duplicati e anomalie strutturali; non sostituisce la revisione pedagogica o madrelingua.

### Anomalie da correggere

- Domande ripetute con la stessa struttura e spiegazioni identiche.
- Opzioni segnaposto come `Opzione 4`.
- Nel gruppo polacco, 18 record hanno una risposta indicata che non compare fra le opzioni.
- Alcuni record richiedono un controllo semantico, non solo sintattico: ad esempio nel gruppo italiano compaiono quesiti sul plurale che sembrano avere come risposta l'articolo anziché il plurale richiesto.
- La distribuzione dei livelli e la progressione per età/difficoltà devono essere definite e validate.

## Problemi applicativi e asset

- La root contiene `index.html`, `bank.js`, `data.js`, `stories.js`, `manifest.webmanifest`, `sw.js` e questo README.
- Non esistono nel tree attuale le directory `assets/` e `icons/`, ma HTML, manifest e service worker fanno riferimento a file al loro interno.
- `index.html` carica `bank.js`, ma non carica `stories.js`: le storie non risultano quindi integrate nella schermata applicativa analizzata.
- I progressi vengono conservati in `localStorage`; l'esportazione JSON è utile, ma occorre migliorare validazione, ripristino e resilienza dei dati.
- Il PIN iniziale è `1234` e il codice stesso dichiara che protegge solo l'interfaccia: va mantenuta questa avvertenza e guidato il genitore al cambio PIN.
- Il service worker usa una cache versionata, ma l'installazione precache fallisce se anche un solo URL della lista non esiste. La lista include attualmente asset e icone mancanti.
- La disponibilità offline delle voci TTS dipende dalle voci installate sul dispositivo Android.

## Piano di lavoro

1. **Ripristino degli asset e identità visiva**: creare asset derivati dalla fotografia autorizzata caricata in chat, icone Android in più risoluzioni, schermata iniziale e avatar. Verificare che ogni URL esista e sia incluso nella cache.
2. **Interfaccia**: ridisegnare la home e i quattro mondi con palette luminosa, tipografia ad alto contrasto, componenti touch-friendly e animazioni rispettose delle preferenze di movimento ridotto.
3. **Motore didattico**: definire obiettivi e fasce di difficoltà; sostituire i record ripetitivi con quesiti originali; verificare che ogni risposta sia tra le opzioni e che spiegazione e risposta siano coerenti.
4. **Revisione linguistica**: controllo sistematico di polacco e inglese; segnalare separatamente gli elementi che richiedono revisione di un madrelingua.
5. **Persistenza e offline**: validare i backup importati, gestire versioni/migrazioni dei dati, rendere atomico e robusto il precache e testare aggiornamento e avvio senza rete.
6. **QA**: test automatici di unicità, opzioni, risposte, spiegazioni e copertura dei topic; poi test manuale su Samsung Galaxy Tab reale.

## Criteri di accettazione

- 400 quesiti validati e sostanzialmente distinti per ciascuna delle quattro aree.
- Nessun segnaposto, nessuna risposta corretta assente dalle opzioni, nessuna spiegazione incongruente.
- Interfaccia leggibile su tablet in orientamento verticale e orizzontale.
- Tutti gli asset locali presenti e precaricati con successo.
- Backup esportabile e importabile con validazione e messaggio chiaro.
- Test offline automatizzati e verifica finale sul tablet fisico.

## Limiti di questa verifica

Questo audit è stato eseguito sui file presenti nel repository GitHub. Non certifica la qualità di una revisione madrelingua, né l'effettivo comportamento offline e la persistenza sul Samsung Galaxy Tab fisico. Queste verifiche richiedono revisione umana e test sul dispositivo.


## Stato implementazione — primo lotto

Completato sul branch `work/verde-world-rebuild`:

- Aggiunto `theme.css` con palette fantasy chiara, titoli ad alto contrasto, mondi più leggibili, layout adattivo e rispetto di `prefers-reduced-motion`.
- Collegato il nuovo foglio stile a `index.html` senza riscrivere il motore applicativo.
- Aggiornati i colori di installazione in `manifest.webmanifest`.
- Riscritto `sw.js` per precaricare soltanto la shell verificata e non fallire per la mancanza di media opzionali; la navigazione usa la copia locale come fallback offline.
- Aggiunto `scripts/audit-bank.cjs` per rendere ripetibili i controlli strutturali su conteggi, duplicati, risposte e opzioni segnaposto.

### Da completare prima di una release

- Pubblicare nella repository gli asset binari della fotografia e le icone launcher; finché non sono presenti, i riferimenti immagine già in HTML non possono mostrare il ritratto.
- Eseguire lo script di audit in un ambiente Node e usare i risultati per ricostruire il database.
- Implementare la nuova banca dati, con controlli semantici e revisione linguistica umana.
- Verificare su Samsung Galaxy Tab installazione, cache offline, aggiornamenti e persistenza reale.

Questo lotto è una base di lavoro, non una release definitiva né una certificazione di funzionamento su dispositivo.
