# Design-system extraction and migration

Adapted/reworked from Impeccable extract and document. See NOTICE.md.

## 1. Discover real patterns

Inspect repeated UI for shared semantics, structure, variants and states. Use evidence rows:

| Candidate | Current source locations | Shared role/API | Differences | Risk | Recommendation |
|---|---|---|---|---|---|
| [name] | [source paths and symbols] | [what it does] | [theme/state/behavior] | [compatibility, UX] | [retain/align/extract] |

Do not automatically extract based on a similar appearance. Two buttons for unrelated semantic roles may require distinct tokens; components with different behavior are not necessarily duplicates. Prefer real reuse and meaningful variation, avoid speculative abstractions.

## 2. Establish token levels

- Existing primitive palette/size/space values define the base scale.
- Semantic tokens describe intention: background, text, border, accent, dangerous action, focus, success/error, etc. Respect theme mappings and platform variants.
- Component tokens and props describe stable roles and states. Keep APIs consistent; avoid exposing needless styling options or hard-coding a value in each consumer.
- Record intentional local exceptions with reasons; don't erase needed differences in data density, accessible contrast, user permission state, or design mode.

## 3. Design a consolidation proposal

For each proposed extraction:
- Specify canonical name, role, existing API and implementation, variants, loading/disabled/error/empty states, keyboard/touch and accessibility contract, theme/context.
- List exact source and consumer paths, public/shared API effect, before/after behavior, anticipated compatibility issues and migration order.
- Preserve current functionality and source styling where requested. Do not change backend data flow or authorization. Propose compatibility alias/wrapper only when needed; avoid breaking library consumers.
- Include verification: compare rendered representative states/colors/metrics, exercise actions, run existing local component/story/build/tests and test consumers; rollback plan for each step.
- Get explicit approval to modify the named shared files and migrate the listed consumers. No code changes during review, documentation proposal or extraction planning.

## 4. Implement only after approval

Define or reuse the canonical component/token in the current system, test it locally, then migrate the approved consumers incrementally. Avoid sweeping replace-all; verify semantic role and variant matching for each use. Preserve exports, stable selectors/test IDs as appropriate, accessibility and business logic. Do not remove old APIs or compatibility paths without explicit scope. Use existing project tooling only—no dependency or infrastructure changes.

## 5. Verify and document

- Inventory original and new references; check code for stale or missing aliases and unapproved modifications. Use fixture-based checks and safe interactions.
- Compare before/after screenshot per representative variant and support size/theme, verify interaction/focus and no regressions. Measure component token values where important.
- Report changed paths and remaining known drift, exact failed or unverified checks, and necessary next actions. Update DESIGN.md only if that write is approved; reconcile claims with source rather than documenting aspirations as facts.
