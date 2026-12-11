# Installazione di VERDE'S WORLD su Samsung Galaxy Tab

## Scaricare direttamente l'APK dal tablet

La pipeline Android carica ora il file APK come **artefatto singolo non compresso**: non serve più scaricare ed estrarre uno ZIP. L'artefatto viene conservato fino a 90 giorni (nei limiti delle impostazioni GitHub del repository).

1. Sul Galaxy Tab aprire Chrome e visitare: https://github.com/verdedianascaglia-sudo/VERDE-S-WORLD
2. Toccare **Actions**.
3. Aprire il workflow **VERDE'S WORLD Android debug package**.
4. Selezionare il run più recente con stato verde **Success**. Se è ancora in esecuzione, attendere che finisca.
5. Scorrere fino a **Artifacts** e toccare **app-debug.apk**: il browser scarica direttamente il file APK.
6. Aprire **Archivio / My Files > Download** e toccare `app-debug.apk`.

Link diretto alla pagina dei run Android: https://github.com/verdedianascaglia-sudo/VERDE-S-WORLD/actions/workflows/android-debug.yml

Per scaricare l'artefatto è necessario essere autenticati su GitHub e avere accesso in lettura al repository. GitHub richiede l'accesso per i download degli artefatti Actions.

## Se il tablet blocca l'installazione con il controllo parentale

Un APK debug scaricato da GitHub è un'app installata da una fonte esterna, non da Google Play. Se Family Link, Samsung Kids o un'altra gestione familiare blocca l'installazione, non tentare di aggirare il blocco né disattivare le protezioni.

- Chiedere al genitore/amministratore del gruppo familiare di verificare la richiesta e autorizzare l'installazione, se le impostazioni lo consentono.
- Se il criterio familiare vieta le app da fonti esterne, l'APK GitHub non è il canale adatto: serve una distribuzione approvata tramite Google Play (test interno/chiuso o release), con pacchetto firmato stabilmente e account Play Console del proprietario.
- Una firma release, da sola, non annulla un divieto imposto da Family Link o da un criterio del dispositivo.
- In alternativa, una versione web/PWA pubblicata su HTTPS può essere aggiunta alla schermata Home da Chrome, ma va prima pubblicata su un hosting HTTPS e verificata sul tablet.

Non confermare un'installazione se il messaggio di sicurezza non è stato compreso: annotare il testo esatto e farlo verificare al genitore.

## Installare

1. Aprire `app-debug.apk` dalla cartella Download.
2. Se Android lo richiede, consentire a Chrome o My Files di installare app da questa origine specifica.
3. Tornare all'installazione e premere **Installa**.
4. Al termine premere **Apri**.

Non disattivare globalmente Play Protect. Se Android mostra un avviso, verificare che il file provenga dal repository VERDE-S-WORLD e dal run Android più recente completato con successo.

## Prima di aggiornare una versione già installata

- Aprire la vecchia app ed esportare un backup dall'Area genitore.
- Conservare il file JSON in una posizione privata.
- Le build debug CI possono usare una firma diversa. Se Android segnala un conflitto di firma, non disinstallare subito: la disinstallazione può cancellare i dati locali. Prima assicurarsi di avere un backup valido.

## Prova iniziale sul tablet

1. Aprire ciascuno dei quattro mondi.
2. Avviare almeno una missione in italiano, polacco, inglese e logica/matematica.
3. Verificare domanda, risposte, correzione, spiegazione, stelle e progressi.
4. Chiudere e riaprire l'app: verificare che i progressi restino.
5. Attivare la modalità aereo e provare avvio, navigazione e alcune missioni.
6. Provare export e import con un backup di prova, senza cancellare i progressi originali.
7. Controllare touch, dimensione del testo, audio, TTS e TalkBack.

## Stato e limiti

- Questo è un **APK debug per collaudo**, non una release firmata per distribuzione pubblica e non un AAB per Play Store.
- Il workflow costruisce il pacchetto Android e prova installazione/avvio in emulatore. Un esito verde dell'emulatore non sostituisce il test fisico sul Galaxy Tab.
- La revisione madrelingua indipendente di polacco e inglese e l'audit semantico completo dei 1.600 esercizi restano controlli editoriali distinti dai test automatici.
- La protezione nativa avanzata dell'Area genitore è rinviata e non è un blocco per questa prova: il genitore controllerà i progressi direttamente insieme a Verde.
