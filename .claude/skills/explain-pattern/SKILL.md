---
name: explain-pattern
description: Explains a problem-solving pattern (hash map, sliding window, recursion, ...) by writing it into the matching note in the user's Obsidian vault, in their own 9-step study format, with TypeScript code that was really run. Never uses the problem they're solving as the example. Use for explicit "/explain-pattern [pattern]", or asks like "explain sliding window", "teach me this pattern", "I don't know this pattern", "what is a monotonic stack".
argument-hint: "[pattern name]"
---

# Explain Pattern

Teach the pattern through the note, so they can read and edit it in Obsidian. Chat only gets a short report.

Read `07- Problem Solving/CLAUDE.md` in the vault first. The vault is `/home/qutuz0x9/MyData/Backend-Developer/CodeBase`.

## Steps

1. **Find the note.** Look in `07- Problem Solving/01- Common Patterns/` and `03- Advanced Patterns/`, matching the name loosely. Use the note that exists rather than making a new one. Create one only if nothing fits, as the next number in the right folder (core patterns in `01-`, big tech track topics in `03-`), and say so.

2. **Check what they're solving.** Find notes in `06- Problems` with `problem-status: in-progress`. **Never use those problems as your examples, and never lay out how the pattern solves them.** If they ask whether this pattern fits their current problem, follow the `hint-coach` levels instead of answering in the note.

3. **Respect what's there.**
   - Empty note (only frontmatter) → write the whole lesson.
   - Note has content → read all of it, keep everything they wrote, and add only what's missing in the steps below. Ask before rewriting or removing any of their text.

4. **Write it in their format, one section per step, in this order:**
   1. Definition
   2. How it works: the full operation, in theory, and why it's correct
   3. Time and space complexity, saying what `n` means and why
   4. A diagram in a plain code block, on a tiny input
   5. A Mermaid flowchart of the loop, with each condition on its arrow
   6. How to recognize the pattern, and when it does NOT apply
   7. Mistakes solvers make with it
   8. A simple TypeScript example, explained well: first what each part does, then a step-by-step trace with variable values
   9. A full summary table: Mental model, Template, Recognize, Mistakes

   Keep the note's existing frontmatter. An empty or new note uses the frontmatter from the folder's `CLAUDE.md`, with `status: learning`.

5. **Run the code first.** Put each example in a new temp folder (`mktemp -d`), run it with `node`, check that the output matches your comments and trace, then delete the folder. Say so plainly if something couldn't be run.

6. **Reply in at most 4 lines:** the note path, what was added, and that the code was run. Don't paste the lesson in chat.

## Style and accuracy

- They're a beginner who learns best step by step: plain sentences, one line to define each new term, and the *why* before the *how*.
- One small example traced fully beats several shallow ones.
- Keep Mermaid diagrams to about 5–10 nodes, and make them match the code exactly.
- Use `const`/`let` and strict types, with no clever one-liners that hide the loop.
- Link other notes with `[[...]]` only if they exist. Name LeetCode problems only if you're sure they exist.

## Rules

- Change only that one note. Never touch the tracker, tasks or problem notes.
- Never commit, push or stage anything.
