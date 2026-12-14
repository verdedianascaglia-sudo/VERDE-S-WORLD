# VERDE'S WORLD — registro di revisione editoriale assistita

## Stato e limiti

Questa è una revisione editoriale assistita dall'IA, non una certificazione madrelingua né una revisione indipendente firmata da una persona. Le correzioni elencate sono state applicate alla banca dati e al pacchetto di revisione; restano da convalidare da un revisore madrelingua polacco.

## Correzioni polacche applicate

| ID | Problema rilevato | Nuova formulazione |
|---|---|---|
| pl-0015 | La domanda chiedeva solo i segni diacritici, ma due opzioni avevano gli stessi segni; differivano solo per il punto finale. | Które zdanie ma poprawną pisownię polskich znaków i kończy się kropką? |
| pl-0047 | La domanda generica «scritta correttamente» poteva ammettere anche una frase interrogativa o esclamativa grammaticalmente valida. | Które zdanie oznajmujące jest zapisane poprawnie i kończy się kropką? |
| pl-0116 | La domanda generica non specificava che si cercava una frase dichiarativa terminata da un punto. | Które zdanie oznajmujące zapisano z kropką na końcu? |
| pl-0253 | La domanda non esplicitava che si trattava di un'esclamazione di meraviglia. | Który znak kończy okrzyk zachwytu: «Ale piękny obraz»? |

Le risposte corrette e le spiegazioni didattiche esistenti sono state mantenute perché coerenti con il nuovo obiettivo delle domande.

## Verifiche successive richieste

- Rieseguire QA strutturale e test di avvio/gioco.
- Verificare che ogni domanda abbia una sola risposta difendibile, inclusi i casi in cui cambia soltanto la punteggiatura.
- Completare la revisione del 100% di tutti gli esercizi, delle storie, dei quiz e delle stringhe d'interfaccia in polacco e inglese.
- Ottenere approvazione e firma di revisori madrelingua indipendenti prima di usare la dicitura «certificato».


## Additional Polish editorial pass — 13 December 2026

- `pl-0058`: changed the prompt from displaying the word already split into syllables (`ko-lo-ro-wy`) to asking about the unsplit word (`kolorowy`). The explanation retains the syllable breakdown (`ko-lo-ro-wy`) so it teaches the method without giving away the answer in the question.
- The review-pack row was synchronized. Its status remains `PENDING`; this is an AI editorial refinement, not independent native-speaker sign-off.


## Polish grammar distractor correction — 13 December 2026

- `pl-0091`: the previous task asked for the correct word order, but Polish allows several valid word orders, including fronting the object for emphasis. The prompt now asks which sentence says Ola reads one book, and the distractors test subject–verb agreement, infinitive use, and singular versus plural. The answer remains `Ola czyta książkę.`.
- The review pack was synchronized. Review status remains `PENDING` pending independent native-speaker validation.


## Polish punctuation clarification — 13 December 2026

- `pl-0138`: the original prompt asked which mark ends the sentence, although the intended answer depended on reading it as an expression of admiration. The prompt now explicitly asks which mark best expresses admiration. The answer remains the exclamation mark.
- The review pack was synchronized; review status remains `PENDING`.


## Additional ambiguity and explanation fixes — 13 December 2026

- `pl-0198`: replaced the broad claim about which animal hibernates with a specific clue about spending winter in a bear's den (`gawra`), avoiding a second plausible answer (the frog).
- `pl-0215`: changed the spelling prompt from asking which word contains `rz` to asking which begins with `rz`; both `rzeka` and `morze` contain that letter pair, but only `rzeka` begins with it.
- `en-0289`: replaced `Light`, which also rhymes with `bright`, with `Leaf`; `Night` is now the only rhyming option.
- `pl-0321`: replaced an explanation that merely repeated the story and question with a direct explanation of the evidence for the answer.
- The reviewer pack was synchronized for all four entries. Their statuses remain `PENDING`.


## Localized reward grammar — 13 December 2026

- Updated the Italian, Polish, and English story-completion messages so a single earned star is grammatically singular (`1 stella`, `1 gwiazdkę`, `1 star`) and larger counts use the correct plural forms.
- Updated bonus-chest count labels for singular/plural forms. Polish uses the correct 1 / 2–4 / 5+ pattern, including compound numbers such as 22.
- Added regression checks for star and chest counts (1, 2, 5 and 22 where relevant) to the automated release gate.
- The native-language review pack now includes examples of the corrected Polish and English forms. All entries remain `PENDING`; this is an AI editorial correction, not independent native-speaker certification.


## Home-screen and help localization — 13 December 2026

- Added a persistent IT / PL / EN language selector to the home screen. The welcome panel, world cards, journey and achievement panels, progress labels, and primary home buttons now change with the selected language.
- The selected language is retained when returning from Polish and English worlds to the home screen.
- Localized the how-to guide, story-library badge, and application footer in Italian, Polish, and English. Clarified the reading counter label to say “Stories read” / “Storie lette” rather than implying the whole library is complete.
- Expanded the Polish and English native-review pack with the home and help interface copy. The pack now contains 1,050 review entries (excluding the header); all reviewer statuses remain `PENDING`. This is prepared for independent review, not a native-speaker certification.
- Added smoke tests for the three home languages, accessible selected-state announcements, language persistence when returning from worlds, and the localized help guide and story-library labels.
- Bumped the offline shell cache to `v78` so installed browsers fetch the new interface.


- Follow-up: the selected home language is now also saved locally and restored on the next visit. The automated smoke test checks this preference. The offline shell cache was advanced again to `v79` for this change.


## Polish story quiz clarification — 14 December 2026

- Clarified the third comprehension question in `st_pl_4` (`Tajemnica małego dzwonka`). The earlier wording could be read as referring ambiguously to the bird or to a scythe; the revised question asks what caused the bell ribbon to become tangled in the twigs, and the answer explicitly identifies the blackbird collecting nesting material.
- Synchronized the Polish native-review CSV row and added a regression check so the story, quiz, and reviewer handoff cannot silently diverge.
- The entry remains `PENDING`: this is an AI editorial clarification, not independent Polish native-speaker validation.
- Added a localized, accessible progress indicator to each story quiz in Italian, Polish, and English; smoke tests advance it through all questions in all 15 stories.
