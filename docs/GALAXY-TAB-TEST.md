# Collaudo manuale — Samsung Galaxy Tab

Questo protocollo va eseguito sul tablet reale dopo la pubblicazione HTTPS della build candidata. GitHub Actions non può sostituire queste prove.

## Preparazione
- [ ] Annotare modello Galaxy Tab, versione Android/One UI, browser e versione.
- [ ] Verificare che data e ora del tablet siano corrette.
- [ ] Aprire l'app da Chrome aggiornato usando l'URL HTTPS definitivo.
- [ ] Attendere il caricamento completo della home, dei quattro mondi, delle sei storie e della mascotte SVG generica.
- [ ] Chiudere e riaprire una volta l'app con rete attiva per consentire l'installazione/attivazione del service worker.
- [ ] Installare l'app dal menu di Chrome (Install app / Aggiungi a schermata Home, secondo la versione).

## Prova offline
- [ ] Aprire l'app installata online e visitare una missione in ciascuno dei quattro mondi.
- [ ] Aprire almeno una storia in italiano, una in polacco e una in inglese.
- [ ] Attivare modalità aereo e verificare che Wi-Fi e dati mobili siano disattivati.
- [ ] Chiudere completamente l'app dalla schermata delle app recenti.
- [ ] Avviare l'app dall'icona della schermata Home.
- [ ] Verificare che home, immagini, mondi, banca esercizi e storie si aprano senza rete.
- [ ] Completare una missione in modalità aereo e controllare che le stelle/progressi cambino.
- [ ] Riaprire l'app ancora offline e verificare che i progressi appena effettuati siano presenti.

## Prova salvataggio e ripristino
- [ ] Con rete attiva, aprire Area genitore e, al primo avvio, creare e confermare un PIN personale da 4 a 8 cifre (il codice predefinito `1234` non è più accettato).
- [ ] Completare una missione e annotare stelle, missioni e percentuale del mondo.
- [ ] Esportare un backup JSON e verificare che compaia nei Download/Files.
- [ ] Copiare il backup in una posizione sicura esterna al browser.
- [ ] Aprire il JSON e verificare che non contenga il campo `pin`.
- [ ] Sullo stesso dispositivo, importare il backup e verificare che il PIN locale resti invariato.
- [ ] Se si ripristina su un altro dispositivo, ricordare che il PIN non viene trasferito: il nuovo dispositivo richiede la creazione di un nuovo PIN personale al primo accesso.
- [ ] Verificare che il PIN errato non apra l'area genitore.
- [ ] Importare il backup esportato e verificare che stelle, missioni, errori e progressi siano ripristinati.
- [ ] Provare a importare un file JSON non valido: l'app deve rifiutarlo senza cancellare i progressi correnti.
- [ ] Chiudere forzatamente e riaprire l'app, anche con rete disattivata, verificando di nuovo i dati.

## Audio e usabilità
- [ ] Verificare il pulsante Ascolta in italiano, polacco e inglese.
- [ ] Verificare la disponibilità delle voci TTS offline; le voci dipendono dai pacchetti vocali installati su Android.
- [ ] Provare orientamento verticale e orizzontale, dimensioni testo e leggibilità.
- [ ] Verificare che i pulsanti siano utilizzabili da Verde e che feedback e spiegazioni siano leggibili.
- [ ] Attivare TalkBack e verificare ordine di lettura, etichette dei pulsanti e annuncio di domande/feedback.
- [ ] Aumentare la dimensione del testo nelle impostazioni Android e controllare che contenuti e pulsanti non si sovrappongano.
- [ ] Verificare che le animazioni rispettino l'impostazione Android di riduzione animazioni, se disponibile.

## Esito da registrare
Compilare per ogni punto: PASS / FAIL / NON PROVATO, con modello dispositivo, browser, versione, data e note. Non segnare la build come definitiva se un test essenziale fallisce o resta non provato.

**Nota:** questo documento è una procedura di prova, non un verbale di collaudo già eseguito.
