# Motion and interaction

Adapted/reworked from Impeccable animate, delight and overdrive. See NOTICE.md.

## Choose a motion job

- Communicate a state transition, continuity between spaces, direct manipulation, hierarchy, progress, or one memorable brand moment. Avoid motion merely because a library makes it easy.
- Operate/Read: prioritize immediate, subtle feedback; no entrance delay blocking a task. Persuade/Experience: allow expressive pacing when it clarifies or supports the story.
- Maintain familiar native/platform motion and back/cancel behavior. Keep a visible default without JS. Do not bind availability of essential content to a scroll effect.

## animate

- Inventory existing transitions and actual state changes. Define start/end states, trigger, duration/easing, interruption/cancellation, keyboard/focus behavior, and alternate reduced-motion representation.
- Prefer compositor-friendly transform/opacity where appropriate. Layout or filter animation is acceptable only when justified and measured; avoid layout thrash, perpetual decoration and indiscriminate will-change.
- Use existing CSS, framework or an already installed motion system; avoid adding a dependency without approval. If the user explicitly invokes anime-js, follow that skill and the installed version.
- Use one coherent motion system. Short feedback usually needs less time than narrative motion; use project tokens or experimentally select timing and verify—not a universal fixed number.

## delight

- Pick one meaningful emotional moment (completion, exploration, discovery, satisfying direct manipulation). Design a proportional detail that reinforces the product's identity.
- Never add ceremony to high-frequency tasks. Don't obscure errors, mandatory information, or the next action with celebration. Keep motion optional and controls immediate.

## overdrive

- Propose the concept, payoff, constraints, fallback, and performance budget before building when scope or device requirements change. Use scroll-driven scenes, spring physics, canvas/shaders or richer composition only when they earn their complexity.
- Use progressive enhancement, avoid scroll hijacking, protect reading/focus, handle resize and cleanup, pause offscreen work, and keep no-JS/reduced-motion states useful. Do not request device permissions or add external libraries without explicit approval.

## Verify

Inspect actual interaction, not only a screenshot: start, interrupt, repeat, reverse, keyboard activate, escape, touch/drag, resize, navigate and return. Use harmless fixtures or mocks for activation of consequential actions; do not execute transactions, sends, deletion, publication or real-data edits as a test. Confirm reduced motion preserves information and state; check for flash risk, dropped frames, jank, line/element reflow, memory leaks and console errors with available tools. Compare measured performance on the same target/environment. Report untested runtime behavior.
