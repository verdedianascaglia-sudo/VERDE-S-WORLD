# Semantic redundancy audit — 11 December 2026

## Scope and method

A direct scan of all 1,600 records in `bank.js` compared normalized question text and exact normalized explanations. A separate token-overlap pass was used only to nominate candidates for human inspection; it is not treated as a semantic-duplicate detector because repeated grammatical templates and arithmetic question forms create false positives.

## Confirmed redundant exercises replaced

Five exercises were confirmed to repeat an existing learning target with the same correct answer and essentially the same explanation. Each was replaced in place, preserving the 400-record count per area and the original exercise ID.

| Area | Replaced ID | Redundant with | New learning target |
|---|---|---|---|
| Italian | `it-0159` | `it-0139` | Present tense of `essere` with `io` |
| Polish | `pl-0207` | `pl-0137` | Plural agreement: birds `latają` |
| Polish | `pl-0322` | `pl-0297` | Past tense: `Ola poszła` |
| Polish | `pl-0391` | `pl-0258` | Antonym of `mokry`: `suchy` |
| English | `en-0348` | `en-0171` | Past tense of `ride`: `rode` |

The four options in every replacement are distinct, and the correct answer is present among them.

## Structural results

- 1,600 records retained: 400 Italian, 400 Polish, 400 English, 400 logic.
- Question text remains unique under the release gate's normalization.
- No exercise was added or removed; five existing IDs were revised.
- The full GitHub Actions run for commit `f332c59438cf85a48fec087d118380cbb01e45f0` is the release verification source; results must be read from the run, not inferred from a local/static check.

## Additional template-and-answer scan

A second heuristic scan replaced numeric literals in each question with a placeholder, then grouped records by normalized question template plus exact normalized correct answer. It found **51 candidate groups covering 139 logic records**; no such group was found in the Italian, Polish or English areas.

These are **review candidates, not confirmed duplicates**. For example, two arithmetic-sequence questions may have the same next number while requiring different step sizes and calculations. Equal-share word problems may also share a stem while testing different divisors. The scan therefore must not automatically delete or rewrite these items. Each candidate requires a context-sensitive decision about whether it tests the same reasoning, not just whether the template and answer match.

A separate exact-normalized scan found **zero repeated explanations** in each of the four areas. The release gate now enforces this property in addition to unique question text.

## Important limits

This is a targeted semantic pass, not proof that all 1,600 exercises have distinct educational value. Repeated stems can be legitimate practice of different words, sounds, numbers or grammatical forms. The remaining candidates require context-sensitive review, especially the large logic set where short arithmetic prompts naturally share templates.

Independent native-speaker review of Polish and English, full pedagogical validation, privacy/security review, and physical Samsung Galaxy Tab testing remain open.


## Diversificazione mirata dell'area logica — lotto successivo

- Sostituiti 21 esercizi ripetitivi sul modello «condividi adesivi in parti uguali» con attività diverse di lettura dell'ora, classificazione, inferenza, misure, frazioni, orientamento, dati, proprietà dei numeri, pattern, geometria e calendario.
- Gli ID sono stati mantenuti e la banca resta a 400 esercizi logici e 1.600 totali.
- Ogni nuovo record conserva quattro opzioni distinte, risposta corretta presente, spiegazione coerente e livello 1–3; la verifica strutturale completa è demandata al gate CI aggiornato.
- La scansione template/risposta, dopo queste sostituzioni, rileva 42 gruppi candidati su 109 record nell'area logica (prima: 51 gruppi su 139 record). Questi gruppi restanti sono ancora candidati da valutare, non duplicati confermati: includono sequenze e calcoli con numeri diversi che possono richiedere passaggi di ragionamento distinti.


## Correzione spiegazioni incrociate nell'area logica

Un controllo puntuale delle spiegazioni tra gli esercizi `brain-0344`–`brain-0362` ha trovato 15 record con testo associato a una domanda diversa oppure spiegazione in italiano/polacco anziché in inglese. Sono stati corretti i testi per farli corrispondere al quesito e al livello di lingua. Le correzioni riguardano sequenze, scatole, abbigliamento, orientamento, coppie, nastri, osservazione, geometria, palloncini, fila, orologio, divisione e calendario.

Il gate ora contiene regressioni mirate per questi 15 ID e segnala marcatori di spiegazioni italiane/polacche nell'area `brain`. CI run `48733485189` sul commit `a6db8f0a9c501a3f96e5fc9bf5396729cfe32689`: entrambi i job superati. Il controllo automatico resta un filtro, non una revisione semantica completa.


## Rettifica riproducibile dei gruppi candidati di logica — 11 dicembre 2026

La scansione è stata ripetuta direttamente su `bank.js` con questo criterio: normalizzazione NFKC/minuscole/spazi; sostituzione dei numeri nella sola consegna con `#`; raggruppamento per modello della consegna e risposta corretta esatta. Il risultato riproducibile è **42 gruppi su 102 record**, non 109. Il conteggio precedente di 109 non è riproducibile con questo criterio e viene rettificato.

| Famiglia di consegna | Gruppi | Record candidati |
|---|---:|---:|
| Sequenze numeriche | 18 | 38 |
| Sottrazioni | 8 | 29 |
| Addizioni | 8 | 16 |
| Moltiplicazioni in gruppi di oggetti | 8 | 19 |
| **Totale** | **42** | **102** |

Il controllo è ora riproducibile con `node scripts/audit-logic-candidates.cjs` ed è eseguito in GitHub Actions come report non bloccante. Non elimina né modifica esercizi: numeri diversi possono richiedere calcoli diversi e costituire pratica intenzionale. La revisione pedagogica deve valutare se ciascuna variante consolida un'abilità necessaria o ripete inutilmente lo stesso obiettivo.


## Aggiornamento successivo — diversificazione logica e riduzione candidati

- Sostituiti 10 quesiti della lunga serie di progressioni aritmetiche (ID mantenuti) con attività su materiali trasparenti, magnetismo, bisogni delle piante, sicurezza stradale, lettura di dati, classificazione dei mammiferi, ciclo vitale della farfalla, frazioni, risparmio idrico e misure di capacità.
- Totale invariato: 400 esercizi logici e 1.600 esercizi complessivi.
- La coda di revisione basata sui template è scesa da 106 a 96 record in 8 famiglie. Si tratta di candidati generati da euristiche, non di duplicati semantici confermati.
- Le attività sostitutive mantengono il livello originario e quattro opzioni; la verifica completa di correttezza, unicità e coerenza è demandata al gate CI del commit che contiene queste modifiche.
- L'utente riferisce che l'app è stata provata sul Samsung Galaxy Tab e sembra funzionare; questo è un riscontro pratico positivo, ma non equivale ancora al protocollo completo offline/backup/ripristino sul dispositivo.