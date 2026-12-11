# Installazione di prova su Samsung Galaxy Tab

Questa procedura è per il pacchetto **APK debug** prodotto da GitHub Actions. Non è una release Play Store né un APK firmato con una chiave di distribuzione.

## Scaricare l'APK

1. Aprire il run Android più recente della branch `work/verde-world-rebuild` da GitHub Actions.
2. Attendere che lo step **Upload debug APK for device testing** sia completato e che il run abbia pubblicato l'artefatto `verdes-world-android-debug`.
3. Aprire la sezione **Artifacts** del run, scaricare l'artefatto ZIP e decomprimerlo. Il file da installare è `app-debug.apk`.
4. Verificare che il run corrisponda al commit che include la banca aggiornata. Non usare un artefatto di un run precedente se è disponibile una build più recente.

## Installare sul tablet

1. Trasferire `app-debug.apk` sul Galaxy Tab (USB, Quick Share o altro metodo locale).
2. Sul tablet aprire **Archivio / My Files**, individuare il file e toccarlo.
3. Se Android lo richiede, autorizzare temporaneamente l'installazione di app da quella specifica origine (per esempio My Files). Non disattivare globalmente Play Protect o altre protezioni.
4. Confermare **Installa**, attendere il completamento e aprire VERDE'S WORLD.

## Prima prova consigliata

- Avviare l'app e aprire ciascuno dei quattro mondi.
- Svolgere almeno un esercizio di lingua e uno di logica/matematica; verificare correzione, spiegazione, stelle e progressi.
- Chiudere e riaprire l'app per verificare la persistenza dei progressi.
- Attivare modalità aereo e ripetere l'avvio e alcuni esercizi per verificare l'uso offline.
- Provare esportazione backup e importazione su una copia di prova, senza cancellare i progressi originali.
- Controllare orientamento, dimensioni dei testi, tocchi, audio/TTS e navigazione su schermo tablet.

## Aggiornamenti e limiti del pacchetto debug

Le build debug generate su runner CI possono usare una chiave debug diversa. Se Android rifiuta l'aggiornamento per firma incompatibile, esportare prima il backup dall'app, disinstallare la versione precedente, installare il nuovo APK e importare il backup. La disinstallazione può cancellare i dati locali.

Il pacchetto debug non è firmato per distribuzione pubblica. Prima della pubblicazione serviranno una chiave di release custodita fuori dal repository, una build release/AAB e test di aggiornamento firmato.
