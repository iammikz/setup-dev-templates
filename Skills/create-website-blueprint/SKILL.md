---
name: create-website-blueprint
description: Manual invocation only. Create six consistent website planning documents through conversational requirements discovery, then wait for explicit review and approval before any implementation.
---

# Create Website Blueprint

Use only when the user explicitly calls `$create-website-blueprint`, `@create-website-blueprint`, or names this skill and asks to run it. Do not trigger automatically on a website idea or general development request.

## Scope and sequence

1. Conversationally identify the website's purpose, intended users and roles, workflows, features, constraints, data and integrations, visual direction, expected budget/scale, and success criteria. Clarify significant unknowns; do not guess unavailable requirements or invent authorization. Separate assumptions and unresolved decisions.
2. Produce the six Markdown documents below in a dedicated project planning location the user approves. Keep the names and identifiers consistent, mark all versions **Awaiting Review**, and preserve existing approved documents unless an update was requested.
3. Cross-check the documents: each requirement has a user flow, design state, technical implementation approach, data/permission implications where applicable, and implementation/acceptance coverage. Flag conflicts or missing decisions and revise before presenting.
4. Deliver all six documents and a short review checklist. **Stop at planning.** Ask the designated human reviewer or user to approve the exact revisions. A request to plan, file creation, or a partial approval is not authorization to develop.
5. Record the explicitly approved versions and approval date. If any substantive document changes, mark the affected set Awaiting Review again and obtain renewed approval. Development can begin only after the current six-document blueprint receives explicit authorization; scope any subsequent implementation separately.

## Required documents

- `01-product-requirements.md` (PRD): goals, audience, roles, in/out of scope, feature requirements, user stories, acceptance criteria, constraints and success measures.
- `02-technical-requirements.md` (TRD): architecture and justified stack, dependencies, deployment model, APIs/integrations, security/privacy, accessibility, performance, compatibility, testing and operational constraints.
- `03-app-flow.md`: entry points, navigation, user roles, screen/state transitions, primary/alternate/error paths and permission boundaries. Map flows to PRD IDs.
- `04-design-brief.md`: visual direction, typography, colors, spacing, tokens, component patterns, screen and responsive behavior, accessibility and motion constraints, reference/provenance.
- `05-backend-schema.md`: entities, fields, data types, relationships, constraints, indexes, ownership and access rules, retention/privacy, migration and validation considerations. For static or no-backend projects, explain the absence and applicable storage boundaries.
- `06-implementation-plan.md`: dependency-ordered phases and tasks, affected components, test and proof criteria, risk and rollback considerations, and checkpoints tied to requirements. No execution at this stage.

## Review output

Show a compact document/version index, cross-document consistency check, assumptions and unanswered decisions, and ask: "Are all six current documents approved for development, or which ones need revision?" Keep approval and execution distinct. Do not publish, deploy, install dependencies, commit or push as side effects of creating these documents.

## Provenance

This portable reconstruction follows the original October 9, 2026 six-document requirements and review gate. The original ChatGPT-installed file was unavailable for export, so this version is not a byte-identical copy.
