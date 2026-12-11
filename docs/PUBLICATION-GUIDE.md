# Pubblicazione su GitHub Pages

## Stato
La procedura è predisposta, ma non esegue pubblicazioni automatiche. La CI ordinaria espone ora due controlli distinti: smoke test applicativo e gate editoriale/strutturale. Il workflow `.github/workflows/deploy-pages.yml` è manuale e può distribuire solo il branch `main`.

## Prima di pubblicare
1. Portare le modifiche approvate su `main` dopo aver completato il gate editoriale.
2. Decidere consapevolmente se rendere pubblica l'app: GitHub Pages è un sito pubblico, non un hosting privato.
3. L'app usa una mascotte SVG illustrata non identificativa. Nei file della PR corrente e nei commit iniziali ispezionati non è stata trovata una fotografia incorporata o un file immagine personale; il vecchio codice permetteva di caricare una foto sul dispositivo e salvarla nel localStorage. La cronologia Git non è stata riscritta: completare l'audit forense dei commit storici prima della pubblicazione pubblica.
4. Completare revisione madrelingua e didattica e test reali su Chrome Android / Samsung Galaxy Tab.

## Avvio
Dopo che il workflow è presente su `main`:
1. Aprire la scheda **Actions** del repository.
2. Selezionare **Publish VERDE'S WORLD to GitHub Pages** e premere **Run workflow**.
3. Selezionare `yes` per confermare che si intende davvero rendere pubblico il sito. La foto personale non è inclusa nella build corrente.
4. Avviare il workflow. Il job di verifica deve terminare con successo prima del deploy: smoke test, gate strutturale, audit dei candidati logici e controllo lessicale/aritmetico.
5. Il link del sito viene mostrato nell'ambiente **github-pages** e nei dettagli del job di deploy.

## Impostazione Pages
Se GitHub richiede una configurazione, aprire **Settings → Pages** e scegliere **GitHub Actions** come Build and deployment source. Questa impostazione richiede un intervento con i permessi amministrativi del repository.

## Limiti attuali
Il workflow non aggira i controlli: se lo smoke test, `scripts/qa.cjs` o gli audit di coerenza segnalano problemi, il deploy resta bloccato. La scansione dei candidati logici è informativa e non elimina automaticamente esercizi. Lo smoke test è simulato e non certifica il funzionamento su un tablet reale. La pubblicazione non equivale a una release didatticamente validata.


## Installazione Android

Il manifest dichiara l'icona SVG per le dimensioni 192×192 e 512×512. Il gate statico verifica le dimensioni dichiarate e l'esistenza del file; solo il collaudo su Chrome/Android può confermare l'installazione effettiva e l'aspetto dell'icona sul tablet.
