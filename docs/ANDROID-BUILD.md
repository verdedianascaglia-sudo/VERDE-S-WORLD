# Build Android — primo APK di collaudo

## Tecnologia
La PWA viene impacchettata con Capacitor 9. Il progetto Android è generato in CI a partire dai file web correnti; il wrapper non converte l'app in un'applicazione nativa completa e non fornisce da solo autenticazione forte. Capacitor richiede Node 24 o superiore e Android SDK/Android Studio per il target Android; il progetto Android può essere generato con `npx cap add android` e sincronizzato con `npx cap sync`. Riferimenti: documentazione ufficiale Capacitor [ambiente](https://capacitorjs.com/docs/getting-started/environment-setup), [installazione](https://capacitorjs.com/docs/getting-started) e [Android](https://capacitorjs.com/docs/android).

## Flusso CI
Il workflow `.github/workflows/android-debug.yml` ha generato con successo un APK debug sul commit `c95d6603f54a27c71914a217291567709cd6a44e` (run Actions `48742486336`; artefatto `verdes-world-android-debug`, circa 4,3 MB, retention 14 giorni).

Il workflow:
1. installa le dipendenze Capacitor;
2. copia gli asset web in `www/`;
3. genera il progetto Android;
4. sincronizza gli asset;
5. esegue `assembleDebug`;
6. installa e avvia l'APK in un emulatore Android API 35; verifica che il processo resti attivo e raccoglie logcat in caso di errore;
7. pubblica l'APK debug come artefatto GitHub Actions per 14 giorni, solo dopo il completamento del controllo emulator;
8. se il test emulatore fallisce, carica un artefatto diagnostico separato (logcat), quando disponibile.

## Stato della verifica del 11 dicembre 2026
Il run `48742486336` ha completato la compilazione APK, ma il suo job registrato contiene solo gli step fino all'upload dell'APK: non include l'esecuzione dell'emulatore. Non va quindi usato come prova del test Android API 35. Il workflow è stato aggiornato nel commit `c8df3b7b660bef6dd38ccf365b1798a5046ae2cf` per rendere esplicita la verifica del processo e conservare log diagnostici. Il nuovo esito deve essere letto dal successivo run Actions e non è anticipabile.

Il workflow si attiva manualmente o quando cambiano file applicativi sul branch `work/**`.

## Limiti del primo artefatto
- È un APK debug per test interni, non una release firmata per distribuzione.
- Non è un AAB per Google Play.
- Non contiene una configurazione di firma release né segreti.
- Non sostituisce installazione e prova su Samsung Galaxy Tab.
- La generazione del progetto in CI deve essere verificata al primo run; il successo della PWA non garantisce quello del wrapper nativo.
- La protezione dell'area genitore rimane quella della PWA finché non viene implementata una componente nativa con Android Keystore/BiometricPrompt.

## Collaudo
Installare l'APK debug solo su un dispositivo di test. Eseguire il protocollo in `ANDROID-DEVICE-ACCEPTANCE.md`, registrare modello, Android, WebView/Chrome, commit e risultato di ogni test. Non inserire APK debug in una release pubblica.


## Aggiornamento 11 dicembre 2026 — run più recente

- Quality gate sul commit `0de02f46926d21b946decec31016e5429f4d8b9e`: entrambi i job completati con successo (smoke test di avvio/gioco; gate editoriale/strutturale, inclusa la coerenza della coda semantica).
- Run Android `48745168330`: generazione e sincronizzazione del progetto Capacitor completate; build APK ancora in esecuzione all'ultima verifica. Installazione/avvio in emulatore non ancora iniziati; nessun PASS emulator attribuito.
- Il run Android precedente `48743998944` non ha fornito un esito conclusivo del test emulatore al momento della verifica.
- La firma release richiede una chiave custodita fuori dal repository e segreti Actions configurati dal proprietario. Procedura e prerequisiti in `docs/ANDROID-RELEASE-SIGNING.md`.


## Aggiornamento QA — 11 dicembre 2026

Sul commit `50cb9cda708d713767517c9a36f493d7d8fc65c4` entrambi i job di qualità sono PASS:
- smoke test: tutte le 6 storie completate, progressi salvati, PIN di primo utilizzo e backup verificati; import di backup malformati o sovradimensionati non altera i progressi; test offline del service worker superato (shell precached, navigation fallback, richieste cross-origin ignorate, cache di altre app preservate);
- gate strutturale: 1.600 esercizi; 136 record in 8 famiglie candidati semanticamente ripetitivi, coda senza ID mancanti o obsoleti;
- controlli contenuti: 400 esercizi PL e 400 EN scansionati, zero marker di contaminazione linguistica; 148 controlli aritmetici, zero discrepanze.

La correzione di import che conserva il PIN locale è inclusa e il test relativo è passato. I test sono automatici e non sostituiscono revisione madrelingua, pedagogica o prova fisica.

## Stabilizzazione build Android

Una build precedente è fallita per risposte HTTP 429 (rate limit) da Maven Central, non per un errore di compilazione del codice dell'app. Il workflow è stato aggiornato con cache delle dipendenze Gradle e tre tentativi con attesa progressiva per gli errori transitori. Il nuovo run `48746170940` è ancora in fase di configurazione Android SDK; il test emulatore non ha ancora un esito. Un run precedente aveva compilato l'APK ma il test emulator non era terminato: non lo considero PASS.


## Stato aggiornato dopo il lotto di problemi a gruppi uguali

- La coda semantica è stata ulteriormente ridotta a **131 record in 8 famiglie** dopo cinque riscritture contestuali; il gate CI sul commit `1283240bd0349bc72fc0efd130643da5c8734eda` ha confermato zero ID mancanti/obsoleti e tutti i controlli di contenuto superati.
- Il nuovo run Android `48746360966` include il workflow con cache Gradle e retry; alla verifica la build APK era ancora in corso, quindi non esiste ancora un esito emulator da attribuire.


## Distribuzione anticipata dell'APK debug — 11 dicembre 2026

Il workflow ora carica l'artefatto APK debug immediatamente dopo la compilazione e prima del test emulatore. In questo modo il pacchetto di prova rimane disponibile anche se l'avvio dell'emulatore impiega troppo tempo o fallisce. Il file resta non firmato per distribuzione: serve solo a collaudi tecnici. Il run `48746669321` è stato avviato con questa modifica ed è ancora in corso; nessun esito di build/emulatore è ancora attribuito.


## Controllo emulatore con timeout controllato

Il runner emulatore ora usa configurazione headless esplicita (GPU software, niente audio/animazioni/snapshot) e timeout di 15 minuti per il singolo passaggio. Questo evita che il job resti indefinitamente bloccato; un timeout resta un fallimento del test, non un PASS. Il workflow pubblica l'APK debug prima del test emulatore, così l'artefatto resta disponibile anche se il test fallisce.


## Artefatto debug disponibile — run 48746669321

- Upload artifact completato prima del test emulatore: `verdes-world-android-debug`.
- Dimensione: 4.331.595 byte.
- SHA-256 dichiarato da GitHub Actions: `6eccbfd81fe5848253c9f784cbe3a5152c685f80072ff59e488f881320fc8c93`.
- Scadenza prevista dell'artefatto: 25 dicembre 2026.
- Run: https://github.com/verdedianascaglia-sudo/VERDE-S-WORLD/actions/runs/48746669321
- La compilazione e l'upload dell'APK sono riusciti. Il passaggio di installazione/avvio in emulatore è ancora in corso; questo non è un esito di accettazione. È un APK debug, non un APK release firmato con chiave di distribuzione né un AAB.


## Artefatto APK debug aggiornato — run 48746761316

- Artefatto caricato prima del test emulatore: `verdes-world-android-debug`.
- Dimensione: 4.331.594 byte; SHA-256: `cafa7ad6f8c6cc85d31a24a2f03ea91d8b8d74b3adc446aca8d57a7d5a40bb91`.
- Scadenza prevista: 25 dicembre 2026.
- Run: https://github.com/verdedianascaglia-sudo/VERDE-S-WORLD/actions/runs/48746761316
- Build e upload completati; installazione/avvio emulatore ancora in corso. Il pacchetto è debug, non release firmata.


## Aggiornamento collaudo Android — 11 dicembre 2026

- Run GitHub Actions `48820251860`, commit `7c68f3188cb928d9aa10b2e572ad9c7e4ba35184`: build APK debug, upload artefatto, installazione nell'emulatore e avvio di `com.verdesworld.app/.MainActivity` tutti completati con successo.
- Lo smoke test ha verificato che il processo dell'app era attivo e che MainActivity era in primo piano. Il precedente timeout di avvio è stato risolto correggendo il nome del componente Android e rendendo asincrona l'attesa.
- Artefatto APK debug: `app-debug.apk`, ID artefatto `16542455716`, circa 4,7 MB. È un APK debug per collaudo, non una release firmata.
- Il successivo run `48823122867` sta ricompilando il pacchetto con gli ultimi contenuti PL/EN e cache PWA v37; il suo test emulator deve ancora terminare.
- L'utente riferisce che la PWA è stata provata sul Samsung Galaxy Tab e sembra funzionare. La verifica offline e backup/ripristino sul tablet fisico resta da completare.