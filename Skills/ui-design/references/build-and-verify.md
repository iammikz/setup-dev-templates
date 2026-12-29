# Build and verify the approved design

Adapted/reworked from Impeccable craft-floor and new-work verification. No external runner required.

## Craft floor before UI edits

- Establish one primary hierarchy. Align related content and create meaningful separation; choose a consistent spacing rhythm rather than literal equal gaps everywhere.
- Use a deliberate type scale, legible body text, proper heading structure, and fluid layout. Test actual long copy. For long reading surfaces, a comfortable text measure is typically about 45–75 characters, not a universal fixed width.
- Build semantic buttons, links, forms and landmarks. Use visible focus, action labels, keyboard and touch support, valid states, and sufficient contrast. For web WCAG AA, normal text needs 4.5:1 and large text 3:1, subject to the standard's exceptions. Do not rely on color alone.
- Prefer a coherent material/elevation system. Avoid gratuitous nested cards, glowing shadows, repeated icon tiles, arbitrary gradients and purely decorative copy; retain justified patterns.
- Use real or user-approved visuals when the brief needs imagery; use functional geometric diagrams rather than placeholder illustration. Keep alt text and dimensions appropriate.
- Honor existing design tokens and component API, variant, theme and platform conventions. Do not refactor the entire codebase to style one component.
- Motion communicates state, spatial continuity or a focal story. Keep controls responsive, preserve visible defaults, and provide meaningful reduced-motion alternatives.
- Use trustworthy content. Label demo data; do not invent business claims or conceal required information.

## Implementation sequence

1. Map the composition to the existing component tree, route and styling approach. Resolve real dependencies before editing.
2. Build structural hierarchy and behavior first, then typography/spacing/colors, then states, imagery and motion. Use local files and assets only unless separate authorization permits external resources.
3. Keep changes small and scoped; preserve event handlers, links, validation, permissions, server contracts, state and keyboard interactions. Add only what's needed by the brief.
4. For native, use the project's own platform controls and conventions; test with actual simulator/device if available. Don't infer native behavior from a browser screenshot.
5. Compare actual rendering and fix discrepancies in batches. Do not modify/deploy production or bypass browser security to preview.

## Acceptance evidence

Record target, environment and actual viewport/device. Prefer existing trusted project-local build/preview/test workflows after inspecting their scripts; don't install tools or launch unreviewed code. Use supplied screenshots for static-only review and explicitly label their limitations.

- Screenshot key state(s) at representative narrow, medium, and wide widths or supported device classes.
- Exercise in-scope routes, controls, form validation, menus, modal focus, loading/error/success/empty states, and safe back/cancel. Use non-sensitive mock data; simulate destructive or external actions without executing effects.
- Check overflow, zoom/text scaling, contrast, keyboard focus, touch, reduced motion, theme variants, and console/build errors as possible.
- Reconcile screenshots and actual behavior with each requirement. Record expected vs observed, evidence location, and verified/failed/not verified. Source checks alone are not end-to-end proof.
- Fix material deviations, rerun affected checks, and obtain fresh independent review if available. If blocked, provide exact missing verification and do not claim production readiness.
