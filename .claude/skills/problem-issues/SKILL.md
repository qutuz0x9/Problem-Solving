---
name: problem-issues
description: Publishes the week's planned problems from the user's Obsidian vault as GitHub issues in the Problem-Solving repo, then guides them through one branch and one pull request per problem, which closes the issue. Use for explicit "/problem-issues [week | start <number> | pr <number> | sync]", or asks like "create issues for this week", "make GitHub issues for my problems", "how do I open the PR for 1480?", "are my issues in sync?". It never chooses problems (use mentor-ps) and never sets up, hints on or reviews one (use new-problem, hint-coach, attempt-review).
argument-hint: "[week | start <number> | pr <number> | sync]"
---

# Problem Issues

The vault decides what to solve, and GitHub shows it. `/mentor-ps` and `/plan-tasks week` choose the problems; this skill
only publishes them and teaches the branch and pull request workflow. The user is a beginner, so explain each new term in
one line and keep replies short.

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

Run `issues.py problem <number>`. Print the commands for them to type, and never run them yourself.

Stop first if one of these is true:

- **No issue:** offer `week`. Don't create a single issue on the side.
- **`uncommitted` isn't empty:** list the files. They should commit them with `/git-commit` or put them away first.
- **`other_solve_branches` isn't empty:** name them. One problem at a time, because every problem changes the index table
  in `README.md`, and two open branches would conflict there. If they still want to go on, respect it, and say that the
  fix for that conflict is `make index`.
- **`branch_exists`:** the only command they need is `git switch <branch>`.

Then print this, with the real branch name:

```sh
git switch main            # go to the main branch
git pull                   # get the latest version from GitHub
git switch -c <branch>     # create a branch (your own copy to work on) and move to it
```

Next step: `/new-problem <url>`, then solve it as usual.

## Mode: pr

Run `issues.py problem <number>`. Give only the next command that's needed, with one line on what it does. Wait for them to
run it, then run the script again and give the next one.

| State                                   | What they do next                                                                                                                           |
|-----------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------|
| `note_status` isn't `solved`            | `/attempt-review` first. A pull request is for a finished problem                                                                           |
| `current_branch` isn't `branch`         | `git switch <branch>`, or `start` if the branch doesn't exist                                                                               |
| `uncommitted` isn't empty               | `/git-commit`, with the footer `Closes #<issue>`                                                                                            |
| Commits, and no pull request            | `git push -u origin HEAD`, then `gh pr create --web`. They fill in the template, with `Closes #<issue>` and the commit subject as the title |
| Pull request open                       | `gh pr checks --watch` (waits for CI, the automatic tests), then `gh pr merge --squash --delete-branch` if it's green                       |
| Pull request merged                     | `git switch main && git pull`, then check that `issue.state` is `CLOSED`                                                                    |
| Pull request merged, issue still `OPEN` | The text had no `Closes #<issue>`. They run `gh issue close <issue>`                                                                        |
| Pull request closed and not merged      | Ask what happened before suggesting anything                                                                                                |

If CI fails, show them how to read it (`gh pr checks`), and ask what they think went wrong before explaining. Never fix
their solution: that belongs to `/attempt-review`.

## Mode: sync

1. Run `issues.py sync` and list the mismatches, each with its smallest fix. The vault leads: never tell them to tick the
   tracker because an issue is closed.
2. Run `issues.py week`. If `resolves.add` isn't empty, offer to add those lines, and after a yes run
   `week --apply --resolves` with no `--only`.
3. Close, reopen or edit an issue only after a yes for that exact issue.

## Rules

- Never commit, push, stage, create a branch or open a pull request. The user types those.
- Never write in the vault: not the tracker, tasks or notes.
- **The repo is public.** Nothing from problem notes, attempts, hints, results, mentor sessions, the coach or the user's
  schedule goes into an issue. Use the script's text as it is.
- Never name a pattern the script left out.
- Never suggest more problems to fix a bad week. Open issues carry over, and nothing is "behind".
