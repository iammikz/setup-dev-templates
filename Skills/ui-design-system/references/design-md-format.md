# DESIGN.md format and evidence

Adapted/reworked from Impeccable document playbook. Use a local, practical subset of the DESIGN.md convention rather than fetching a remote schema. Preserve an existing project's required format and tooling; do not claim external spec compliance without validation.

## Capture sources in priority order

1. Canonical token files (CSS custom properties, Tailwind theme, CSS-in-JS themes, JSON design tokens, native resource definitions, system package exports).
2. Base styles and representative common components (button, field, card, navigation, dialog, typography, data surfaces).
3. Component docs/stories and actual uses; if available, compare rendered computed values across supported themes and states.
4. PRODUCT.md or confirmed brief for durable visual constraints and intent only; it is not authority for invented implemented details.

For each value record observed source (path and symbol/selector/token, line when useful), role, state/theme, and whether canonical, observed exception or proposed. Prefer semantic role names over guessing a raw-color ramp. Use existing canonical formats/units and do not duplicate values in prose inconsistently.

## Single-file template

Include YAML frontmatter only if useful and compatible with the project. Example below is illustrative and must be replaced by verified values; never copy the sample values into a real system merely to fill fields.

```markdown
---
name: "Example (replace with verified project name)"
description: "Example visual system"
colors:
  action: "#185ABC"
  on-action: "#FFFFFF"
typography:
  body:
    fontFamily: "Example Sans, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  control: "8px"
spacing:
  control-gap: "8px"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    rounded: "{rounded.control}"
---

# Design System: [verified name]

## Overview
[Purpose and confirmed visual character; scope; implemented vs proposed]

## Colors
[Role definitions, themes, semantic states, contrast checks and source references]

## Typography
[Roles, sizes, weights, line height, responsive/localization behavior; sources]

## Layout
[Spacing, grid, breakpoints, container and content rules; sources]

## Elevation & Depth
[Shadows/borders/layers, flat vs elevated, usage]

## Shapes
[Radius, borders, icons, component silhouette; sources]

## Components
[Anatomy, variants/states, semantic behavior, focus, interaction and source paths]

## Do's and Don'ts
[Confirmed decisions, purposeful exceptions, accessibility and anti-pattern guidance]
```

Keep machine-readable values aligned with source. Use only observed/proposed-labeled values, omit unused groups and sections. Document motion, breakpoints, shadows and theme behavior in prose or the project's existing structured sidecar; avoid creating a new sidecar format unless explicitly requested. Preserve existing custom metadata/sections. Resolve token aliases, detect unknown or cyclic references, and verify that one format's reference conventions match current tooling.

## Document vs seed

- **Document**: codify the incumbent visual system. Missing or conflicting values are "not observed" / "inconsistent"; do not choose a preferred value and falsely present it as implemented.
- **Seed**: record a user-confirmed intended direction only when no viable incumbent system exists or explicitly redesigning. Mark every unimplemented value as proposed; keep proposals distinct from canonical values. After implementation, confirm or update with actual evidence through a new approved documentation pass.
- **Existing DESIGN.md**: show meaningful changes first, including stale or contradicted tokens and lost custom sections; offer merge, refresh, or preserve. Never overwrite wholesale without explicit approval.

## Verification

Validate syntax with project-approved local tooling if available; inspect aliases and values; trace each documented value/component to source; compare representative rendered states and theme variants if possible. Note unknowns and drift. Do not claim a compliant or fully verified system when sources, rendering, or schema checks are unavailable.
