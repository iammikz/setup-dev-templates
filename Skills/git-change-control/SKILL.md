---
name: git-change-control
description: Use when modifying code or files inside a Git repository during development work.
---

# Git Change Control

## Core Rule

Never run commands that stage or commit changes unless the user explicitly requests that action.

This prohibition includes:

- `git add`
- `git commit`
- `git commit --amend`
- `git merge --commit`
- Any script, alias, IDE action, or tool that stages or commits changes
- Combining staging or committing with another requested command unless the user clearly authorized it

Do not interpret requests such as “finish,” “implement,” “fix,” “complete,” “prepare,” or “get this ready” as permission to stage or commit.

## Required Development Workflow

After making changes:

1. Leave all modified and newly created files unstaged.
2. Review the working tree using read-only commands when useful, such as:
   - `git status --short`
   - `git diff`
   - `git diff --stat`
3. Summarize the files changed and the work completed.
4. Provide a suggested commit message, but do not execute it.

Use this completion format:

```text
Changes completed and left unstaged.

Suggested commit message:
<type>(<optional-scope>): <concise description>
```

## Explicit Authorization

Staging or committing is allowed only when the user directly says something equivalent to:

- “Run git add.”
- “Stage these changes.”
- “Commit the changes.”
- “Commit using this message: ...”
- “Stage and commit everything.”

When authorization is limited, follow it exactly. For example:

- Permission to stage is not permission to commit.
- Permission to commit already-staged files is not permission to stage additional files.
- Permission to commit one set of files is not permission to include unrelated changes.
- A request for a commit-message suggestion is not permission to commit.

## Commit Message Suggestions

Prefer a concise Conventional Commit-style suggestion when appropriate:

```text
feat: add checkout order forwarding
fix: prevent duplicate API submissions
refactor: simplify project command handling
test: expand checkout event coverage
docs: document local development setup
chore: update development configuration
```

The user retains final control over the exact commit message.
