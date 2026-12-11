# Preparazione release Android e backup

## Stato attuale

- Il progetto Android viene generato da Capacitor 9 in CI.
- È disponibile il flusso APK debug per collaudo. Gradle firma automaticamente il pacchetto debug con una chiave debug temporanea dell'ambiente CI; non è firmato con una chiave release del proprietario e non è adatto alla distribuzione.
- Non è ancora disponibile una release APK firmata né un Android App Bundle (AAB).
- Non esistono credenziali di firma nel repository e non devono essere aggiunte ai file tracciati.
- L'app esporta e importa un backup JSON manuale dei progressi; l'esportazione esclude il PIN. Il backup non è una sincronizzazione automatica né una copia cloud.

## Firma: prerequisiti prima di attivare il workflow release

Il proprietario deve creare e custodire fuori dal repository una chiave di firma Android e configurare come GitHub Actions secrets, solo dopo aver verificato accessi e recuperabilità:

- `ANDROID_KEYSTORE_BASE64`: keystore codificato Base64.
- `ANDROID_KEYSTORE_PASSWORD`: password del keystore.
- `ANDROID_KEY_ALIAS`: alias della chiave.
- `ANDROID_KEY_PASSWORD`: password della chiave.

Non inserire mai questi valori in commit, issue, log, artifact o variabili non protette. Limitare l'accesso ai workflow e non stampare le variabili. Conservare una copia cifrata del keystore e delle password in un password manager indipendente: se si perde la chiave, gli aggiornamenti dell'app pubblicata potrebbero diventare impossibili.

Prima di firmare una release:
1. fissare applicationId, versionCode/versionName e politica di aggiornamento;
2. verificare dipendenze e licenze;
3. eseguire gate editoriale, smoke test, build Android e installazione/avvio emulator;
4. generare APK release e/o AAB con firma verificata;
5. verificare firma e certificato con gli strumenti Android SDK;
6. installare la release su un dispositivo di prova e aggiornare da una versione precedente;
7. pubblicare solo dopo i gate privacy, contenuti, autenticazione e collaudo reale.

Non usare una chiave debug per la distribuzione. La chiave debug generata in CI può cambiare tra build e non garantisce aggiornamenti in-place: conservare il backup dei progressi prima di installare o aggiornare.

## Backup e ripristino offline

- Esportare da Area genitore un file JSON dopo una sessione di apprendimento.
- Conservare il file in una posizione privata e possibilmente in una seconda copia cifrata.
- Il backup non deve contenere PIN, password o chiavi.
- Per ripristinare: aprire Area genitore, selezionare il backup JSON e verificare stelle, missioni, risposte e storie.
- Il PIN locale rimane quello del dispositivo sul quale si importa; un nuovo dispositivo richiede la propria configurazione.
- Non condividere backup in ticket, chat pubbliche o repository: possono contenere dati di progresso del minore.
- Testare export/import con un backup di prova, non con dati personali, e verificare il ripristino dopo riavvio e in modalità aereo.

## Blocco di rilascio

Non generare o distribuire una release firmata finché non sono completati la revisione indipendente PL/EN e pedagogica, la risoluzione della privacy Git storica, il modello di autenticazione dell'area genitore, i test su Samsung Galaxy Tab e la verifica della catena di firma.
