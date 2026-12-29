# Website document requirements

Use these contracts for all six deliverables. Describe the specific website rather than copying a generic template. Keep decisions in their owning document and reference them elsewhere.

## Shared conventions

Start each document with project name, document title, packet revision, document version, status, updated date, reviewer (or "Not yet designated"), and a short revision note. Start with packet `v1`, document `v1`, and **Draft** unless continuing an existing packet. Set **Awaiting Review** only when the complete packet is submitted. Keep approved snapshots intact and create new versions for content revisions. Approval/status bookkeeping alone does not increment content versions or invalidate approval.

Use stable IDs: `F-001` for features, `S-001` for screens, `FL-001` for flows, `E-001` for entities, `T-001` for tasks, and `OD-001` for open decisions. Add a small assumptions/open-decisions section to each affected document. Each open decision must state the question, proposed option if available, impact, decision owner if known, and whether it blocks development. Confirmed facts, recommendations, assumptions, and open decisions must be distinguishable.

Use tables for exact mappings. Use compact Mermaid diagrams when branching, relationships, or state transitions help understanding; do not add diagrams merely to decorate. Cite provided sources and verified official documentation when relying on external technical facts. Verify current framework, provider, and version claims before presenting them as facts; otherwise mark the version or service as proposed and unverified. Do not install tools merely to write the packet.

## 1. Product Requirement Document — `01-product-requirements.md`

Explain what the website does, feature by feature.

- Product purpose, target audience, problem, expected outcomes, and measurable success criteria. Mark any proposed numeric target clearly.
- User roles and their goals, MVP scope, exclusions, and separately identified future features.
- Feature requirements with feature ID, priority, permitted actors, trigger, inputs, expected behavior, output, business rules, failure/edge cases, and testable acceptance criteria.
- Content needs, external dependencies, and relevant product constraints such as privacy, accessibility, performance, and supported devices.
- Resolve the difference between a public website and an operational app. Do not add accounts, admin dashboards, payments, or patient/client record management unless the intended scope includes them. Present needed capabilities as proposals when not established.

Acceptance criteria should describe observable outcomes: "An authorized owner can read an inquiry; an anonymous visitor cannot," rather than "Make it secure."

## 2. Technical Requirement Document — `02-technical-requirements.md`

Explain the tools and architecture so technical choices are visible before building.

- Stack decision table: layer, chosen or proposed tool, version constraint if established, rationale, decision status, and project/hosting constraints. Include language, UI framework/CMS, backend, database, storage, authentication, and hosting only where applicable.
- System boundaries, rendering strategy, client/server responsibilities, environment layout, repository structure, and relevant integrations.
- Interface contracts: consumers, endpoints or actions, inputs/outputs, authentication, authorization, validation, errors, and failure handling. Identify webhook/background processing only when needed.
- Configuration and secret handling; security controls tied to the actual features, including server-side access checks, session handling, input validation, and private data protection.
- Agreed or proposed performance, accessibility, browser/device, SEO/indexability, reliability, and observability requirements with validation methods. Keep operational and private pages distinct from public searchable pages.
- Build, test, deployment, rollback, backup, and environment requirements as specifications. Reference the schema document for entity details and the implementation plan for execution order.

Respect an existing project's actual stack. Avoid selecting a new framework or hosted service without explaining its necessity, costs/constraints when verified, and decision status.

## 3. App Flow Document — `03-app-flow.md`

Explain what happens after each meaningful action and which state or page comes next.

- Screen/route inventory: screen ID, page name, route pattern, permitted roles, entry points, and purpose.
- Main journeys with flow IDs, entry conditions, steps, branches, completion, and exit/back/cancel behavior. Include authentication and logout only when applicable.
- Action mapping: current screen/state, actor, click or event, validation/permission checks, relevant data operation, next screen/state, and error/recovery outcome.
- Loading, empty, success, invalid input, duplicate submission where relevant, failures, access denied, expired sessions, and missing pages. Include deep links and redirects where applicable.
- Trace flows to PRD feature IDs and use the same routes and role names as the other documents.

