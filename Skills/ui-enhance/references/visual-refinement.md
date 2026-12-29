# Visual refinement playbook

Adapted/reworked from Impeccable layout, typeset, colorize, bolder, quieter, distill, clarify and polish. See NOTICE.md.

## Diagnose first

Read the rendered composition and inspect source/computed values separately. Ask: what is the visitor trying to do, what wins attention first, do actions and labels form a clear path, what is inconsistent, and which pattern is actually causing friction? If a screen feels generic, change the design intent or composition of the scoped target rather than layering decorative chrome.

## layout — hierarchy and rhythm

- Set major alignments and reading/interaction order. Group related elements with proximity and separate unrelated groups; move secondary work out of the primary path without hiding necessary controls.
- Establish a grid and responsive content flow around real material. Vary spacing according to role, not randomly. Maintain heading-to-content relationships; avoid equal-weight grids where items have different importance.
- Align numeric columns, controls, labels and repeated components; optical alignment can differ from bounding-box symmetry when useful. Maintain document order for keyboard/screen-reader users.
- Verify narrow and wide viewports, long content, overflow, fixed/sticky sections, gaps, scroll regions and focus order.

## typeset — readable, memorable type

- Inventory existing type families, weights, sizes, line lengths and contrast. Improve distinction between display, headings, body, labels and numeric roles. Preserve readable body and meaningful hierarchy.
- Use existing licensed/local fonts; do not fetch new fonts automatically. Avoid unintentional font mixing and excessive tracking; use tabular numerals when comparing values. Choose intentional line breaks, but let content reflow; avoid clipping with fixed-height boxes.
- Test real headlines, localization, zoom, scale, fallback fonts and loaded/unloaded font states. Don't mistake taste for accessibility failure.

## colorize — palette with purpose

- Assign roles first: surfaces, text, accent, focus, borders, semantic success/warning/error. Preserve semantic signals; avoid color-only communication.
- Select a dominant color relationship and supporting neutrals; use accents for priority or meaning, not every component. Keep the existing brand and theme architecture. Avoid introducing palette drift by repeating hard-coded values.
- Measure actual foreground/background contrast (including opacity, overlays, images, focus and theme variants). Confirm existing tokens or obtain system-change approval before introducing shared tokens.

## bolder — make impact purposeful

- Diagnose whether weak hierarchy, bland composition, image absence or noncommittal typography causes flatness. Amplify the primary idea with scale, contrast, layout, real material or a single deliberate motion moment.
- Keep secondary content subordinate; don't equate impact with saturation, giant type, gradients or noisy effects. Confirm the target remains usable in its visitor mode.

## quieter — reduce competing signals

- Reduce excess accents, repetitive badges, shadows, unnecessary motion and redundant borders. Use contrast and hierarchy to preserve affordances and focus; do not gray out actionable labels until unreadable.
- Keep expressive features that carry the brand. Verify primary CTA and status cues remain recognizable.

## distill — remove unnecessary complexity

- Separate essential content/tasks from redundant decoration or repeated explanation. Consolidate duplicates, use progressive disclosure for secondary choices, and place decision context near the action.
- Remove an element only when it serves no necessary user purpose or when an approved equivalent preserves access. Do not delete required facts, filters, actions, warnings or accessibility affordances.
- Verify all original in-scope capabilities still work; disclose substantive removals.

## clarify — functional language

- Write labels as recognizable nouns or action verbs. Name the result of buttons; use input labels and useful hints rather than placeholder-only labels.
- Error: what happened, why when known, what to do next. Keep user input after failures. Loading: what is pending. Empty state: what belongs here and a useful next action. Success: what completed.
- Prefer the product's domain language, inclusive wording and concise helpful text. Respect localization. Ask before replacing factual claims or policy/legal text; no invented promises.

## polish — final consistency pass

- Inspect alignment, spacing, typography, icons, elevation, boundaries, focus/interaction states, responsive breaks and copy. Fix component-local inconsistencies using existing shared values.
- Preserve working behavior and identity; don't expand polish into redesign or a token migration.
- Review the real page, relevant component variants and affected nearby surfaces; verify selection, focus, loading/empty/error/success and theme variants. Keep only changes with observable benefit.
