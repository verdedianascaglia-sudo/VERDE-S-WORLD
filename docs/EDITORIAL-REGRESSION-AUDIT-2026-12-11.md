# Editorial regression audit — 11 December 2026

## Corrections applied

A targeted cross-check of the English-language logic explanations found three copied rationales that did not explain their associated questions. The following entries were corrected:

- `brain-0378`: explanation now shows the two time additions needed to reach 11:30 from 10:00.
- `brain-0389`: explanation now links shade and reduced heat exposure to slower ice-cream melting.
- `brain-0392`: explanation now verifies the requested pair with 4 + 6 = 10.

The answer choices and correct answers were not changed.

## Regression protection

`scripts/qa.cjs` now checks required explanation anchors for these three IDs. This is a focused regression guard, not an automated proof of semantic correctness for all 1,600 records.

## Additional findings

An exact duplicate-rationale scan found repeated short explanations in several pairs across Italian, Polish, English and logic. Some pairs ask essentially the same skill in slightly different wording; others are legitimate reuse of a grammatical rule. They require human semantic review rather than blanket rejection based only on identical explanation text.

## Release status and limits

- Structural release gate and smoke tests must pass on the new commit before this change is considered CI-verified.
- The full semantic audit and independent native-speaker review of Polish and English are not certified complete.
- Browser simulation does not replace a real Chrome/Android test.
- Offline use, TTS voice availability, backup/restore and accessibility must still be checked on the actual Samsung Galaxy Tab.
- No deployment or merge is performed by this audit.
