# Protocollo di installazione e collaudo Android

## Pacchetto disponibile

VERDE'S WORLD è una PWA web racchiusa in un'app Android tramite Capacitor 9. Il pacchetto disponibile per questa prova è un **APK debug**, generato in CI e non destinato alla distribuzione pubblica. Non è un APK release firmato né un Android App Bundle (AAB).

L'APK include localmente i file web dell'app (HTML, CSS, banca esercizi, storie, manifest, service worker e icone). Di conseguenza, il primo avvio dell'APK non dovrebbe richiedere una connessione Internet per caricare la schermata e i contenuti inclusi. Le voci TTS possono invece dipendere dai pacchetti vocali installati e/o dalla rete.

La PWA aperta tramite URL HTTPS in Chrome è un percorso distinto: per installazione e precache iniziale può essere necessaria la rete.

## Prove sul Samsung Galaxy Tab

Prima di iniziare:
- annotare modello del tablet e versione Android;
- mantenere disponibile una copia del backup esistente; non disinstallare una versione precedente prima di aver esportato i progressi;
- scaricare l'APK dall'artefatto del run indicato sotto e verificare che corrisponda al commit previsto.

| ID | Prova | Criterio di accettazione |
|---|---|---|
| AND-01 | Installazione APK | Installazione completata senza disattivare globalmente le protezioni Android |
| AND-02 | Primo avvio offline | Schermata iniziale e contenuti inclusi si aprono senza rete |
| AND-03 | Quattro mondi | Tutti i mondi sono accessibili e mostrano missioni |
| AND-04 | Esercizi | Almeno una risposta per area; correzione, spiegazione, stelle e progressi coerenti |
| AND-05 | Livelli iniziali | Ogni argomento mostra domande giocabili e il livello effettivamente caricato |
| AND-06 | Persistenza | Chiudere forzatamente e riaprire: progressi conservati |
| AND-07 | Modalità aereo | Avvio, navigazione e missioni continuano a funzionare |
| AND-08 | Riavvio tablet | App e progressi disponibili dopo il riavvio, anche offline |
| AND-09 | Backup export | JSON creato e salvato in una posizione scelta |
| AND-10 | Backup import | Ripristino su dati di prova; PIN locale non sovrascritto dal file |
| AND-11 | Schermo e input | Orientamento, ridimensionamento, touch e tastiera senza controlli tagliati |
| AND-12 | Accessibilità | TalkBack legge titoli, domande, risposte e feedback in ordine comprensibile |
| AND-13 | Audio | TTS italiano, polacco e inglese; fallback chiaro se una voce non è disponibile |
| AND-14 | Aggiornamento | Comportamento verificato con una nuova build; se la firma debug cambia, backup prima di reinstallare |
| AND-15 | Privacy | Nessun PIN incluso nel backup; non condividere JSON o screenshot con dati del minore |

Per la prova offline, disattivare la rete dopo l'installazione e verificare separatamente il primo avvio, la navigazione e una missione. Se una funzione dipende da rete o TTS, annotarla senza confonderla con il caricamento dei contenuti locali.

## Evidenze

Registrare PASS/FAIL/BLOCKED, data, modello, versione Android, identificativo del run e note. Gli screenshot devono evitare nomi, PIN, progressi personali o altri dati identificativi. Non allegare backup reali.

## Stato verificato della build

- Run Android: https://github.com/verdedianascaglia-sudo/VERDE-S-WORLD/actions/runs/48756318622
- Commit della build: `d4ad54af40c622f530ae540c0cc2899a03009f2b`.
- Artefatto: `verdes-world-android-debug`, 4.332.521 byte; caricato 11 dicembre 2026, scadenza 25 dicembre 2026. APK build include gli ultimi aggiornamenti della banca esercizi presenti al commit indicato.
- Gradle `assembleDebug`: PASS.
- Upload APK: PASS.
- Installazione ADB: `Success`; comando di avvio eseguito. Test complessivo emulatore: FAIL, con ANR di servizi Android di sistema e un controllo shell difettoso nello script CI. Corretto lo script nel commit successivo; attendere il nuovo run per un risultato valido.
- Installazione fisica su Samsung Galaxy Tab: non ancora eseguita.
- APK release/AAB firmato: non disponibile.
- Android Keystore/BiometricPrompt: non implementato; il PIN JavaScript resta un blocco locale dell'interfaccia, non autenticazione forte.

I test simulati in CI non sostituiscono le prove sul dispositivo reale.
