---
name: anime-js
description: Use for Anime.js motion on complex landing pages, staggered grid, text or data visualization reveals, SVG path drawing or morphing, and responsive pointer, touch or keyboard interactions.
---

# Anime.js

Use this workflow for the motion work described above. It applies when Anime.js is requested, already in use, or fits an open library choice. Design bespoke, polished motion around what users should notice or do. Each transition needs a purpose, a natural rhythm, and a clear resting state.

Check the project's installed version and integration first. The examples use Anime.js v4 ESM imports from `animejs`, including `stagger` as a named import. Keep v3 code on its version's API unless the task includes a migration. If a required input, permission, safety boundary, or success criterion cannot be established from the request and project, pause the affected work and ask for clarification.

## 1. Identify targets

- Identify the trigger, motion sequence, user-controlled interruptions, and expected final state. For a landing page, lead with the focal content, then group supporting reveals by reading order and interaction priority. For input-driven motion, define how it starts, retargets, settles, and resets.
- Scope selectors to the section or component that owns the animation. Use stable hooks or element references. Match grid target order to visual order when using spatial staggers, including at responsive breakpoints.
- Keep the default content visible and usable. Preserve semantic reading order, keyboard focus, and equivalent control feedback. Provide a reduced-motion path that reaches the intended state without decorative travel or delays.

## 2. Define properties and easing

- Choose the properties, endpoints, duration, and `ease` for each change. Use transform and opacity for entrances and movement where they fit. Favor easing that settles cleanly for reveals and a quick, interruptible response for direct manipulation. Apply springs when they express a physical interaction and stay within the available visual space.
- Use `stagger()` wherever grouped targets benefit from a perceptible rhythm. Follow reading order for text and sequences. Use `{ grid: [columns, rows], from: 'center' }` for a radial reveal when the target order and grid dimensions match. Use a bounded range such as `delay: stagger([0, 240])` for long lists. For split text, preserve the accessible text and verify wrapping, especially after resizing.
- For SVG strokes, animate targets returned by `svg.createDrawable(path)` with `draw: ['0 0', '0 1']` and give the path a visible stroke. For path morphing, animate `d` with `svg.morphTo(destinationPath)` and inspect the intermediate shapes for twists or contour jumps. Use `points` for supported polygon and polyline morphs.
- For continuous pointer or drag input, reuse a `createAnimatable()` instance for retargeting and cache geometry where practical. Keep per-event work small and handle release or cancellation. Make discrete actions reachable with the keyboard.

## 3. Orchestrate timelines

- Use `createTimeline()` for a coordinated sequence with shared `defaults`. Name key beats with `.label()` and use explicit positions for overlaps that carry meaning. Use independent animations for separate interactions, with a single owner for each property's current state to avoid competing updates.
- In framework components, initialize after the targets mount. Scope selectors and instances with `createScope({ root })` where appropriate. Revert the scope on teardown and detach any input listeners added outside it. Keep navigation and core actions usable while motion runs.

The example expects a mounted section with a `[data-hero-title]` and a group of `[data-hero-card]` elements. The default CSS leaves them in their final visible state, including during reduced motion or when JavaScript is unavailable. Use the returned cleanup function when the section unmounts.

```js
import { createScope, createTimeline, stagger } from 'animejs';

export function mountHeroMotion(root) {
  const scope = createScope({
    root,
    mediaQueries: { reducedMotion: '(prefers-reduced-motion: reduce)' },
  }).add((scope) => {
    if (scope.matches.reducedMotion) return;

    createTimeline({ defaults: { duration: 460, ease: 'out(3)' } })
      .label('cards-enter', 210)
      .add('[data-hero-title]', { y: [18, 0], opacity: [0, 1] }, 0)
      .add('[data-hero-card]', {
        y: [12, 0],
        opacity: [0, 1],
        delay: stagger([0, 220]),
      }, 'cards-enter');
  });

  return () => scope.revert();
}
```

## Validate in the target environment

- Check the first and final states, intentional overlaps, rapid input, keyboard interaction, reduced motion, layout breakpoints, and repeat mounting. Verify the specific target browsers and devices, and use expert review where the task calls for it.
- Record a browser performance trace during the busiest sequence and input interactions. Inspect main-thread scripting, layout, paint, and dropped frames. Reduce how much animates at once when traces expose a bottleneck, especially during SVG morphs or large staggers.
- Use `will-change: transform, opacity` sparingly on moving elements when profiling supports it. Apply it shortly before motion and remove it when the element settles. It is a browser hint and can make performance worse if left on many elements.

[Official Anime.js repository](https://github.com/juliangarnier/anime) · [Stagger](https://animejs.com/documentation/utilities/stagger/) · [Timeline positions](https://animejs.com/documentation/timeline/time-position/) · [SVG utilities](https://animejs.com/documentation/svg/) · [Animatable](https://animejs.com/documentation/animatable/) · [Scope](https://animejs.com/documentation/scope/) · [CSS Will Change specification](https://www.w3.org/TR/css-will-change-1/)
