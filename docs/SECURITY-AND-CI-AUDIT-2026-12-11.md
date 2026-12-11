# Audit tecnico e sicurezza — 11 dicembre 2026

## Modifica CI
- Aggiornate le action da `actions/checkout@v4` e `actions/setup-node@v4` a `@v5`.
- Aggiornato Node.js usato nei job da 20 a 24.
- Commit: `b7e64f70cf6aecc375c5cf51911cb56f9ec0e143`.
- GitHub Actions run: [48730326958](https://github.com/verdedianascaglia-sudo/VERDE-S-WORLD/actions/runs/48730326958).
- Esito: entrambi i job superati (smoke test avvio/gioco; gate editoriale/strutturale).

## Correzione del PIN predefinito — implementata, non equivalente a sicurezza forte
- Rimossa la visualizzazione del PIN `1234` e il fallback automatico a quel valore.
- Al primo accesso l'area genitore richiede la creazione e la conferma di un PIN personale da 4 a 8 cifre.
- Gli stati legacy con PIN `1234` vengono trattati come non configurati e richiedono una nuova impostazione.
- I backup continuano a escludere il PIN; l'importazione di backup senza PIN conserva il PIN già configurato sul dispositivo, oppure lascia la configurazione in sospeso se il dispositivo è nuovo.
- Gate e smoke test verificano il primo avvio, la configurazione, il rifiuto del PIN noto e la compatibilità dei backup legacy.

Limite residuo importante: il PIN resta memorizzato in chiaro nel `localStorage` e la logica di controllo è nel client. È un blocco di interfaccia per uso familiare, non un'autenticazione resistente a chi può leggere/modificare il browser, il dispositivo o il codice della PWA. La PR deve restare draft fino a test e valutazione di sicurezza ulteriori.

## Limiti di verifica
- Il gate automatico controlla struttura, opzioni, risposte, livelli, argomenti e sintassi; non prova la correttezza semantica di tutti i quesiti.
- Nessuna revisione indipendente madrelingua/pedagogica è stata eseguita.
- Offline, cache, storage e import/export sono simulati nei test automatizzati.
- Restano da provare Chrome Android reale, installazione PWA, modalità aereo, riavvio, TTS offline e tablet Samsung Galaxy Tab.
- La foto personale non è presente nel tree corrente secondo i controlli documentati; la cronologia Git precedente non è stata riscritta e richiede un audit dedicato prima della pubblicazione pubblica.


## Verifica automatica dopo la correzione PIN
- Commit testato: `37ef2ff77189e25541f36bec745bff503cd190bc`.
- GitHub Actions run `48731771484`: completata con successo; entrambi i job sono verdi.
- Lo smoke test verifica primo avvio senza PIN predefinito, creazione/conferma del PIN personale, invalidazione del vecchio `1234`, esportazione senza PIN, ripristino valido, rifiuto di backup malformati e troppo grandi, conservazione del PIN locale quando il backup non lo contiene.
- Il gate editoriale aggiunge il controllo contro spiegazioni identiche normalizzate.
- Questi test sono simulati in CI e non sostituiscono il collaudo Android/Chrome e Galaxy Tab.


## Verifica privacy della funzione foto storica
- La lista dei file modificati nella PR corrente non contiene file raster personali; il tree corrente usa soltanto una mascotte SVG generica.
- Nel vecchio `index.html` esaminato (commit storico `bee328f`) era presente una funzione di scelta foto: `FileReader` caricava l'immagine, la ridimensionava e salvava il risultato JPEG come data URL nel `localStorage` del browser (chiave `verde2`).
- Nei file e nei commit iniziali ispezionati non è stata trovata una data URI incorporata né un file immagine separato; questo non equivale a una scansione forense esaustiva di ogni oggetto Git raggiungibile.
- Non è stata riscritta la cronologia Git. Il codice storico della funzione foto può restare consultabile nei vecchi commit, ma il codice non contiene di per sé la fotografia caricata dal dispositivo.
- Esito: nessuna immagine personale trovata nei file esaminati; audit completo della cronologia e di eventuali upload separati resta da chiudere prima di una pubblicazione pubblica.


## Ultimo ciclo di verifica — 11 dicembre 2026
- Commit: `f3644eb033add699f9728d9da195c98d3e1bc93b`.
- GitHub Actions run `48732299215`: entrambi i job completati con successo.
- Smoke test: il PIN `1234` è rifiutato sia al primo setup sia nel cambio PIN; un PIN personale valido viene salvato; i backup e i test offline simulati continuano a superare.
- Gate strutturale: controlla ora anche sequenza degli ID `area-0001`–`area-0400`, esattamente quattro opzioni stringa per record, tipo `choice`, livelli 1–3 e assenza di spiegazioni identiche normalizzate.


## Verifica accesso Area genitore — esito CI
- Smoke test aggiornato per verificare lo stato visibile dell'area genitore: `1234` non sblocca l'area, il PIN personale configurato la sblocca.
- GitHub Actions run `48733056561` sul commit `d06d2eaf3fa5620effdfb1a5586203a547c26e12`: entrambi i job superati.
- Il controllo è simulato in ambiente Node/DOM fittizio; la prova reale sul tablet resta necessaria.


## Conferma cambio PIN e avviso sul livello di protezione — 11 dicembre 2026

- Il cambio del PIN nell'Area genitore richiede ora la conferma del nuovo codice; i campi vengono svuotati dopo il salvataggio.
- Lo smoke test verifica che due valori non coincidenti non modifichino il PIN corrente e che la coppia corretta lo aggiorni.
- L'interfaccia chiarisce che il PIN limita l'accesso casuale alla schermata, ma non protegge i dati da chi può accedere tecnicamente al browser/dispositivo.
- Limite non risolto: PIN ancora in chiaro nel localStorage e verifica lato client. Non va usato per proteggere dati sensibili o come controllo di accesso forte.
- GitHub Actions run `48739253130`: gate editoriale/strutturale e smoke test completati con successo (2/2).
