# Problem note format

Shared by `hint-coach` and `attempt-review`. The Templater template `Helpers/Templates/Problem Solving.md` makes the same note by hand: change both together.

## Paths

- Vault: `/home/qutuz0x9/MyData/Backend-Developer/CodeBase`
- Learner and tutoring rules: `<vault>/07- Problem Solving/CLAUDE.md`. Read it first.
- Problem notes: `<vault>/07- Problem Solving/06- Problems/<pattern folder>/<number> - <Title>.md`
- Progress Tracker: `<vault>/07- Problem Solving/00- Habit and Discipline/03- Progress Tracker.md`
- Mistake Journal: `<vault>/07- Problem Solving/04- Mock Interviews/03- Mistake Journal.md`
- Tasks: `<vault>/07- Problem Solving/Tasks/`, format in `<vault>/.claude/references/project-pulse-format.md`
- Statement fetcher (optional): `python3 /home/qutuz0x9/MyData/Backend-Developer/Projects/Problem-Solving/helpers/fetch_problem.py <url>`

## Finding or creating the note

Search `06- Problems` recursively for `<number> - *.md`. If there's no note, create it. Take the title, link, level and pattern from the problem's row in the Progress Tracker. Not in the tracker? Use the statement and the pattern `Mixed`.

| Tracker pattern        | Folder                    |
|------------------------|---------------------------|
| Array                  | `01- Arrays`              |
| Hash Map               | `02- Hash Map`            |
| Prefix Sum             | `03- Prefix Sum`          |
| Two Pointers           | `04- Two Pointers`        |
| Sliding Window         | `05- Sliding Window`      |
| Binary Search          | `06- Binary Search`       |
| Stack, Monotonic Stack | `07- Stack`               |
| Linked List            | `08- Linked List`         |
| Recursion              | `09- Recursion`           |
| Tree                   | `10- Trees`               |
| Heap                   | `11- Heap`                |
| Graph                  | `12- Graphs`              |
| Backtracking           | `13- Backtracking`        |
| Dynamic Programming    | `14- Dynamic Programming` |
| Anything else          | `15- Mixed`               |

Remove `\ / : * ? " < > | # ^ [ ]` from the file name, and create the folder if it's missing. Never overwrite an existing note.

## New note

Keep every heading exactly as written here, including the `## Attempt`, `## Rewrite`, `## Re-solve`, `## Solution I Was Given` and `## A Better Way` headings below. The banners and colored bars in `.obsidian/snippets/purple-headings.css` match this text.

`# Problem` holds the same text as the `## Problem` section of the problem's README: the short paraphrase, then every example and the constraints, copied word for word. Name no pattern or tag in it. Sections 1, 2 and 5 are the learner's own words. Leave them empty unless they give you the text. Never fill them with your own analysis, because that would give away the answer.

````markdown
---
tags:
  - topic/problem-solving
  - type/problem
link: <url>
Difficulty: Easy
Pattern: Hash Map
Language: typescript
code-folder: problems/leetcode/0242-valid-anagram
Date: YYYY-MM-DD
problem-status: in-progress
Result: ""
attempts: 0
hint-level: 0
saw-solution: false
---
---

# Problem

Short paraphrase of the statement.

## Examples

```txt
Every example, word for word.
```

## Constraints

- `The constraints, word for word.`

# 1. Understand

> My own words, before any code.

- **Input → output:**
- **Constraints:**
- **Example 1:**
- **Example 2:**
- **Edge case:**

# 2. Solve By Hand

> Solve my examples on paper, then write the steps in plain words. That's my slow solution.

1.

- **The slow way costs:** `O(?)`
- **What repeats?**

# 3. My Process

> Every hint and attempt, in order, even the wrong ones. `/hint-coach` and `/attempt-review` add to this section.

# 4. Final Solution

```ts
```

- **Time:** `O(?)`
- **Space:** `O(?)`

# 5. What I Learned

> [!key] Key idea
>

- **The clue that points to this pattern:**
- **Where I got stuck:**
- **Mistakes I made:**

# Re-solves

| Due | Done on | Result | Minutes | Note |
|---|---|---|---|---|
| | | | | |
| | | | | |
````

Properties: `code-folder` is the problem's folder inside the Problem-Solving repo, relative to the repo (empty if it has none). `Language` also sets the language of the note's code blocks. `problem-status` is `in-progress` or `solved`. `hint-level` is the highest level given so far. `Result` is `🟢`, `🟡` or `🔵`. Never add a `status` property: these notes aren't part of the todo → solid flow.

## Adding to "# 3. My Process"

Always add to the end of the section, directly before `# 4. Final Solution`, oldest first. Keep every earlier entry exactly as it is.

A hint:

```markdown
> [!idea] Hint L2 · Direction · 2026-11-02
> The hint, exactly as given.
```

An attempt:

````markdown
## Attempt 1 · 2026-11-02 · ❌ Wrong answer

```ts
the learner's code, word for word
```

> [!mistake] What I was told
> Only what the reply revealed. Fails on [1, 2], expected 3, got 2.

> [!idea] Hint L1 · Reframe · 2026-11-02
> The hint, exactly as given.
````

A re-solve uses `## Re-solve 1 · date · ✅ Passed` in the same place, with the same shape.

**Never write more than the reply revealed.** The learner will open this note while they're still solving.

## Hint levels

One message gives one hint at one level. No level ever contains the full solution: that comes only from `attempt-review`, after 5 real failed attempts.

| Level | Name           | Before there's code                                                               | When their code has a mistake                                      |
|-------|----------------|-----------------------------------------------------------------------------------|--------------------------------------------------------------------|
| 0     | Check yourself | Questions only: own words, 2 examples, 1 edge case. Nothing new                   | Say it fails. Ask what kind of input could break it                |
| 1     | Reframe        | The slow way and its cost. Ask what repeats                                       | One failing input with its expected output. Ask them to trace it   |
| 2     | Direction      | The family of pattern or data structure, without how to use it                    | Which part breaks: the loop, a condition, the update or the return |
| 3     | Key idea       | The idea that makes it work, on a different small example                         | The exact line, as a question about what it does on that input     |
| 4     | Structure      | Steps in plain words: what to keep, what changes each step, when to stop. No code | What that line should do, in words                                 |
| 5     | One line       | One line of TypeScript or one piece of syntax                                     | One corrected line                                                 |

**Level 5 limit:** if one line would basically solve the problem (common on warm-ups), show the syntax on a different example, with different variable names.

## Result

Work it out when the problem is solved:

| Result      | Rule                                                                                           |
|-------------|------------------------------------------------------------------------------------------------|
| 🔵 solution | `saw-solution: true` (5 failed attempts, or they saw a solution elsewhere)                     |
| 🟡 hint     | `hint-level` is 2 or higher                                                                    |
| 🟢 alone    | Everything else. Level 0–1 only makes them think; a failing test is what LeetCode shows anyway |

## Re-solve dates

| Result                                       | Re-solve 1           | Re-solve 2           |
|----------------------------------------------|----------------------|----------------------|
| 🟢                                           | Solved date + 7 days | `—`                  |
| 🟡 or 🔵                                     | Solved date + 3 days | Solved date + 7 days |
| Warm-up (its tracker cells already show `—`) | `—`                  | `—`                  |

Get today's date from `date +%F`, never from memory.
