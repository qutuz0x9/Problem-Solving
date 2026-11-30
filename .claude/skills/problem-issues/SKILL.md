---
name: problem-issues
description: Publishes the week's planned problems from the user's Obsidian vault as GitHub issues in the Problem-Solving repo, then finishes each solved problem with one branch and one pull request, which closes the issue. Use for explicit "/problem-issues [week | start <number> | pr <number> | sync]", or asks like "create issues for this week", "make GitHub issues for my problems", "open the PR for 1480", "finish this problem", "are my issues in sync?". It never chooses problems (use mentor-ps) and never sets up, hints on or reviews one (use new-problem, hint-coach, attempt-review).
argument-hint: "[week | start <number> | pr <number> | sync]"
---

# Problem Issues

The vault decides what to solve, and GitHub shows it. `/mentor-ps` and `/plan-tasks week` choose the problems; this skill
only publishes them and runs the git steps of a solved problem. The user wants to think about problems, not git, so keep
replies short and explain a new term in one line.

The script is `python3 /home/qutuz0x9/MyData/Backend-Developer/Projects/Problem-Solving/.claude/skills/problem-issues/scripts/issues.py`.
Its docstring has the rules. Every fact you state comes from its output. If it fails, show its message and stop.

No argument means `week`.

## Mode: week

Run on Saturday, after `/mentor-ps week` and `/plan-tasks week`.

1. Run `issues.py week`, adding `--date YYYY-MM-DD` if they named another week. It changes nothing.
2. Show a table: `Problem | Due | Labels | Milestone`. Under it, one line for each of these that isn't empty:
   `carried_over`, `already_open`, `waiting` (no free slot), `closed_but_planned`, `tasks_not_in_tracker`, and the number of
   `resolves.add` lines. A milestone is a group of issues with a progress bar.
   - `create` is empty because there are no slots → say that finishing an open issue comes first. Never raise the limit.
   - `create` is empty because no task has a due date this week → tell them to run `/plan-tasks week`.
3. Ask with `AskUserQuestion`: create all, choose some, or cancel. Issues are public, so create only what they approve.
   Silence or a vague reply is not a yes.
4. Run it again with `--apply --only <approved numbers>`, the same `--date`, and `--resolves` only if they approved the
   re-solves.
5. Reply with the issue links and the next step: `/problem-issues start <number>`.

## Mode: start

Run `issues.py problem <number>` and use its `url` to follow `/new-problem <url>`, which also creates the branch. No issue
for a planned problem → offer `week` first.

## Mode: pr

Finish a solved problem: one question, then everything happens. Without a number, the script uses the `solve/` branch
they're on.

1. **Check.** Run `issues.py problem [number]`, and go to the first row that fits:

   | State                           | What to do                                                                                      |
   |---------------------------------|-------------------------------------------------------------------------------------------------|
   | A pull request is `MERGED`      | Continue at step 6                                                                              |
   | A pull request is `OPEN`        | Continue at step 5                                                                              |
   | A pull request is `CLOSED`      | Ask what happened before doing anything                                                         |
   | `note_status` isn't `solved`    | Stop: `/attempt-review` first. No note (`null`) also means it isn't finished                    |
   | `current_branch` isn't `branch` | Both exist and nothing is uncommitted → `git switch <branch>`. Otherwise see Wrong branch below |

2. **Run the checks** in the repo: `make test` and `make lint` with `DIR=<folder>`, then `make index` and `make docs`. If
   one fails, stop and show it. Formatting may be fixed with the formatter. Their solution is never fixed here: that
   belongs to `/attempt-review`.
3. **Draft and ask once.** Write the commit message by the rules of the `git-commit` skill, for example
   `feat(leetcode): solve 1480 running-sum-of-1d-array in TypeScript`. The pull request's title is the commit subject. Its
   text is `.github/pull_request_template.md` filled in, with `Closes #<issue>`, and with the key idea and Big-O taken
   from the problem's `README.md`, never from the vault. Tick only what is true. Then `AskUserQuestion`, with the full
   message, the files in `to_commit` and the pull request text in the `preview` of the first option:
   - **Commit, open the PR, merge when green (Recommended)**
   - **Commit and open the PR**: they merge it
   - **Edit**: change it, show it again, ask again
   - **Cancel**: change nothing

   The yes covers exactly this text and this one pull request. `other_changes` are never committed here: name them in one
   line. No issue (a problem outside the plan) → show one in the same preview, and create it with the `problem` label,
   the title from the script and the link as its text.
4. **Commit and open it.** `git add` the paths in `to_commit` one by one, check that `git diff --cached --name-only`
   matches them exactly, commit with the approved message, `git push -u origin HEAD`, then
   `gh pr create --title ... --body-file ...`. Commits already exist and nothing is left to commit → skip to the push.
5. **Wait for CI:** `gh pr checks <pr> --watch`, trying again after a few seconds if no check is listed yet.
   - Red → show the failing step in plain words and stop. Never merge, never use `--admin`.
   - `mergeable` is `CONFLICTING` → `git fetch origin && git merge origin/main`. If only `README.md` conflicts:
     `git checkout --theirs README.md`, `make index`, `git add README.md`, `git commit --no-edit`, push, and wait again.
     Anything else → `git merge --abort`, and say which files conflict.
6. **Merge and clean up**, if they chose it: `gh pr merge <pr> --squash --delete-branch`. Then `git switch main`,
   `git fetch --prune origin`, `git merge --ff-only origin/main`. Run the script again: the issue must be `CLOSED`. Delete
   the branches in `merged_leftovers` with `git branch -D`: the squash merge already has their work.
7. **Reply in at most 3 lines:** the pull request, the closed issue, and the next open issue.

**Wrong branch:** they solved it on `main` or on another branch. If the changes are uncommitted and the branch doesn't
exist, `git switch -c <branch>` takes them along. If they were committed there, explain it in one line and ask before
moving anything.

## Mode: sync

1. Run `issues.py sync` and list the mismatches, each with its smallest fix. The vault leads: never tell them to tick the
   tracker because an issue is closed.
2. Run `issues.py week`. If `resolves.add` isn't empty, offer to add those lines, and after a yes run
   `week --apply --resolves` with no `--only`.
3. Close, reopen or edit an issue only after a yes for that exact issue.

## Rules

- Commit, push, open or merge a pull request only in `pr`, after the yes of that run, and only for that problem. Never push
  to `main`, force push, amend, or skip a check.
- Never write in the vault: not the tracker, tasks or notes.
- **The repo is public.** Nothing from problem notes, attempts, hints, results, mentor sessions, the coach or the user's
  schedule goes into an issue. Use the script's text as it is.
- Never name a pattern the script left out.
- Never suggest more problems to fix a bad week. Open issues carry over, and nothing is "behind".
