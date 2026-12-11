# Gate privacy per rilascio pubblico

## Evidenza emersa dall'audit Git
Nel branch `work/verde-world-rebuild` la cronologia contiene tre commit relativi ai file raster del ritratto personale:
- `6db4a3b8dfc18dd3a760821f07143c415d53b4b8` — aggiunta dei file ritratto e icona raster.
- `4f0cbcc9e50b92ef9116dcc82714168e0010e813` — aggiornamento/dimensionamento dei file raster.
- `61419a64d7b6ebdf02bd31a2d967373ba4bc52f5` — rimozione dell'avatar raster dal tree corrente.
- `13daad2f83f9322434e23b3c5da7c572f8a32d29` — rimozione della vecchia icona raster.

Il branch corrente usa una mascotte SVG illustrata. La rimozione dai file correnti **non cancella i blob dai commit precedenti**. Se il repository è pubblico, gli oggetti storici potrebbero essere recuperabili tramite la cronologia o riferimenti Git.

## Stato della bonifica
- Asset raster personale nel tree corrente: non previsto; il gate QA controlla i riferimenti noti.
- Presenza storica: confermata dai commit sopra.
- Ispezione completa di tutti i blob e di tutti i riferimenti Git: non ancora conclusa.
- Riscrittura della cronologia: non eseguita.
- Revoca/invalidazione di eventuali copie o fork: non verificabile da questo repository.

## Condizioni prima di rendere pubblico il rilascio
1. Verificare la visibilità attuale del repository e l'accessibilità dei blob storici.
2. Decidere se occorre una bonifica della cronologia con `git filter-repo` o procedura equivalente, includendo tutti i riferimenti interessati.
3. Prima della riscrittura, creare una copia di sicurezza privata e verificare esattamente i percorsi e i blob da rimuovere.
4. Coordinare la riscrittura con eventuali collaboratori; i vecchi clone e fork possono conservare i dati.
5. Verificare nuovamente tutti i branch, tag, PR, release e artefatti Actions dopo la bonifica.
6. Non caricare nuovamente fotografie personali nei repository o negli artefatti pubblici senza una decisione esplicita e informata.

## Gate del workflow
Il workflow di pubblicazione richiede una conferma esplicita che il sito sarà pubblico e una conferma separata che la cronologia potrebbe contenere il ritratto storico. La conferma è una presa d'atto del rischio, non una bonifica né una prova di consenso alla pubblicazione della fotografia.

## Altri limiti locali
Il PIN genitore resta nel modello locale del browser ed è verificato da codice client-side. Chi può accedere tecnicamente al browser/dispositivo può aggirare il controllo o leggere i dati. Non deve essere presentato come autenticazione forte. Per proteggere dati da accessi tecnici serve un'architettura con autenticazione affidabile lato server o protezioni del sistema operativo.
