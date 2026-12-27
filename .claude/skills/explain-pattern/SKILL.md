---
name: explain-pattern
description: Explains a problem-solving pattern (hash map, sliding window, recursion, ...) by writing a lesson in 3 short parts into the matching note in the user's Obsidian vault. Starts from a small story solved by hand, then the trick as a picture, then the code next to the hand steps, with checks and TypeScript code that was really run. Also re-explains one confusing piece in a different way. Never uses the problem they're solving as the example. Use for explicit "/explain-pattern [pattern]", or asks like "explain sliding window", "teach me this pattern", "I don't know this pattern", "what is a monotonic stack", "I don't understand the prefix sum lesson", "explain the indexes another way".
argument-hint: "[pattern name] [the part that is confusing]"
---

# Explain Pattern

Teach the pattern through the note, so they can read and edit it in Obsidian. Chat only gets a short report.

Read `07- Problem Solving/CLAUDE.md` in the vault first (`/home/qutuz0x9/MyData/Backend-Developer/CodeBase`), then
`references/lesson.md` in this skill's folder: it has the lesson's parts, the writing rules and the final check.

## Write a lesson

1. **Find the note.** Look in `07- Problem Solving/01- Common Patterns/` and `03- Advanced Patterns/`, matching the name
   loosely. Use the note that exists. Create one only if nothing fits, as the next number in the right folder (core
   patterns in `01-`, big tech track topics in `03-`), and say so.

2. **Find what they already know.** Read the notes in `06- Problems`.
   - A **solved** problem that uses a piece of this pattern is the best bridge: start from the code they wrote.
   - A problem with `problem-status: in-progress` is **never an example, and the lesson never lays out how the pattern
     solves it.** The same for the problems still ahead in the tracker. If they ask whether this pattern fits their current
     problem, follow the `hint-coach` levels instead.
   - The **Mistake Journal**, `Where I got stuck` in their notes, and `weak` in `07- Pattern Practice` say what to slow
     down on.

3. **Respect what's there.** Empty note (only frontmatter) → write the whole lesson. Note has content → keep everything
   they wrote, and add only what's missing. Ask before rewriting or removing any text.

4. **Plan before writing.** Decide these five, and drop anything that doesn't serve them:
   - **The story:** small, everyday, solvable by hand in two minutes, with numbers under 10.
   - **The waste:** what the slow way does again and again, counted in numbers.
   - **The picture:** one drawing that makes the trick obvious. The whole lesson reuses it.
   - **The steps:** 2 to 4 named steps (`Step 1: …`). The same names appear by hand, in the code and in the summary.
   - **The hard part:** the one thing beginners get wrong here (usually an index, a condition or an update), and how the
     picture answers it.

5. **Write it** with the parts in `references/lesson.md`. Keep the note's frontmatter. An empty or new note uses the one
   in the folder's `CLAUDE.md`, with `status: learning`.

6. **Run the code first,** in a new temp folder (`mktemp -d`), with `node`. Check every output, every trace value, and
   **every number in the text and the pictures.** Delete the folder. Say so plainly if something couldn't be run.

7. **Do the final check** in `references/lesson.md`, and rewrite what fails it.

8. **Reply in at most 5 lines:** the note path, the story used, that the code was run, "read Part 1 only, then stop", and
   that they can say which section lost them.

## When they're confused

"I don't understand" is about the lesson, never about them. Don't rewrite the lesson, and don't send them back to read it
again.

1. **Find the exact spot.** They named it → go on. Otherwise ask with `AskUserQuestion`: which part they reached, with the
   lesson's own section names as options.
2. **Check one step before it** with one small question in chat. Often the real gap is there.
3. **Explain only that piece, another way:** a different picture or an even smaller example (2 or 3 numbers), in at most 10
   lines. Never the same words again.
4. **Ask them to say it back** or to answer one tiny case. Wrong → try a third way. Three ways failed → offer a live
   walk-through, one line of a trace at a time.
5. **It clicked → save it** in the note, right after the confusing section:
   `> [!idea] Another way to see it`, with the explanation that worked. If they said it in their own words, use those.
6. A lesson that confused them in several places → offer to rewrite it, and wait for a yes.

## Rules

- Change only that one note. Never touch the tracker, tasks or problem notes.
- Never fill `# In My Own Words`: that section is theirs.
- Never commit, push or stage anything.
