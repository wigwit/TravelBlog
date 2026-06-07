---
name: post-change-workflow
description: >-
  After editing code in a Node/npm project, run the dev server, then ask the
  user about git commit and push unless they already specified. Use when finishing
  implementation tasks, bug fixes, refactors, or any workspace file changes in
  JavaScript/TypeScript/Next.js repos.
---

# Post-change workflow

Apply this skill **at the end of every task that changes project files**, unless the user opts out or the task is read-only (questions, reviews, planning only).

## Skip entirely when

- User says not to run dev, commit, or push
- User already said "commit and push" (or "don't commit") in the same request
- No files were created or modified
- Task was explanation/review only with zero edits

## Step 1 — Run the dev server

After code changes, verify the app locally:

```bash
cd <project-root>   # directory with package.json
npm run dev -- -H 127.0.0.1
```

- If a dev server is **already running** for this project, say so and skip starting another; hot reload is enough.
- If `npm run dev` fails in sandbox, retry with full permissions (`all`).
- On first run in a fresh clone, run `npm install` first.
- Tell the user the URL (usually http://127.0.0.1:3000).

For non-Next apps, use the project's dev script from `package.json` (e.g. `npm run dev`, `npm start`).

## Step 2 — Ask about commit (unless user already specified)

If the user **did not** already say whether to commit, ask:

> Want me to commit these changes?

**Do not commit** until they answer yes.

When they say **yes**:

1. Run in parallel: `git status`, `git diff`, `git diff --staged`, `git log -5 --oneline`
2. Draft a **1–2 sentence** commit message focused on **why**, not a file list
3. Show the proposed message and wait for approval if they didn't give exact wording
4. Stage relevant files; never stage secrets (`.env`, credentials)
5. Commit using a HEREDOC message
6. Run `git status` to confirm success

Follow the user's git safety rules: no force push, no `--amend` unless allowed, no hook skipping.

## Step 3 — Ask about push (unless user already specified)

After a successful commit—or if there were already unpushed commits—if the user **did not** already say whether to push, ask:

> Want me to push to the remote?

**Do not push** until they answer yes.

When they say **yes**:

```bash
git push origin HEAD
```

(or the branch they specify). If auth fails, report the error and give fix steps (e.g. `gh auth login`); do not retry blindly.

Push is **always a separate question** from commit, even when they said yes to commit.

## User intent shortcuts

| User says | Do |
|-----------|-----|
| "commit and push" | Commit (with message), then push—no extra asks |
| "commit only" / "don't push" | Commit; do not ask about push |
| "push only" | Push; skip commit ask if nothing to commit |
| "don't commit" | Skip commit and push asks |
| No mention of git | Ask commit, then ask push |

## End-of-task summary

When wrapping up a coding task, briefly include:

1. What changed
2. Dev server status / URL
3. Commit/push status—or the questions above if still pending
