---
name: security-review
description: Manual-only security review for development. NEVER select or invoke this skill automatically based on task relevance. Use it only when the user explicitly selects/@mentions `security-review` or explicitly says to run/use the `security-review` skill.
---


# Security Review Skill

Use this skill to perform a practical security review of application code and configuration.

## Activation — manual trigger only

This skill MUST NOT execute automatically.

Run it only when one of these explicit manual triggers occurs:

- The user selects or @-mentions `security-review`.
- The user says `run security-review`.
- The user says `use the security-review skill`.
- The user otherwise explicitly names this skill and asks for it to be executed.

Do **not** invoke this skill merely because the conversation involves authentication, APIs, admin routes, databases, uploads, webhooks, secrets, dependencies, deployment, or another security-related topic. Do not infer activation from relevance.

If the user asks a general security question without explicitly invoking this skill, answer normally without loading or executing this workflow.

Once manually invoked, perform the full review below. Do not claim a system is secure merely because this checklist passes. Report what was actually inspected and what could not be verified.

## Review principles

- Prefer server-side enforcement over client-side controls.
- Treat all client input as untrusted.
- Deny access by default.
- Use established framework security features instead of custom cryptography or auth.
- Never expose credentials, tokens, passwords, private keys, or signing secrets.
- Do not weaken security controls to make tests pass.
- Keep fixes scoped and minimal.
- Follow YAGNI: fix the identified risk without introducing unnecessary architecture.
- Do not run `git add`, `git commit`, or `git push` unless the user explicitly requests it.
- When code changes are needed, leave a suggested commit message.

## Severity levels

Use:

- `CRITICAL` — likely account takeover, remote code execution, unrestricted admin access, exposed production secrets, or similarly severe compromise.
- `HIGH` — exploitable authorization bypass, SQL injection, stored XSS, insecure upload execution, webhook forgery, or major secret exposure.
- `MEDIUM` — meaningful security weakness requiring additional conditions or limited impact.
- `LOW` — defense-in-depth issue, hardening opportunity, or low-impact exposure.
- `INFO` — observation with no confirmed vulnerability.

## Security checklist

### 1. Protect admin routes

Verify that every administrative or privileged route is protected by server-side authentication and authorization.

Check:

- Admin routes cannot be reached anonymously.
- Normal authenticated users cannot access admin functions.
- Authorization is based on trusted server-side roles/permissions.
- Hiding buttons or routes in the UI is not treated as authorization.
- Direct URL/API access is tested.

Fail when:

- Authorization exists only in frontend code.
- Role checks trust client-provided role values.
- Admin endpoints are publicly reachable.

### 2. Server-side access control

Enforce ownership, tenancy, and permission checks on the server for every protected resource.

Check:

- Object/resource ownership is verified.
- Tenant or organization boundaries are enforced.
- IDs supplied by clients do not grant access by themselves.
- Read, create, update, and delete operations each have appropriate permission checks.
- APIs return only fields the caller is allowed to see.

Look specifically for IDOR/BOLA vulnerabilities.

### 3. Verify email

For systems that depend on email identity, require verification before granting capabilities that assume the email address is controlled by the user.

Check:

- Verification links use cryptographically strong, single-use, expiring tokens.
- Verification state is stored server-side.
- Sensitive actions do not rely on an unverified email address.
- Email changes trigger re-verification where appropriate.
- Verification responses do not leak unnecessary account-existence information.

### 4. Hash passwords

Passwords must never be stored or logged in plaintext or encrypted with reversible application encryption.

Require:

- Argon2id, bcrypt, scrypt, or the platform's established secure password hashing mechanism.
- Unique salt handled by the password hashing implementation.
- Reasonable work factor/cost.
- Constant-time verification through the library/framework.

Check that password reset flows do not expose or email existing passwords.

### 5. No local auth tokens

Do not store sensitive long-lived authentication tokens in browser `localStorage` or other JavaScript-readable storage when a safer server-managed session or secure cookie design is available.

Prefer:

- `HttpOnly`
- `Secure`
- Appropriate `SameSite`
- Short-lived sessions/tokens
- Rotation or revocation when supported

Review SPA/mobile requirements before changing token architecture. Do not blindly replace an intentional design without understanding the platform.

### 6. Server-side secrets

Secrets must remain server-side.

Examples:

