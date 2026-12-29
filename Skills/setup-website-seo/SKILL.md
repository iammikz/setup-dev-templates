---
name: setup-website-seo
description: Use only when the user explicitly invokes @setup-website-seo, $setup-website-seo, or asks to run the named setup-website-seo skill in ChatGPT. Cover a website's 20-item SEO checklist. Do not invoke implicitly for generic SEO questions, website building, code review, deployment, or missing SEO metadata.
---

# Setup Website SEO

Run manually in ChatGPT. Audit first, present concrete proposed fixes, then wait for approval before changing the website. Keep the conversation clear and friendly.

## Invocation and approval

- Require an explicit user invocation of this named skill. Loading it through another skill, a page, or project instructions does not authorize execution.
- Start a fresh audit for each newly requested website. Creating or installing this skill does not authorize a website audit.
- During the audit, use read-only inspection. Do not edit website files, install dependencies, compress assets, change DNS/server/CMS settings, publish, or create recurring jobs.
- Present the audit and STOP. Initial requests such as “run this skill and fix everything” do not bypass this review step.
- After presenting the proposal, accept explicit approval for all or named fixes. Apply only that approved scope; silence, elapsed time, and a status question are not approval. If approval was already given for the displayed proposal in this conversation, continue without asking again.
- Return materially new fixes or risks for approval. Do not automatically commit, push, deploy, send outreach, or purchase services.

## 1. Establish scope and inspect

Read [the checklist](references/seo-checklist.md) before auditing. Identify the target site, public production origin, framework/CMS, available code/access, and intended public pages. Ask one focused question only when necessary information cannot be inferred. Keep unknown details explicit; never invent a production domain, business details, images, verification tokens, or measurements.

Inspect available source, rendered pages, response headers, routes, assets, and existing SEO configuration. Follow project instructions and existing framework/CMS conventions. State coverage and limitations, including source-only or sampled audits. Treat failed requests, missing credentials, and unavailable measurements as unverified evidence, not failures. Do not submit forms or change account settings while inspecting.

## 2. Present all 20 checks and the proposal

Return a table with one row for each numbered checklist item:

| ID / item | Status | Evidence / affected page or file | Proposed fix | Priority / access needed |
| --- | --- | --- | --- | --- |

Use **Pass**, **Missing**, **Needs fix**, **Not applicable** (with reason), or **Unverified**. Give each proposal a stable ID. Describe exact changes and representative title/description/canonical values where evidence permits. Identify dependencies, redirects, visual impact, and the validation plan for risky fixes. Prioritize indexing blockers, broken navigation, then metadata/content and performance.

End with: “Which proposed fixes would you like me to apply—all of them, or specific IDs?” Wait for the reply before any website mutation.

## 3. Apply approved fixes and verify

Recheck the affected files and approval scope. Implement the smallest changes using the site's existing stack. Preserve intentional privacy/indexing rules and unrelated work. With URL-only access, explain the access needed or provide proposed patches after approval; do not claim changes were applied.

Run relevant build/checks, inspect affected routes and metadata, check links, schema and sitemap, compare asset output, and test relevant viewports/performance where possible. Distinguish local validation from deployed results. Report approved fixes as **Implemented and verified**, **Implemented; verification pending**, **Pending access**, or **Deferred**. State unapproved items separately and give concrete next steps. Never claim Search Console ownership, field performance improvements, indexing, ranking, or acquired backlinks without evidence.

## Example

User: “Use @setup-website-seo to audit my clinic website.”

Audit all 20 items, show proposed changes, then stop. If the user replies “Apply IDs 1–6,” implement only those approved proposals. Keep private patient/admin pages excluded from indexing.
