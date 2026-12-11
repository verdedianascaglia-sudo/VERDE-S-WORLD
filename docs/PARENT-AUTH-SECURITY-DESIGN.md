# Sicurezza dell'area genitore — requisiti Android nativi

## Stato verificato

L'area genitore attuale è implementata in JavaScript dentro `index.html`. Il PIN è salvato in `localStorage` insieme ai progressi e il controllo avviene confrontando stringhe nel browser. Il testo dell'interfaccia già avverte che il PIN limita l'accesso casuale, ma non protegge i dati da chi può ispezionare o modificare il browser.

**Non è stata implementata un'integrazione Android Keystore/BiometricPrompt.** Non aggiungere un prompt biometrico puramente cosmetico e non dichiarare sicura l'area genitore solo perché un plugin restituisce `authenticated: true`: codice JavaScript modificabile potrebbe aggirare un controllo che protegge soltanto la visualizzazione.

## Confine di fiducia richiesto

Per una protezione Android significativa, le operazioni riservate devono essere autorizzate nel codice nativo, non soltanto nascoste nel DOM.

1. Un plugin Capacitor Android dedicato espone API minime per autenticare e svolgere operazioni genitore.
2. Il plugin usa AndroidX BiometricPrompt con credenziale del dispositivo come fallback, se consentito dalla policy.
3. Una chiave non esportabile generata in Android Keystore protegge un segreto di verifica o i dati riservati. Preferire AES-GCM per cifratura autenticata; associare IV e versione del formato ai dati.
4. Se si mantiene un PIN applicativo, derivarne il verificatore nel codice nativo con KDF lenta e salt casuale; non restituire il PIN, la chiave o il verificatore al WebView. Applicare ritardo progressivo e limiti ai tentativi.
5. Le operazioni privilegiate (modifica impostazioni, reset, eventuale accesso a dati parent-only) devono essere eseguite dal plugin dopo autenticazione. Non affidarsi a un booleano JavaScript o a un token statico memorizzato in localStorage.
6. Il livello web deve usare un adattatore: su Android delega al plugin; su PWA/browser mantiene soltanto un avviso di protezione limitata. In caso di plugin assente o errore, non presentare la modalità browser come equivalente a quella nativa.

## Criteri di accettazione prima di dichiarare completato

- Test unitari nativi per primo avvio, enrollment, autenticazione riuscita/negata, annullamento, lockout, chiave invalidata e recupero dopo riavvio.
- Test strumentali su emulatore API supportata per BiometricPrompt e fallback credenziale.
- Test che chiamate dirette dal JavaScript alle API privilegiate senza autenticazione siano rifiutate.
- Test che dati cifrati non siano decifrabili senza la chiave Keystore e che il backup non contenga PIN, chiavi o verificatori.
- Test reinstallazione/clear-data: comportamento esplicito quando la chiave Keystore non è più disponibile.
- Revisione del threat model e verifica su Samsung Galaxy Tab reale, inclusi dispositivi senza biometria configurata.
- Nessun segreto di firma o credenziale deve essere committato nel repository.

## Decisione per il ciclo corrente

Non è stato introdotto un falso livello di sicurezza nel wrapper Capacitor generato dinamicamente. La struttura corrente genera il progetto Android da zero in CI; un'integrazione mantenibile richiede sorgenti/plugin nativi versionati e testabili, più la migrazione delle operazioni privilegiate fuori dal JavaScript. Finché questi criteri non sono implementati e verificati, l'area genitore resta a protezione limitata e la release resta bloccata per l'uso che richieda autenticazione forte.


## Correzione difensiva del ripristino backup — 11 dicembre 2026

Il ripristino ora conserva sempre il PIN già configurato sul dispositivo, ignorando qualsiasi campo `pin` eventualmente inserito in un JSON importato. Il PIN non è trasferibile tramite backup: un file di progressi non deve poter sostituire le credenziali locali. Lo smoke test è stato aggiornato per includere un backup ostile con un PIN differente e verificare che il PIN del dispositivo resti invariato. Questa misura evita la sovrascrittura tramite import, ma non trasforma il PIN client-side in autenticazione forte: rimangono i limiti descritti sopra.


## Correzione backup e controlli — 11 dicembre 2026

- Import backup: ora mantiene sempre il PIN locale, ignorando un eventuale campo `pin` nel JSON. Smoke test aggiornato e PASS, incluso tentativo con backup che contiene un PIN differente.
- Smoke test PASS: 6 storie completabili, persistenza progressi, setup PIN iniziale, backup valido/non valido/troppo grande e service worker offline.
- Gate contenuti PASS: PL 400/400 ed EN 400/400 scansionati, zero marker di contaminazione; 148 controlli aritmetici, zero discrepanze.
- Coda semantica PASS: 136 record in 8 famiglie, nessun ID mancante o obsoleto; i ripetitivi non sono automaticamente classificati come duplicati.
- Build Android: precedente errore dovuto a HTTP 429 di Maven Central. Workflow aggiornato con cache Gradle e retry; run `48746170940` ancora in fase di setup SDK. Nessun test emulatore dichiarato completato.