- API keys
- Database passwords
- JWT signing secrets
- OAuth client secrets
- Private keys
- Webhook signing secrets
- Cloud credentials

Check:

- Secrets are not bundled into frontend/browser code.
- Public client identifiers are distinguished from actual secrets.
- Server responses do not leak secret values.
- Build-time variables intended for frontend use contain no credentials.

### 7. Keep `.env` off GitHub

Check that secret-bearing environment files are not committed.

Verify:

- `.env`
- `.env.local`
- `.env.production`
- framework-specific secret files
- credential JSON files
- private keys

are excluded as appropriate.

Confirm `.gitignore` coverage, but remember that adding a file to `.gitignore` does not remove it from Git history.

If a real secret was committed, recommend rotation/revocation in addition to removing it from source control.

### 8. No secrets in logs

Inspect application logs, debug output, error handling, tracing, and analytics.

Do not log:

- Passwords
- Session IDs
- Bearer tokens
- Authorization headers
- API keys
- Private keys
- Full payment data
- Sensitive personal information unless explicitly required and safely handled

Prefer redaction and allowlisted structured logging.

### 9. Parameterized SQL

All SQL containing user-controlled values must use parameterized queries, prepared statements, or safe ORM/query-builder bindings.

Fail when untrusted values are inserted using:

- String concatenation
- Template interpolation
- Manual quoting/escaping as the primary defense

Also inspect:

- Dynamic `ORDER BY`
- Table/column names
- Search filters
- Raw ORM queries

Identifiers that cannot be parameterized must be mapped from an allowlist.

### 10. Validate form inputs

Validate all untrusted input server-side.

Check:

- Required fields.
- Types.
- Length limits.
- Numeric/date ranges.
- Enum/allowlist values.
- Identifier formats.
- Nested object structure.
- Unexpected fields.
- Business-rule constraints.

Client-side validation is for UX only and must not be the only validation layer.

### 11. Block XSS

Review all places where untrusted content is rendered into HTML, templates, rich text, URLs, JavaScript, or attributes.

Prefer:

- Framework auto-escaping.
- Context-aware output encoding.
- Sanitization for intentionally allowed HTML.
- Avoiding unsafe DOM APIs and raw HTML insertion.
- Content Security Policy where appropriate.

Pay special attention to:

- `innerHTML`
- `dangerouslySetInnerHTML`
- template raw/unescaped output
- rich-text editors
- Markdown rendered as HTML
- user-controlled links and URL schemes

### 12. Validate uploads

Treat uploaded files as hostile.

Check:

- File size limits.
- Allowed extension/type allowlist.
- MIME/content verification when practical.
- Random/generated storage names.
- Storage outside executable/public application paths when possible.
- No path traversal.
- No executable server-side files.
- Image/document processing is done safely.
- Malware scanning is considered for higher-risk systems.
- Download responses set safe content headers.

Do not trust the original filename or client-provided MIME type alone.

### 13. Verify webhooks

Every incoming webhook must be authenticated according to the provider's documented scheme.

Check:

- Signature/HMAC verification.
- Verification uses the exact raw body when required.
- Timestamp/replay protection when supported.
- Secret remains server-side.
- Invalid signatures are rejected before business processing.
- Event IDs are handled idempotently when retries are possible.

Do not trust webhook source IP alone unless the provider explicitly requires it and it is used as an additional control.

### 14. Rate-limit requests

Apply rate limiting or equivalent abuse controls to sensitive and expensive endpoints.

Prioritize:

- Login
- Password reset
- Registration
- OTP/MFA
- Email verification resend
- Search
- Uploads
- Webhooks if applicable
- Public APIs
- Resource-intensive endpoints

Consider rate limits by account, IP, token, tenant, or operation depending on architecture.

Avoid a single overly broad limit that can cause trivial denial of service to legitimate users.

### 15. Tighten CORS

CORS must allow only the origins, methods, and headers actually required.

Check:

- No unnecessary `*` origin.
- Credentials are not combined with unsafe broad origins.
- Allowed origins are explicit in production.
- Origin reflection is not performed without strict validation.
- Preflight configuration is limited to required methods/headers.

Remember that CORS is a browser policy and is not an authentication mechanism.

### 16. Production debug off

Production must not expose development/debug behavior.

Check:

