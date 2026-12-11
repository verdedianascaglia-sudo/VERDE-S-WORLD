# Protocollo di installazione e collaudo Android

## Tipo di pacchetto disponibile
VERDE'S WORLD resta una PWA web impacchettata in un wrapper Capacitor 9 per i test Android. È stato generato un APK debug non firmato per collaudo; non è un APK release firmato né un AAB. Il pacchetto debug non deve essere distribuito pubblicamente. L'installazione da Chrome della PWA HTTPS è un percorso distinto dal test dell'APK.

## Prerequisiti
- Samsung Galaxy Tab aggiornato e con spazio libero sufficiente.
- Chrome aggiornato.
- APK debug scaricato dall'artefatto Actions per il test locale, oppure URL HTTPS approvato per il test PWA.
- Backup JSON iniziale e dispositivo connesso a Internet per il primo caricamento.
- Annotare modello, versione Android, versione Chrome, data e commit distribuito.

## Prove obbligatorie sul dispositivo reale
| ID | Prova | Criterio di accettazione |
|---|---|---|
| AND-01 | Aprire URL HTTPS | Home caricata senza errori o risorse mancanti |
| AND-02 | Installare/Aggiungere a Home | Icona e nome corretti; apertura standalone |
| AND-03 | Aprire i quattro mondi | Tutti accessibili e contenuti visibili |
| AND-04 | Completare una missione per area | Risposte, correzioni, spiegazioni e stelle coerenti |
| AND-05 | Ruotare schermo e ridimensionare | Nessun controllo tagliato o sovrapposto |
| AND-06 | Attivare modalità aereo dopo il primo avvio | Shell e contenuti precache funzionanti; annotare eventuali limiti |
| AND-07 | Chiudere e riaprire l'app offline | Progressi conservati |
| AND-08 | Riavviare il tablet offline | App riapribile e progressi presenti |
| AND-09 | Esportare backup | File JSON scaricato e leggibile |
| AND-10 | Ripristinare backup | Progressi ripristinati; PIN locale non sovrascritto |
| AND-11 | TalkBack | Ordine di lettura, etichette, focus e feedback comprensibili |
| AND-12 | Audio italiano/polacco/inglese | Lingua/voce corrette; fallback chiaro se assente |
| AND-13 | Tastiera e touch | Campi e pulsanti utilizzabili senza precisione eccessiva |
| AND-14 | Aggiornamento versione | Nuova versione caricata senza cache obsoleta |
| AND-15 | Dati e privacy | Nessun dato personale inatteso nel backup o nelle schermate pubbliche |

## Evidenze da conservare
Registrare esito PASS/FAIL/BLOCKED, data, dispositivo, versione, commit, note e screenshot non contenenti dati personali. Non includere PIN, backup reali o fotografie identificative nei report.

## Stato corrente
- PWA: configurata nel repository.
- APK debug: generato tramite Capacitor CI; workflow aggiornato per installazione e verifica del processo in emulatore Android API 35. Il workflow attuale carica l'APK prima del test emulatore e limita il test a 15 minuti. Run più recenti: `48746761316` (in corso); nessun PASS emulatore è ancora registrato.
- APK release/AAB: non generato né firmato.
- Installazione reale su Samsung Galaxy Tab: non eseguita.
- TalkBack e verifica delle voci offline: non eseguiti.
- I test simulati in CI non sostituiscono questo protocollo.


## Artefatto debug per collaudo manuale

- Run: https://github.com/verdedianascaglia-sudo/VERDE-S-WORLD/actions/runs/48746761316
- Artefatto: `verdes-world-android-debug`, 4.331.594 byte.
- SHA-256: `cafa7ad6f8c6cc85d31a24a2f03ea91d8b8d74b3adc446aca8d57a7d5a40bb91`.
- Scadenza: 25 dicembre 2026.
- È una build debug. Prima di distribuirla, verificare installazione e funzionamento su dispositivo di prova; non è una release firmata per pubblicazione.


## Aggiornamento emulatore — verifica run precedenti

- Run `48745168330`: build Gradle e generazione APK PASS; step emulatore FAIL per timeout di avvio (`emulator-5554` non trovato). È un problema di avvio dell'ambiente CI, non un errore di compilazione dell'app.
- Run successivo `48746761316`: APK debug compilato e artefatto caricato; lo step emulatore risultava ancora in corso all'ultima verifica. Nessun PASS emulatore viene dichiarato fino alla conclusione del run.
- Artefatto debug: 4.331.594 byte, disponibile fino al 25 dicembre 2026. Non è firmato per distribuzione.


## Stato build dopo l'ultimo lotto di contenuti

- Quality gate successivo alla diversificazione: run `48748363526`, entrambi i job PASS sul commit `4d7780913daf02fbd10edc4643b7e2fb1b6dc4e6`.
- Build Android sul commit contenente la nuova banca: run `48748247658`. All'ultima verifica lo step Gradle `assembleDebug` era ancora in corso; artefatto e test emulatore non risultavano ancora disponibili per quel run.
- Il precedente APK debug già caricato resta un artefatto di test del commit precedente, non una release e non prova l'installazione della banca aggiornata.


## APK aggiornato pronto per la prova su Galaxy Tab — 11 dicembre 2026

- Run Android: `48754201480` — https://github.com/verdedianascaglia-sudo/VERDE-S-WORLD/actions/runs/48754201480
- Artefatto: `verdes-world-android-debug`, dimensione 4.332.101 byte, disponibile fino al 25 dicembre 2026.
- Build Gradle: PASS; upload artefatto: PASS. Il file da installare dopo aver scaricato e decompresso lo ZIP è `app-debug.apk`.
- L'ultimo step CI di installazione/avvio emulatore era ancora in corso al momento dell'aggiornamento. L'artefatto è già disponibile e può essere installato manualmente sul tablet; il test fisico resta da eseguire dall'utente.
- Istruzioni complete: `docs/INSTALL-GALAXY-TAB.md`.
