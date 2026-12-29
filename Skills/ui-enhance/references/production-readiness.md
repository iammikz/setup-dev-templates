# Production readiness

Adapted/reworked from Impeccable adapt, harden, optimize, onboard and native adaptation. See NOTICE.md.

## adapt — responsive and native

- Identify actual supported devices, context, widths and content ranges. Prioritize essential information and actions. Use flexible layouts, intrinsic sizing and appropriate breakpoint behavior; do not just scale a desktop screen.
- Move navigation appropriately, keep data tables usable (intentional horizontal scrolling, visible affordance or suitable alternative), avoid clipping, allow zoom and text growth, and test logical direction with relevant RTL content. Preserve logical DOM/focus order.
- Touch: aim for comfortable targets around 44 CSS px on web when feasible. WCAG 2.2 AA target-size minimum is 24 CSS px with defined exceptions; don't claim conformance without evaluating size/spacing and exceptions. Test taps and gestures, not just narrow screenshots.
- Native: respect OS safe areas, text scaling, device orientation, keyboards/input, back gestures, accessible controls and expected platform patterns. Adopt existing iOS/Android conventions, not a web page inside a fake phone. Use an authorized simulator/device and label evidence type.

## harden — real-world states

- Inspect first-run/empty, loading, slow response, success, validation, permission/unauthorized, retry, no data, long/unusual values, large lists, missing images, network loss and concurrent states relevant to the target.
- Preserve entered data, prevent accidental duplicate submits, signal progress and enable safe cancellation/retry. Use specific plain-language recovery and associated accessible error messages.
- Test localization (expand copy, RTL if supported), long unbroken strings, dates, numbers, currency, zoom, themes and high contrast. Preserve semantic labels and focus. Never implement backend security only in UI; don't weaken validation/access control for a visual fix.
- Use harmless fixtures and simulate irreversible actions; never send, delete, pay or publish real content to test states.

## optimize — measure, then fix

- Identify observed bottlenecks before changing code. Use existing trusted local profiler/browser/build tools; no installation or remote services without authorization.
- Measure load/interaction/visual stability under comparable conditions with enough observations. Web Core Web Vitals good thresholds: LCP <= 2.5 s, INP <= 200 ms, CLS <= 0.1 at the 75th percentile of real-user measurements. Lab runs and local timings are diagnostic, not proof of field values.
- Optimize relevant causes: reserve image dimensions, avoid lazy-loading the likely LCP image, size/compress assets, defer offscreen/noncritical work, avoid duplicate network requests, eliminate needless JS and rerenders, avoid animation work offscreen and long main-thread tasks.
- Don't claim improvement without before/after evidence, or trade away information, responsiveness, accessibility, privacy or maintainability.

## onboard — first value

- Establish the first useful action, visitor's prior knowledge and prerequisites. Prefer an understandable starting state and contextual guidance over forced tours.
- Offer sensible defaults, real examples (labeled sample data), optional/skippable guidance where feasible, a useful empty-state primary action and progressive disclosure.
- Include first-use, returning, incomplete, skipped, permission denied, success and recovery states. Always make exits and settings findable; don't manipulate users into consent or collect extra data.
- Verify the user can reach their first meaningful outcome without an unnecessary account/prompt/step and can resume without losing progress.

## Evidence

Record baseline and final safe observed behavior across named viewports/states, plus relevant metrics and method. Identify which source checks or simulated paths are not runtime proof. If important tests cannot run, say so and recommend the specific next check.
