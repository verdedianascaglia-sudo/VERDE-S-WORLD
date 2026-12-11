# Autenticazione dell'area genitore — limiti e architettura

## Stato attuale
L'app è una PWA statica e offline-first. Il PIN genitore è memorizzato nel record `verdeWorldV1` di localStorage e confrontato da JavaScript nel browser. Il PIN non è un confine di sicurezza: chi può usare DevTools, leggere il profilo browser, modificare localStorage o modificare il JavaScript può aggirarlo. Anche un hash PBKDF2 nel browser non risolverebbe questo limite: ridurrebbe l'esposizione del PIN in chiaro, ma il controllo resterebbe modificabile lato client e il database sarebbe copiabile.

I backup esportati escludono il PIN, ma i dati di progresso restano nel browser locale.

## Decisione di sicurezza
Non dichiarare il PIN come autenticazione forte. Non introdurre una falsa promessa di sicurezza con la sola sostituzione del PIN in chiaro con un hash lato client.

## Opzioni per una protezione reale
1. **App Android nativa con Android Keystore/BiometricPrompt**: chiavi non esportabili protette dal sistema operativo; sblocco dell'area genitore con autenticazione dispositivo/biometrica; cifratura dei dati locali con chiave protetta dal Keystore. Il comportamento offline può essere mantenuto.
2. **Servizio server autenticato**: autenticazione verificata server-side, sessioni e autorizzazioni per le funzioni genitore. Richiede rete e progettazione privacy adeguata; non è compatibile con un blocco genitore che deve funzionare sempre offline senza un meccanismo locale aggiuntivo.
3. **PWA con protezione attenuata**: PIN derivato con PBKDF2/WebCrypto, ritardo dopo tentativi errati e avviso esplicito. È solo una barriera contro accessi casuali; non protegge da un utente tecnicamente capace o da chi controlla il browser.

## Requisiti prima di implementare
- Definire il modello di minaccia: accesso casuale allo schermo, accesso al profilo Chrome, accesso al filesystem, accesso con debugging USB.
- Conservare progressi, errori, storie e backup senza perdita durante la migrazione.
- Separare autenticazione genitore e dati didattici della bambina.
- Non esportare credenziali o chiavi nel backup JSON.
- Testare ripristino, cambio dispositivo, offline, reinstallazione e recupero credenziali.
- Verificare con Android Keystore che le chiavi non siano esportabili e che la cifratura sia autenticata.

## Stato del lavoro
La PWA non è stata modificata per fingere di offrire autenticazione forte. Il PIN attuale resta una barriera casuale con avviso di sicurezza. Per il requisito "protezione reale" è necessario un componente Android nativo o un backend affidabile. Non è stato generato un APK/AAB e non è stato eseguito un collaudo fisico.
