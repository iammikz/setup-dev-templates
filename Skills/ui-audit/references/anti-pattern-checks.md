# UI anti-pattern checks — local checklist

Adapted/reworked from Impeccable's design anti-pattern concepts. This is an evidence rubric, not a copy of the 63-rule native detector or executable code. No automatic scanner is installed.

## How to use it

Record target and rule ID. Inspect available scoped source files and the rendered UI (computed styles, accessible tree, viewport and screenshots when available). Repeat the same measurements against the same state after fixes. Candidate source patterns indicate where to look, not proof of a defect. Use only trusted existing local read-only tooling, with no installs, remote runs or browser injection.

Statuses: **confirmed defect** (objective failure or demonstrated user impact), **design concern** (reasoned preference with context), **not observed in tested scope**, **potential** (requires runtime confirmation), **not verified**, **N/A** (with reason). Explicit brand/brief choices may justify style exceptions; never waive accessibility or working functionality merely for style.

| Rule ID | Concrete inspection | Confirmation / exceptions |
|---|---|---|
| AP-01 | Repeated card/box nesting and identical icon-title-copy tiles | Check hierarchy/decision path; nested groupings may be necessary for genuinely related data |
| AP-02 | Gratuitous side accent on rounded cards, shadows/halo plus redundant borders, glass effects | Evaluate intended semantics or material; a meaningful warning/quotation/brand style is not inherently defective |
| AP-03 | Generic accent gradients or indiscriminate saturation | Assess whether contrast or hierarchy suffers; approved visual direction may justify gradients |
| AP-04 | Filler eyebrows, arbitrary section numbers, badges, non-informative decorative graphs | Remove only if no real information, navigation or brand role; numbered steps may help |
| AP-05 | Unintentional font mixing, generic typography, decorative monospace | Check typography roles and brief; a brand-approved font or data/code treatment is valid |
| AP-06 | Competing CTAs, repetitive explanation, unjustified modal interruption | Walk primary task, check actual control priority and escape path |
| AP-07 | Mismatched spacing, weak grouping, crowded content, inconsistent alignments | Compare computed values/visual hierarchy to neighboring components and actual content |
| AP-08 | Tiny or low-contrast text/control states | Measure actual size and composited contrast; use relevant WCAG criterion, exceptions and retest |
| AP-09 | Skipped/misleading headings, unlabeled controls, missing semantic roles | Inspect document and accessible tree; distinguish decorative typography from heading semantics |
| AP-10 | Missing/obscured focus, keyboard traps, unusable touch controls | Exercise actual keys/taps/gesture; static clues alone are potential |
| AP-11 | Color-only meaning, broken theme variants | Check actual selected, error, status, disabled and focus states under supported themes |
| AP-12 | Overflow, clipping, overlapping text/control, unreachable content | Reproduce at supported viewport, zoom and long content; intentional data scrolling may be necessary |
| AP-13 | Unclear loading/empty/error/success, duplicate submission, lost inputs | Safely exercise relevant flows or inspect code; never submit a real destructive/external action |
| AP-14 | Motion blocking interaction, unnecessary repeated effects, no meaningful reduced-motion alternative | Test actual motion preferences, interruptions and focus/readability; document any untested gesture |
| AP-15 | Hard-coded token drift, repeated component variations | Compare to canonical system evidence; intentional scoped exceptions allowed |
| AP-16 | Layout instability, slow interactions, avoidable expensive paint or assets | Measured local/field evidence with method; code patterns are only leads |
| AP-17 | Fake metrics, generic copy, placeholder content, decorative stats | Compare product brief and factual sources; labeled demo material is valid |
| AP-18 | Missing or wrong real assets, illegible media overlay | Verify user-approved imagery, content semantics, loading, alt and actual contrast |
| AP-19 | Breakpoint-specific duplicated control with mismatch or inaccessible hidden content | Observe accessibility and interaction at each affected breakpoint |
| AP-20 | Generic scaffold with interchangeable hierarchy and content | Explain why it fails the particular visitor's job/brand; treat as design concern unless concrete harm shown |

Example evidence record: `AP-12 | Settings > Profile | 360 CSS px viewport, long display name | action clipped off-screen; screenshot + DOM bounds | P1 | reflow action row and rerun same state`.

Do not report a rule as passing across the repository because one route was checked. Name incomplete coverage, suppress false positives with reasons, and recommend the smallest useful fix.