A page list alone is insufficient. For a contact form, describe successful submission and persistence, invalid input, service failure, and how the visitor retries without losing input.

## 4. Design Brief Document — `04-design-brief.md`

Explain the visual system and how every screen should look and behave.

- Brand purpose, audience, tone, supplied references/assets, and constraints. Distinguish existing brand rules from proposed visual choices.
- Concrete color tokens with values and uses; typography with font families/fallbacks, sizes, weights, and hierarchy; spacing, grids, widths, radii, and icon/imagery rules. Specify verified font licensing where relevant or flag it for confirmation.
- Component rules for navigation, buttons, forms, cards, tables, overlays, and other components actually required. Define interactive states and reusable patterns.
- A brief for every screen in the App Flow inventory: content hierarchy, main layout, components, primary/secondary actions, and applicable loading/empty/error/success states.
- Mobile/tablet/desktop layout changes, readable content, keyboard/focus behavior, form labels and feedback, color contrast, and motion preferences where applicable.

Provide enough concrete direction to implement consistently. Textual screen layouts are valid; do not claim approved visual mockups or generate images/Figma files unless requested. Ensure every flow screen has a matching design brief.

## 5. Backend Schema Document — `05-backend-schema.md`

Explain where client/user data lives and who can access it.

- Data inventory: category, source, sensitivity, storage location/service, ownership or tenant boundary, purpose, and lifecycle.
- Entity/table/collection specifications: entity ID, field names/types, required/nullable, defaults, primary/foreign keys, uniqueness, validation constraints, relevant indexes, and relationships/cardinality. Use a relationship diagram if it helps.
- Role/action permission matrix covering create, read, update, delete, export, and administration where applicable; include record-level and tenant restrictions. Define server-side enforcement and default denial. UI visibility alone does not enforce permissions.
- Credential/session storage when applicable, uploads and storage access, audit history, deletion behavior, retention, backups, and recovery constraints. Keep actual secrets and real client records out of documents.
- API or operation mappings and integrity rules consistent with the TRD. For an existing system, distinguish present schema, proposed changes, and migration/backfill concerns without executing them.
- For a static website, still deliver this document. State that no first-party backend/database is required if true, inventory browser storage and third-party forms/analytics, and describe their data handling or mark open decisions. A contact form collecting personal information is a data flow even if a third party stores the submissions.

Do not invent a retention period, legal basis, or unrestricted administrator access. Record unresolved policy decisions and their impact.

## 6. Implementation Plan Document — `06-implementation-plan.md`

Explain what gets built in what order, following the approved requirements.

- Packet summary, current development-readiness state, scope, prerequisites, assumptions, risks, and development blockers.
- Dependency-ordered phases and tasks with task ID, feature IDs, screens/entities/interfaces affected, expected deliverables, dependency IDs, validation, and a clear done condition. Include ownership and estimates only when supplied or label estimates as estimates.
- Foundation/configuration, data and authorization work, features, visual integration, and meaningful quality checks in an order appropriate to the actual website. Keep deployment and post-launch verification behind their relevant prerequisites.
- Test/validation approach linked to PRD acceptance criteria, including unauthorized access and sensitive-data boundaries where applicable. Include deployment, rollback, and handoff tasks where the scope needs them.
- Cross-document traceability table mapping each MVP feature to acceptance criteria, flow/screen IDs, technical requirements, entity/permission requirements (or explicit N/A), design sections, and task IDs.
- Review matrix with exactly one row for each of the six documents: filename/title, packet revision, document version, review status, reviewer, approval date/evidence, and conditions or requested changes. Use "Not yet approved" for absent evidence. Preserve partial approvals accurately.
- Review instructions identifying the decisions each reviewer must verify, plus any unresolved conditions. Summarize readiness only after all six current versions are approved and development blockers are resolved.

Keep the review record inside this document; no seventh required document is needed. Writing the plan does not execute its tasks. Approval authorizes readiness for a subsequent explicit development request, never automatic coding or deployment.
