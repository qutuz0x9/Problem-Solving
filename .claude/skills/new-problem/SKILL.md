---
name: new-problem
description: Starts a new coding problem from its link in one go. Asks the language, creates the folder in the Problem-Solving repo with a filled README, puts LeetCode's starter code in the solution file, creates its git branch, and creates the problem's Obsidian note in the right pattern folder. Use for explicit "/new-problem [link]", or asks like "start problem 111", "set up this problem", "new problem", or when the user pastes a problem link to begin solving it.
argument-hint: "[problem link]"
---

# New Problem

One command sets up everything a problem needs. Tests and benchmarks are not made here, because they need a working solution: `attempt-review` makes them when the problem passes.

Read `/home/qutuz0x9/MyData/Backend-Developer/Projects/Problem-Solving/.claude/skills/attempt-review/references/problem-note.md` first. It has the paths and the note format. Then read `07- Problem Solving/CLAUDE.md` in the vault. The repo is `/home/qutuz0x9/MyData/Backend-Developer/Projects/Problem-Solving`.

## Steps

1. **Get the link.** If there's none, ask for it. No link at all (a company question, for example)? Ask them to paste the statement.

2. **Fetch it.** Run `python3 <repo>/helpers/fetch_problem.py "<link>"`. It prints JSON with `platform`, `number`, `slug`, `title`, `difficulty`, `tags`, `url`, `folder`, `statement_markdown`, `statement_missing`, and, for LeetCode, `starter_code`. If it fails or `statement_missing` is true, ask them to paste the statement. Never guess it from memory.

3. **Stop if it already exists.** Check for `problems/<platform>/<folder>` in the repo and for the note in `06- Problems`. Never overwrite either one: create only whichever is missing, and say what was already there.

4. **Ask, in one `AskUserQuestion` call:**
   - **Language:** `TypeScript (Recommended)`, `C++`, `Python`. "Other" covers `javascript`, `go` and `rust`.
   - **Source:** only if the fetch couldn't tell (`platform` is `other`): `Company or interview question`, `Codeforces`, `Codewars`. The link already answers this otherwise.
   - **Pattern:** only if the problem has no row in the Progress Tracker: `Keep it hidden (Recommended)` or `Show it`. Knowing the pattern is half the problem, so unseen problems should hide it.

5. **Choose the category.** In the tracker → that row's pattern. Not in the tracker and hidden → `Mixed`, and write `Tags: hidden until solved` in the README. Not in the tracker and shown → the closest pattern from the fetched tags.

6. **Go to the problem's branch,** `solve/<folder>`, because `main` only accepts pull requests. Run `python3 <repo>/.claude/skills/problem-issues/scripts/issues.py problem <number>` for a problem in the tracker, and `git -C <repo> branch` and `git -C <repo> status --short` otherwise.
   - Already on it → stay. It exists → `git -C <repo> switch solve/<folder>`.
   - On `main`, or any branch that isn't `solve/` → `git -C <repo> fetch origin`, then `git -C <repo> switch -c solve/<folder> --no-track origin/main`. Uncommitted changes come along and aren't part of the problem, so say so in one line. If git refuses because of them, show its message and stop.
   - On another `solve/` branch that isn't merged → that problem is unfinished. Ask with `AskUserQuestion`: `Continue <that problem> (Recommended)`, or `Pause it and start this one`. Pausing commits only that problem's folder and `README.md` there, as `chore(leetcode): pause <that folder>` (its platform as the scope), and that exact message must be in the option. Then create the new branch as from `main`.
   - Branches in `merged_leftovers` are finished: never ask about them.

7. **Create the repo folder.** Run `make -C <repo> new PLATFORM=<platform> LANG=<lang> NUM=<number> NAME=<slug> URL=<url> TITLE="<title>"`, leaving `NUM` out for `codewars` and `other`. Then fill the README by following steps 4 and 5 of `<repo>/.claude/skills/problem-readme/SKILL.md`, running `make index` and `make docs` with `make -C <repo>`. If tags are hidden, keep them out of the README, the Obsidian note and your reply.

8. **Add the starter code (TypeScript and JavaScript only).** Replace the stub in `solution.<ext>` with `starter_code` for that language, so the function has LeetCode's real name and parameters. In TypeScript:
   - Export the function, and keep this as its body so tools still see it as unsolved: `throw new Error("TODO: implement");`
   - If the starter has a commented class (`ListNode`, `TreeNode`), uncomment it and export it.
   - Keep the file's header comment.

   Other languages keep the scaffold's `solve()`.

9. **Create the Obsidian note** in the category's folder, exactly as the reference says. Set `code-folder` and `Language`. Fill `# Problem` with the README's problem text, so they only need this one file open. Leave sections 1, 2 and 5 empty: they're the learner's own words, and filling them would give away the answer.

10. **Reply in at most 5 lines:** the solution file path, the note path, and the next step: "Open the note, write the problem in your own words, and solve your examples on paper first."

## Rules

- Never write any part of the solution. The starter is only LeetCode's empty function.
- Never push anything. Never commit or stage, except to pause a problem in step 6 after their yes.
- Never overwrite an existing folder or note.
- Don't create tests, benchmarks or tracker entries here.
- Use the language they write in, with plain words.
