---
name: done-means-proven
description: Require executed proof before reporting AI work as done. Use when planning acceptance checks, completing a build or other deliverable, reviewing agent output, or designing self-verifying agent workflows. Verify every requested outcome through its real interface, grade in a fresh context, gate irreversible actions with explicit human approval, and turn corrections into deterministic regression checks.
---

# Done means proven

## 1. Define proof before work

- Before building or reviewing, turn the request into a feature map. Name every required outcome in the user's words. For each, write the real user action or source to inspect, the expected observable result, and the evidence to capture.
- Derive expected results from the request, existing behavior the user relies on, or an authoritative source. For work already built, define the checks before inspecting the implementation or accepting prior results.
- Track each check as verified, failed, or unverified. Keep evidence for the artifact version and environment actually checked. Repeat affected checks after any material change.

## 2. Use the deliverable end to end

- **Website or app.** Open the running build through the real entry point. Exercise every in-scope button, link, and workflow. Check the resulting view, state, or destination and capture screenshots of the working page and meaningful states. Include error and permission paths where relevant.
- **Report or document.** Open the rendered deliverable. Trace every number to the exact source row, cell, or passage. Recalculate derived numbers and check the applicable units, date range, and rounding.
- **Command or workflow.** Run the normal CLI command or entry point on representative data. Record the invocation, actual output, exit status, and any expected file or state change. Use safe test data for irreversible paths and label dry-run evidence as such.
- Match the depth of verification to the stakes. Use tests, type checks, and CI as supporting evidence. Require an observed result for each promised outcome before marking it verified.

## 3. Have a fresh reviewer grade the work

- Give a separate reviewer a fresh session that has never seen the builder's reasoning, task thread, or verdict. Prefer a different model when available. Supply the original request, acceptance criteria, exact artifact, access to run it, and raw evidence as needed.
- Ask the reviewer to exercise the relevant paths independently, check whether the evidence covers the full request, and return findings and a verdict backed by observations. Treat builder-written tests as supporting evidence and independently check their assertions against the request.
- Assign fixes to the builder and send the revised version for fresh grading. Only a reviewer who did not build the version may issue the independent verdict. If a fresh reviewer is unavailable, report the executed checks and mark independent review pending.

## 4. Gate one-way actions with human approval

- Classify actions by reversibility and impact before execution. Use automated checks for reversible work within the user's authorization. Treat external sends, destructive deletion, payments, public publishing, and high-reach actions as one-way doors.
- Before crossing a one-way door, show or identify the exact action and its scope, including the target, audience, amount, content, or version where relevant. Require explicit human approval for that scope. An existing approval covers the action when its scope still matches. Material changes require a new approval.
- Without approval, stop at an authorized reversible step such as a draft, preview, or archive, or block the action. After execution, verify the real result with a receipt or by inspecting the destination. Check for a prior effect before retrying an uncertain action.

## 5. Turn corrections into checks

- For every corrected mistake, capture the failing behavior as a deterministic regression test, build check, validation rule, or assertion at the closest reliable enforcement point. Prioritize recurring mistakes. Run the check automatically in the normal workflow.
- Show the check failing on the known-bad behavior and passing after correction, using a controlled fixture when needed. Keep the assertion tied to the user's observable expectation. If the check cannot be installed or run, record the gap and the specific blocked check.
- When designing a self-verifying workflow, make current evidence and an independent verdict required inputs for completion. Require the human approval record at the one-way action boundary. Exercise failing and passing cases in the inner loop before automating the outer loop.

## Report the result

Claim completion only when the feature map has executed proof for every requested outcome, the final version passed fresh grading, and any required one-way actions were authorized and verified. Summarize the observed evidence and reviewer outcome. State any failed, unverified, or approval-pending item and what it prevents you from claiming.

Source inspiration is Lauren Tan's AI Engineer talk, [All Code Is Slop (Except Mine)](https://ai.engineer/talks/O_zcc6Xl12g-all-code-is-slop-except-mine).
