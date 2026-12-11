# Installazione di prova su Samsung Galaxy Tab

Questa procedura installa il pacchetto **APK debug** prodotto da GitHub Actions. È una build di collaudo, non una release Play Store e non un APK firmato con una chiave di distribuzione.

## Scaricare il pacchetto

1. Aprire il run Android: https://github.com/verdedianascaglia-sudo/VERDE-S-WORLD/actions/runs/48756318622
2. Nella sezione **Artifacts**, scaricare `verdes-world-android-debug` (file ZIP).
3. Estrarre lo ZIP: il file da installare è `app-debug.apk`.
4. Verificare che il run sia quello previsto: commit `d4ad54af40c622f530ae540c0cc2899a03009f2b`. Non usare un APK di un run precedente.

L'artefatto del run `48756318622` è stato caricato il 11 dicembre 2026 ed è disponibile fino al 25 dicembre 2026 (4.332.521 byte).

## Prima di installare o aggiornare

- Se sul tablet è già presente una versione dell'app, aprirla ed esportare un backup dall'Area genitore.
- Conservare il JSON in una posizione privata. Non inviarlo in chat pubbliche o repository.
- Non disinstallare la versione esistente prima di aver verificato che il backup sia stato creato e sia leggibile.

Le build debug generate in CI possono essere firmate con una chiave debug diversa. Se Android rifiuta l'aggiornamento per firma incompatibile, la disinstallazione della vecchia app può cancellare i dati locali: procedere solo dopo il backup.

## Installare

1. Trasferire `app-debug.apk` sul Galaxy Tab tramite USB, Quick Share o altro metodo locale.
2. Aprire **Archivio / My Files**, individuare il file e toccarlo.
3. Se richiesto, autorizzare temporaneamente l'installazione da quella specifica origine (per esempio My Files). Non disattivare globalmente Play Protect o altre protezioni.
4. Toccare **Installa**, attendere il completamento e aprire VERDE'S WORLD.

L'APK contiene già i file web dell'app: il primo avvio e i contenuti inclusi dovrebbero funzionare anche senza Internet. Le voci vocali TTS possono dipendere dai pacchetti lingua installati o dalla rete.

## Prova iniziale

1. Aprire ciascuno dei quattro mondi.
2. Avviare almeno una missione in italiano, polacco, inglese e logica/matematica.
3. Verificare domanda, quattro risposte, correzione, spiegazione, stelle e progressi.
4. Chiudere forzatamente e riaprire l'app: i progressi devono restare.
5. Attivare la modalità aereo e ripetere avvio, navigazione e alcune missioni.
6. Provare export e import usando un backup di prova, senza cancellare i progressi originali.
7. Controllare orientamento, dimensione del testo, touch, tastiera, audio e TalkBack.

Se un problema compare, annotare modello del tablet, versione Android, fase e messaggio mostrato. Non condividere PIN, backup reali o screenshot con dati personali.

## Limiti

- APK debug: solo per test, non per distribuzione pubblica.
- Nessun APK release firmato o AAB è attualmente disponibile.
- La build Gradle e il caricamento dell'APK del run `48756318622` sono PASS; il test automatico nell'emulatore è terminato con FAIL: `adb install` ha restituito `Success` e il comando di avvio è stato eseguito, ma l'emulatore CI ha mostrato ANR dei servizi Android di sistema e il controllo del processo si è interrotto per un errore di shell nello script. Non è quindi una prova valida di avvio stabile dell'app. Il collaudo fisico sul Galaxy Tab è da eseguire.
- La protezione nativa avanzata dell'Area genitore è esplicitamente rinviata e non è un blocco per questa prova: il genitore controllerà direttamente i progressi insieme a Verde. Il PIN attuale resta un semplice blocco locale dell'interfaccia.
