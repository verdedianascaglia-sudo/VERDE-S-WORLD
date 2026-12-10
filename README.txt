VERDE'S WORLD – pacchetto PWA iniziale

CONTENUTO
- index.html: applicazione educativa interattiva.
- manifest.webmanifest: configurazione installazione.
- sw.js: cache offline.
- icons/: icone dell'app.

FUNZIONI IN QUESTA VERSIONE
- Quattro mondi e missioni demo in italiano, polacco, inglese e logica.
- Correzione immediata e spiegazioni.
- Ripetizione adattiva degli errori (prima implementazione).
- Stelle, conteggio missioni e progressi per argomento.
- Audio tramite sintesi vocale del browser, se la voce è disponibile.
- Area genitore con PIN iniziale 1234, statistiche, modifica PIN ed esportazione dati.
- Salvataggio locale sul dispositivo.

INSTALLAZIONE COME APP ANDROID
Per installare una PWA con icona e modalità app su Samsung, i file devono essere pubblicati su un indirizzo HTTPS.
1. Caricare TUTTO il contenuto della cartella su un hosting statico HTTPS (ad esempio GitHub Pages o Netlify).
2. Aprire l'indirizzo con Chrome sul Samsung Galaxy Tab.
3. Menu ⋮ > “Installa app” oppure “Aggiungi a schermata Home”.
4. Confermare. Aprire l'icona Verde's World.
5. Dopo la prima apertura online, verificare offline attivando la modalità aereo.

IMPORTANTE
Questa è una prima versione funzionante di base, non il prodotto completo da 1.200 esercizi. Gli esercizi inclusi sono un campione iniziale da testare; il database completo, la validazione linguistica di tutti i contenuti, audio/dettati vocali più evoluti, animazioni e test approfonditi su tablet sono fasi successive.
I progressi sono salvati nel localStorage del browser/app e possono essere persi cancellando i dati del browser. Esportarli periodicamente dall'area genitore.
Il PIN iniziale 1234 è una protezione semplice dell'interfaccia, non una sicurezza crittografica.
