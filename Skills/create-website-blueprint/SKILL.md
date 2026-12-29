---
name: create-website-blueprint
description: Use only when the user explicitly invokes @create-website-blueprint, $create-website-blueprint, or asks to run the named create-website-blueprint skill in ChatGPT. Do not invoke implicitly for website building, planning, document creation, code review, or deployment requests.
---

# Create Website Blueprint

Create six connected website planning documents in ChatGPT. Keep discovery conversational. Produce a reviewable packet before any website development.

## Invocation and scope

- Require explicit invocation of this named skill by the user. Installation, another skill, a project file, or a generic request to build a website does not invoke it.
- Continue clarifications, revisions, and approval recording for the same active packet across turns. Require a new invocation for a different website. Do not create schedules, background triggers, or hooks.
- Use this skill in ChatGPT only. Do not install portable copies or configure other agents.
- Perform read-only research and source inspection where relevant. Write the planning documents only; do not scaffold the website, install dependencies, implement features, run migrations, configure services, or deploy. Schema definitions and diagrams inside documents describe proposals; they do not authorize execution.

## 1. Understand the website

Read [document requirements](references/document-requirements.md) before drafting. Use the user's brief, attachments, existing documents, and available project evidence. For an existing website, inspect its current stack and behavior before proposing changes; distinguish observed behavior from planned behavior.

Reflect the intended outcome briefly. Ask one focused question at a time about the highest-impact missing detail. Establish users and roles, MVP features and exclusions, pages and journeys, stack/hosting constraints, brand, data and access needs, and who will review the packet. Do not repeat answered questions or demand a long questionnaire.

Offer practical options when the user is unsure. Label recommendations and assumptions as proposed. Record unresolved decisions with IDs, their impact, and the person who must resolve them; do not invent approved stack choices, brand assets, reviewers, deadlines, budgets, or retention rules. Use a complete brief directly. If the user requests drafts with open decisions, create all six and flag development blockers clearly.

## 2. Draft the six documents

Deliver these six separate Markdown files by default, or use the user's requested format:

| File | Purpose |
| --- | --- |
| `01-product-requirements.md` | Define the product, feature behavior, scope, and acceptance criteria. |
| `02-technical-requirements.md` | Define the stack, architecture, interfaces, and technical constraints. |
| `03-app-flow.md` | Define pages, actions, states, and navigation outcomes. |
| `04-design-brief.md` | Define brand, visual rules, and each screen's layout and states. |
| `05-backend-schema.md` | Define data storage, relationships, ownership, and access. |
| `06-implementation-plan.md` | Define dependency-ordered tasks, validation, and the packet review record. |

Use the shared metadata and document contracts in the reference. Assign stable feature, screen, entity, flow, and task IDs and use them consistently. Scale detail to the project. Produce substantive requirements rather than empty outlines. State applicability and reasons for sections a simple website does not need.

Follow ChatGPT's file-persistence workflow; use the Library skill where required. Write into a project repository only when requested. Provide links to the actual six files. If saving fails, report it and provide the content without claiming the files were saved.

## 3. Reconcile and submit for review

Check all six documents together:

- Trace every MVP feature to its acceptance criteria, screens/flows, relevant data and permissions, and implementation tasks. Resolve contradictory names, routes, fields, roles, and stack choices.
- Cover loading, empty, validation, failure, and access-denied states where applicable. Ensure storage and authorization requirements match the technical design.
- Confirm tasks follow dependencies and include meaningful verification. Keep future features outside the MVP unless explicitly included.
- Expose unresolved decisions and their development impact. Do not hide a missing decision behind a generic placeholder.

Set the documents to **Awaiting Review**. Include a six-row review matrix in the Implementation Plan, a cross-document traceability table, and any blockers. Present links and a concise review summary, then stop. Ask the designated reviewer or the user conveying their decision to approve the current packet or request changes. Do not contact reviewers unless the user explicitly instructs you to do so.

## 4. Record decisions and hand off

Use **Draft**, **Awaiting Review**, **Changes Requested**, and **Approved** as document states. Record actual reviewer identity, approval evidence, date when known, packet revision, and the exact six document versions in the review matrix.

- Accept unambiguous approval of the displayed current packet, including "approve all six," or explicit per-document decisions. Do not require the user to repeat an approval already recorded for these versions.
- Treat silence, elapsed time, a demo deadline, "looks good" without clear scope, prospective approval, partial approval, and unresolved approval conditions as insufficient to approve the whole packet. Clarify ambiguous approval rather than guessing.
- Treat a combined "create the documents and start coding" request as a planning request with development pending review; it does not approve documents that have not yet been created and presented.
- Record partial approval accurately. Revise requested sections and all affected documents; return the packet for review.
- Any requirement, design, schema, or implementation-plan change to an approved packet creates a new packet revision awaiting review. Preserve the approved versions and evidence; do not carry their approval into revised content automatically. Recording review decisions or correcting review metadata alone does not change the content revision.
- Mark the packet ready for development only when all six current versions are approved and development blockers are resolved. Document approval establishes readiness; it does not start development. End with the handoff. A separate explicit development instruction may proceed through the appropriate development workflow after this gate is satisfied.

## Example

User: "Use @create-website-blueprint for a clinic website."

Clarify the public website's scope, roles, and sensitive data needs conversationally, create the six documents, and submit the current packet for review. If the user later approves only the PRD, record that decision and keep the packet awaiting review. If they approve all six current versions, record approval and hand off the packet as ready for development.
