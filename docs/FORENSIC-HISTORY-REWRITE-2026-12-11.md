# Audit forense della cronologia Git — 11 dicembre 2026

## Risultato dell'inventario dei riferimenti

Repository: `verdedianascaglia-sudo/VERDE-S-WORLD`

Al momento della verifica:
- Visibilità repository: **public**.
- Branch remoti: `main` e `work/verde-world-rebuild`.
- Tag Git: nessuno (`refs/tags/*` vuoto).
- Riferimenti PR: `refs/pull/1/head` e `refs/pull/1/merge`.
- Protezione branch: entrambi i branch risultavano non protetti.
- `main` punta a `df72350dc04d59c67dcffa6c184760d6cd006558`; il suo tree non contiene file raster.
- Il tree del branch di lavoro dopo il rewrite non contiene file raster.

## Asset raster storici individuati

Due blob WebP sono stati trovati nei commit storici. Ogni blob era presente in due percorsi nello stesso tree:
- `fcfb1c8340456652c9f87ed9d46dc07a5fb02b10` (1.604 byte): `assets/verde-avatar.webp` e `icons/icon-192.webp` nel commit `6db4a3b8dfc18dd3a760821f07143c415d53b4b8`.
- `f4e773f1721afc0a1b2aa7a8de6a91b374483ba9` (2.630 byte): gli stessi due percorsi nel commit `4f0cbcc9e50b92ef9116dcc82714168e0010e813`.

Commit rilevanti:
- `6db4a3b8dfc18dd3a760821f07143c415d53b4b8`: introduzione dei file raster.
- `4f0cbcc9e50b92ef9116dcc82714168e0010e813`: aggiornamento dei file raster.
- `61419a64d7b6ebdf02bd31a2d967373ba4bc52f5`: rimozione dell'avatar raster, ma l'icona raster era ancora presente in quel tree.
- `13daad2f83f9322434e23b3c5da7c572f8a32d29`: rimozione dell'icona raster.

## Riscrittura controllata del branch

Il branch di lavoro è stato ricostruito come snapshot del tree corrente, con parent `main`, e aggiornato con force-with-lease:
- Vecchio head: `983bd1c3fba7d772d1d925e75430d780bbc2d790`.
- Nuovo head: `1d7ee048d173beee31d5f2c982bdf775fb250db1`.
- Tree mantenuto: `3b226f5c544b8b796cba39411c4dda854aca1249`.
- PR #1 è stata aggiornata al nuovo head; il merge ref sintetico è stato rigenerato con parent `main` e il nuovo head.
- Subito dopo il rewrite, il confronto con `main` mostrava 1 commit ahead e 0 behind. Dopo i successivi interventi di sviluppo e documentazione, il confronto aggiornato mostra 42 commit ahead, 0 behind e 40 file modificati. I vecchi 762 commit non fanno più parte della catena di first-parent del branch di lavoro.
- CI sul nuovo head: job di smoke test e gate editoriale/strutturale entrambi superati.

## Limite critico: gli oggetti storici sono ancora recuperabili

Dopo la riscrittura, GitHub ha ancora consentito di leggere i due file storici usando i vecchi SHA dei commit e il parametro di encoding base64. Questo significa che i blob **non sono ancora stati eliminati fisicamente dal server**: non sono più raggiungibili dai riferimenti Git enumerati, ma i vecchi oggetti possono restare disponibili fino alla garbage collection o alla rimozione assistita da GitHub.

La bonifica è quindi **parziale, non completa**. Poiché il repository è pubblico, il proprietario dovrebbe temporaneamente renderlo privato tramite GitHub Settings e contattare GitHub Support chiedendo la rimozione dei dati sensibili dalla cache/oggetti storici, citando i due blob e i commit sopra. Anche dopo la rimozione server-side non è possibile cancellare copie già scaricate, fork o cloni di terzi.


## Verifica successiva — head corrente
- Head branch/PR: `41fea42ddeab4f50e041210ab79131bc116f38aa`.
- Riferimenti osservati: due branch (`main`, `work/verde-world-rebuild`), due riferimenti PR (`head`, `merge`), nessun tag.
- Tree del branch head e tree del merge ref: nessun file raster.
- Confronto aggiornato con main: 42 commit ahead, 0 behind, 40 file.
- I vecchi commit e blob continuano a essere leggibili per SHA diretti: il rewrite ha tolto i riferimenti Git noti, non ha cancellato gli oggetti server-side.

## Verifiche finali ancora necessarie
1. Rendere temporaneamente privato il repository finché GitHub non conferma la rimozione degli oggetti.
2. Richiedere a GitHub Support la purga dei due blob e delle viste/cached URLs storiche.
3. Verificare che i vecchi URL commit/file non siano più recuperabili.
4. Controllare eventuali fork, clone, copie, cache e artefatti esterni; non sono enumerabili completamente dal repository.
5. Solo dopo conferma, rivalutare la visibilità pubblica.

Non inserire mai più fotografie identificative di minori nella cronologia di un repository pubblico. Utilizzare esclusivamente illustrazioni sintetiche non identificative.
