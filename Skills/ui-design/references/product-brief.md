# Product context and brief

Adapted/reworked from Impeccable init and shape playbooks at the pinned source listed in NOTICE.md.

## Discover before prescribing

- Identify the exact audience and usage situation (device, environment, urgency, domain familiarity). Ask what they need to accomplish or understand and how success is observable.
- Locate the primary and secondary actions; distinguish actual constraints from aesthetic preferences. Examine existing routes, representative data, terminology, navigation, and platform.
- Ask only questions that affect decisions. For an ambiguous request, ask what the surface does, who uses it, and what outcome matters. For a second round, ask about real content, available assets, permission/error states, responsive and localization needs, and non-goals.
- Identify assumptions explicitly; do not manufacture product features, metrics, reviews, prices, or testimonials. Use synthetic fixtures only with clear labeling.

## PRODUCT.md

Use an existing document where possible. When asked to initialize or update, propose the exact addition/change; do not silently replace an existing file. A direct scoped request to create a missing PRODUCT.md is enough permission to create it. For unknowns, put an explicit "Unconfirmed" marker, not invented answers. Keep strategy distinct from design tokens and per-page details.

Suggested structure (omit unknown or irrelevant sections, preserve the project's conventions):

```markdown
# Product

## Purpose and success
[What the product does; main outcome; evidence of success]

## Users and operating context
[Audience, real tasks, environment, devices and constraints]

## Product principles
[Durable priorities, behavioral tradeoffs, differentiators]

## Platform and stack
[Verified frameworks/device platforms; integration constraints]

## Content and accessibility
[Real content sources; languages; inclusive requirements]

## Brand commitments and anti-goals
[Confirmed voice, direction, what must not change]

## Open decisions
[Unresolved questions with an owner or next decision]
```

Keep facts traceable to the user, supplied brief, or source files. Label inference, identify unknowns. Do not include credentials, customer records, private identifiers or sensitive screenshots in shared context.

## Surface-level brief (shape)

1. Job, audience, mode, primary success evidence.
2. Concrete product truth that makes the screen different from a generic template.
3. Selected direction: visual approach, structure, focal point, key interaction, and why it serves the job.
4. Scope: route/component, screen fidelity, approved content/assets, unchanged behavior.
5. State coverage: first visit, typical/max content, pending, empty, error, permission, success, reduced motion, keyboard/touch.
6. Responsive composition: layout and behavior at narrow/typical/wide or device-specific sizes.
7. Acceptance: real user paths, expected visible outcomes, screenshots and checks; mark blocked review.

A brief can be five bullets for a narrow request. Use the full format for a multi-screen system. Present for confirmation and stop on planning-only work.
