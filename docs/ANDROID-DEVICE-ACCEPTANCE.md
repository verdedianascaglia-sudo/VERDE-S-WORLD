# Protocollo di installazione e collaudo Android

## Tipo di pacchetto disponibile
VERDE'S WORLD è attualmente una PWA statica (manifest + service worker). Non è stato prodotto né firmato un APK/AAB nativo. Su Android può essere installata dalla versione HTTPS del sito tramite Chrome e aggiunta alla schermata Home, se i criteri PWA del browser sono soddisfatti.

## Prerequisiti
- Samsung Galaxy Tab aggiornato e con spazio libero sufficiente.
- Chrome aggiornato.
- URL HTTPS definitivo della distribuzione approvata.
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
- APK debug: generato tramite Capacitor CI; workflow esteso con installazione e avvio in emulatore Android API 35.
- APK release/AAB: non generato.
- Installazione reale su Samsung Galaxy Tab: non eseguita.
- TalkBack e verifica delle voci offline: non eseguiti.
- I test simulati in CI non sostituiscono questo protocollo.
