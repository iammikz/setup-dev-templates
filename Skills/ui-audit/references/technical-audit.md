# Technical audit guide

Adapted/reworked from Impeccable web/native audit and adapt references. See NOTICE.md.

## Five dimensions

Score each 0–4 using the same anchors: 0 absent/broken for task; 1 major gaps; 2 partial; 3 good with minor gaps; 4 strong, verified in scope. Use N/V and N/A with reason. Maximum is 20 only when all five dimensions are scored; report measured coverage and blockers separately.

### 1. Accessibility

- Inspect accessible name, role, state and value for interactions; keyboard order, visible focus, no traps, sensible focus after dialogs/navigation and validation; semantic landmarks and heading structure, labels, instructions, useful image alternatives.
- Measure WCAG AA text contrast on actual composited colors: 4.5:1 normal, 3:1 large (at least 18pt or 14pt bold); meaningful non-text/UI boundaries where applicable 3:1. Account for standard exceptions and actual state/background. Don't infer from a color token alone or claim conformance from one ratio.
- Test zoom/text scaling, color independence, error association, reduced motion, cancellation of distracting animation, flashing risk and screen-reader interaction when tools support it. Label source vs actual interaction evidence.

### 2. Performance

- Measure with trusted existing local tooling, comparable conditions and the actual target. Review likely LCP element and asset dimensions/loading, layout shifts, long main-thread tasks, interaction delay, expensive rendering/animation and unnecessary work. No network uploads or tool installation.
- Good Web Vitals thresholds: LCP <= 2.5 s, INP <= 200 ms, CLS <= 0.1 at p75 real-user measurement. Local/synthetic runs are diagnostic; don't present them as real-user benchmarks. Missing/untested metrics are N/V.
- Flag code patterns (blocking scripts, missing dimensions, uncontrolled re-rendering, layout-property animation) as candidates until measured or proven directly; document context and retest.

### 3. Theming and tokens

- Locate approved token dictionaries and component variants; inspect actual light/dark/high-contrast state when supported. Compare observed computed values with documented canonical tokens.
- Look for hard-coded duplication, mismatched roles, incomplete theme switching, contrast regressions and inconsistent component states. Hard-coded values alone are not failure without a system contract or observed drift; record exact repeated cases.

### 4. Responsiveness / adaptivity

- Check representative supported widths and states, including long text, overflow, wrapping, input and modal behavior, sticky headers, scrollable data, layout at zoom and RTL if required. Reflow should not lose access to content/controls; intentional scroll for data may be justified.
- Test touch and keyboard where feasible and explicitly distinguish synthesized vs real device input. Aim comfortable touch targets (often ~44 CSS px), and evaluate WCAG 2.2 AA 24 CSS px minimum including documented exceptions; don't call a compact control noncompliant merely for being below 44.
- Native: observe actual simulator/device and platform conventions (iOS/Android system navigation/back, safe areas, keyboards, dynamic text, native accessible controls, VoiceOver/TalkBack where testable, rotation and reduced-motion settings). Browser-only images do not prove native gestures or accessibility.

### 5. Implementation integrity

- Verify product identity, accurate content, required states and scoped functional paths, consistent reuse of existing system, semantic behavior and safe fallback. Compare actual results with the brief, not a model-created ideal.
- Inspect [anti-pattern-checks.md](anti-pattern-checks.md) only when linked by the parent skill. Record confirmed issues by concrete source or rendering evidence; rule signals are not inherently bugs. Do not treat source heuristics as an equivalent of the upstream engine.

## Safe evidence workflow

1. Establish the target and safe local entry point; prefer an existing preview, and inspect trusted project scripts before execution. Use only no-write inspection/test workflows by default; obtain separate authorization for isolated output or a test environment if creating build artifacts or caches is necessary. Do not start unknown executables, enable remote debug listeners, add dependencies, inject scripts or change CSP.
2. Record viewport/device/browser, state, theme, relevant user role, source version if available and evidence type. Test the primary task without external side effects, and permitted empty/error/loading/reduced motion states.
3. Use existing local measurements when accessible (computed styles, DOM landmarks, focus checks, screenshot evidence, safe perf diagnostics, local tests). Source inspection on a non-runnable project is useful but limited. Do not invent observed values.
4. Provide P0–P3 findings with exact location, evidence, impact, remediation, confidence, and retest; count only confirmed findings. Distinguish N/V from N/A and review exclusions. A technical UI audit is not an application security audit.
