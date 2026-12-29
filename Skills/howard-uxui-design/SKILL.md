---
name: howard-uxui-design
description: Use when explicitly asked for Howard-inspired game UI, cinematic web UI, character-selection screens, worldbuilding through interface design, or a critique using this skill. Do not invoke automatically.
---

# Howard-Inspired UX/UI Design

Design original interfaces that feel like part of a world without hiding what the user should do. Based on a December 12–26 study of Howard Le’s public work, not affiliated with or endorsed by Howard. Treat reference findings as examples, not universal rules.

## Activation and scope

Use only when explicitly named or invoked (e.g. @howard-uxui-design). Do not install dependencies, publish, commit, contact the creator, or open social accounts as part of this workflow. Match the requested stage: critique, concept, spec, or implementation. Do not build when asked for a design brief only.

## Workflow

Read [the design playbook](references/design-playbook.md) for evidence, visual patterns and verification criteria. Use its principles, not the source artist’s exact artwork or IP.

1. **Name the moment and action.** In one sentence, state who is here, what they need to know now, and what they should do next. Identify the platform, constraints, and current/next states. Ask one brief question only if the missing answer changes the design.
2. **Block the hierarchy before styling.** Sketch the primary action, identity or story cue, focal visual, and supporting information in grayscale. Dim the surrounding UI if showing a modal; preserve clear dismiss, focus, and keyboard behavior. On narrow screens, reorder for the task rather than shrinking the desktop composition.
3. **Give the world a material and a motif.** Pick a small palette, one material cue, one repeated ornament, and one visual focal point. Use customized display type sparingly, e.g. letterform stretching for short title art, and keep controls, prices, stats, and body copy in readable text. Keep art separate from labels and controls. Use a quiet patch behind expressive titles, a plain typeface for essential text, and reusable primitive-based ornament with controlled spacing/orientation.
4. **Create depth from layers first.** Separate background, stage/character art, interface, and effects. Use overlap, silhouette, contact shadows, and restrained perspective. Build from modular structural shapes with a consistent material, face shading and common ground plane. Add 3D or parallax only if it clarifies the stage without harming performance or readability. Contrast should hold across every image and state.
5. **Make motion explain state.** For each beat, name the trigger, what changes, what remains anchored, and the reduced-motion equivalent. Prefer feedback or a reveal over constant movement. Provide conventional direct navigation for world-map zones and a stable reading surface for revealed content; verify keyboard focus enters and returns correctly. Keep the media edit (cuts and captions in a reference reel) separate from verified product interaction. Do not infer exact tools, easings, or durations from thumbnails.
6. **Check the result before delivery.** Define observable acceptance criteria before building. Verify visible and named actions, direct navigation, keyboard and visible focus, accurate disclosures, readable contrast, touch targets, narrow-width wrapping, and reduced motion. Capture evidence at desktop and narrow widths, and confirm decorative layers do not intercept interaction or hide important content. Inspect idle, active, loading, empty, and error states where they apply. No fabricated scarcity, exaggerated value, copied assets, or implied affiliation. Identify findings that need a visual or device check instead of calling them verified.

## Output

Return one recommended direction, a layout and state map, a compact visual recipe (type roles, color roles, layers), an interaction table (trigger → response → reduced-motion alternative), and acceptance checks. For critique, give evidence and the smallest useful change before proposing larger alternatives. For implementation, keep art and interactive semantics separate and verify the result in the requested target.

**Example:** In a mech selector, give the selected mech a bold silhouette in the middle, keep the unit rail and Compare action anchored, and transition only the art and stats when selection changes. At narrow sizes, stack identity → stats → actions. With reduced motion, update via an immediate state change and visible selected label.

## Core evidence (more sources in the playbook)

- [Lettering reel](https://www.facebook.com/reel/1868843447647311): sampled frames show individual display-letter distortion and preparation of a flattened text base; the full effect settings were not verified.
- [Advent calendar reel](https://www.facebook.com/reel/1517056566906556): early frames and caption show a repeated door as a reveal device; final interaction was not verified.
- [Figma sushi-bar reel](https://www.facebook.com/reel/1142315491922881): front and three-quarter views plus the 3D Transform panel show depth through perspective and overlapping illustrated pieces.
- [Bundle UI challenge brief](https://www.facebook.com/photo.php?fbid=122366752058009448&set=pb.61550283443410.-2207520000&type=3): Howard’s annotations distinguish storytelling, hero art, value, details, and price. The underlying game art is a reference, not established as Howard’s.