- Debug mode disabled.
- Stack traces hidden from untrusted users.
- Developer toolbars disabled.
- Verbose framework errors disabled.
- Source maps reviewed before public deployment.
- Test/admin/dev endpoints removed or protected.
- Default credentials and sample accounts removed.
- Error responses do not leak internal paths, SQL, secrets, or infrastructure details.

Server-side logs may retain diagnostic detail if access is restricted and secrets are redacted.

### 17. Patch dependencies

Review dependencies for known vulnerabilities and unsupported versions.

Check:

- Lockfiles are present where appropriate.
- Dependency audit tooling is run when available.
- Direct dependencies are maintained.
- Critical/high advisories are investigated.
- Framework/runtime versions are supported.
- Unused dependencies are removed when they increase attack surface.

Do not blindly upgrade major versions in a security review. Explain compatibility impact and apply the smallest safe change unless the user requests a broader upgrade.

### 18. Run Security Review Skill

Perform a final holistic pass after the individual checks.

Verify that:

- Findings have not created new vulnerabilities through the proposed fixes.
- Authentication, authorization, input handling, data storage, transport, secrets, dependencies, and production configuration were considered.
- Any security-sensitive area that could not be inspected is explicitly listed.
- Automated scanners are not treated as proof that the application is secure.
- The final report clearly separates confirmed issues from recommendations.

If another project-specific security review skill exists, run or follow it as an additional layer. This skill remains the baseline checklist.

## Review procedure

1. Determine the application architecture and trust boundaries.
2. Identify security-sensitive files and recent changes.
3. Trace authentication and authorization server-side.
4. Trace all user-controlled input to database, HTML, files, external commands, and network calls.
5. Inspect secrets/configuration/logging.
6. Review webhooks, uploads, CORS, rate limiting, and production settings when present.
7. Inspect dependency manifests and lockfiles.
8. Run available tests, linters, static analysis, or dependency security checks when safe and relevant.
9. Report findings with evidence.
10. Apply fixes only when requested or when the current task explicitly includes remediation.
11. Re-run the relevant checks after fixes.

## Required output format

Use this structure:

### Security Review

**Scope**
- What was reviewed.
- What was not available or not reviewed.

**Summary**
- Critical: N
- High: N
- Medium: N
- Low: N
- Info: N

**Findings**

For each finding:

`[SEVERITY] Short title`

- **Check:** checklist item number/name
- **Location:** file/path, function, route, or configuration
- **Evidence:** concise explanation of the insecure behavior
- **Impact:** what an attacker or unauthorized user could do
- **Fix:** smallest appropriate remediation
- **Verification:** how to confirm the fix works

**Checklist**

Mark each item as one of:

- `PASS`
- `FAIL`
- `PARTIAL`
- `NOT APPLICABLE`
- `NOT VERIFIED`

Use all 18 checklist items.

**Recommended next actions**
Only list actions justified by the findings. Put higher-severity confirmed issues first.

**Suggested commit message**
Provide a commit message suggestion only when code/config changes were made or proposed.

## Example concise checklist

| # | Check | Status |
|---|---|---|
| 1 | Protect admin routes | PASS |
| 2 | Server-side access | FAIL |
| 3 | Verify email | NOT APPLICABLE |
| 4 | Hash passwords | PASS |
| 5 | No local auth tokens | PARTIAL |
| 6 | Server-side secrets | PASS |
| 7 | Keep `.env` off GitHub | PASS |
| 8 | No secrets in logs | PASS |
| 9 | Parameterized SQL | PASS |
| 10 | Validate form inputs | FAIL |
| 11 | Block XSS | PASS |
| 12 | Validate uploads | NOT APPLICABLE |
| 13 | Verify webhooks | NOT APPLICABLE |
| 14 | Rate-limit requests | PARTIAL |
| 15 | Tighten CORS | PASS |
| 16 | Production debug off | NOT VERIFIED |
| 17 | Patch dependencies | PASS |
| 18 | Run Security Review Skill | PASS |

## Important boundaries

- Do not expose secrets in the review output.
- Redact sensitive values even if they already exist in source or logs.
- Do not generate exploit payloads beyond what is necessary to safely demonstrate or test a finding.
- Do not disable authentication, authorization, CSRF, TLS, validation, or other controls as a shortcut.
- Do not change production credentials automatically.
- Do not claim compliance with a security standard unless that standard was explicitly assessed.
