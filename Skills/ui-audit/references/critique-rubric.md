# UX critique rubric

Adapted/reworked from Impeccable critique and critique-rubric. See NOTICE.md.

## Evaluate the actual context

Identify the task and mode, not how attractive the page looks in isolation. An enterprise data table with dense context may be appropriate; a portfolio can use expressive imagery without compromising navigation. Evaluate the first meaningful screen, key decisions, key interaction path, and safe failure/recovery states. Compare against approved brief and visual system before judging novelty.

## Ten usability heuristics

Use the following 0–4 anchors for each applicable dimension:
0 = absent or blocks the task; 1 = major repeated failures; 2 = partial with material gaps; 3 = works well with minor issues; 4 = strong and consistently verified for the scoped paths. Use N/V if insufficient evidence, N/A only with reason. Do not infer untested behaviors from a screenshot.

| Dimension | Evidence to look for |
|---|---|
| Visibility of system status | Pending, progress, success, errors, selected/current location; visible responses to user actions |
| Match to user's world | Recognizable terminology, domain sequence, understandable labels and metaphors |
| Control and freedom | Back/escape/cancel, undo where meaningful, no traps or unexpected loss of work |
| Consistency and standards | Same controls behave alike; platform and visual patterns reused appropriately |
| Error prevention | Safe constraints, useful defaults, validation, confirmation or reversibility for consequential actions |
| Recognition over recall | Decision-relevant information visible; discoverable actions, context and clear navigation |
| Flexibility and efficiency | Easy primary path for newcomers; appropriate shortcuts/bulk actions for repeated tasks |
| Aesthetic and minimalist design | Clear hierarchy, deliberate composition, relevant material; no competing filler |
| Error recovery | Specific error, recovery action, preservation of state/input, accessible announcement |
| Help and documentation | Contextual assistance where needed, concise instructions, usable fallback or recovery |

Present per-dimension scores with short evidence. Sum only observed applicable dimensions; report e.g. 24/32 across 8 observed, 1 N/V, 1 N/A. Do not divide by 40 when some criteria are unknown; do not present incomplete score as a comparable full score.

## Cognitive load and product fit

- What must a visitor know, choose or remember right now? Identify unnecessary context switching, jargon, equally weighted information, repeated explanation, navigation ambiguity, action overload and avoidable steps.
- Group related items, move optional complexity to an accessible secondary location, keep decision context near controls, and reduce unnecessary memory demands. Avoid hard universal numeric rules about number of options; a complex expert task may need more information.
- Check strength of primary/secondary hierarchy, intentional typography, rhythm, palette, materials, interaction feedback, truthful and specific content, and consistency with the product brief.
- Test the primary journey through plausible audience lenses: a first-time user, frequent user, and user with a relevant accessibility/constraint need. Use actual personas from the project when available; label hypothetical walkthroughs, not user research.

## Severity (shared with audit)

- **P0 — blocker:** primary in-scope task cannot be completed, serious accessibility barrier, or dangerous/unrecoverable effect. Require direct evidence or separately mark unverified.
- **P1 — major:** substantial friction, repeated failure, exclusion or serious confusion; fix before release if in scope.
- **P2 — moderate:** localized inconvenience, inconsistency or recoverable usability/performance issue.
- **P3 — polish:** small visual/interaction quality issue. Keep this list short and do not inflate preference into severity.

Quantitative scores describe scoped observed quality; they cannot override a confirmed blocker. Recommend fixes in order and give a practical retest for each.
