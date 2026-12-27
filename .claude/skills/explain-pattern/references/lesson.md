# The lesson: parts, writing rules and final check

One lesson, 3 parts of about 10 minutes. They can stop after any part and still have learned something whole.

## The opening

Two or three lines, no formula: what they'll be able to do, and that each part ends with a stop. Nothing else. The summary
is at the end, because a summary of something unknown only confuses.

## Part 1: The Idea (no code)

| Section                   | What it does                                                                                                                              |
|---------------------------|-------------------------------------------------------------------------------------------------------------------------------------------|
| **1. Solve This by Hand** | The story and 2 or 3 questions with small numbers. Ask them to solve it on paper, then show the simple way they most likely used          |
| **2. What Repeats?**      | Point at the repeated work in section 1. Count it. Then the same count for 1,000 items, so the pattern has a reason to exist              |
| **3. The Trick**          | The picture, on the same numbers. Solve the same questions again with it, and show the answers are equal. Then one line on why it's right |
| **4. Its Name**           | Only now: the pattern's name and a one-sentence definition, in words from the story                                                       |
| **Check 1**               | 2 or 3 small questions without code, with folded answers (`> [!question]-`). Then `> [!success] Stop here`, and what they now know        |

## Part 2: From the Idea to Code

| Section                        | What it does                                                                                                                                                                                                       |
|--------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **5. Your Hand Steps in Code** | A table, `Step`, `By hand`, `In code`. Then the whole code, where the step names are the comments. Names from the story (`km`, not `nums`). If they wrote a piece of it in a solved problem, start from their code |
| **6. Watch It Run**            | One trace table with every variable, one row for each turn of the loop, on the numbers of section 1                                                                                                                |
| **7. The Hard Part**           | The one confusing thing, answered with the picture. Show what goes wrong without it. Then the bridge to other people's code: the usual names and the usual formula                                                 |
| **Check 2**                    | Predict first, then run: 2 or 3 calls, with folded answers. Then `> [!success] Stop here`                                                                                                                          |

## Part 3: Use It Yourself

| Section                           | What it does                                                                                                                        |
|-----------------------------------|-------------------------------------------------------------------------------------------------------------------------------------|
| **8. Your Turn**                  | The same steps in a new story, with 2 or 3 blanks (`____`), the usual names, and a folded answer                                    |
| **9. Same Steps, New Story**      | A second example, compared in a table: what stays the same, what changes. A solved problem of theirs is ideal                       |
| **10. When to Use It**            | The clues in a problem's words, and 2 or 3 tempting cases where it does NOT fit, each with the reason. Where it exists in real life |
| **11. Time and Space Complexity** | Always there, with this name. See the next heading                                                                                  |
| **12. Common Mistakes**           | At most 3. The wrong line, what it gives on the story's numbers, and how the picture shows it                                       |
| **13. Summary**                   | One screen: the picture in words, the steps, the core lines, time and space, the clue                                               |
| **In My Own Words**               | A heading and one question to answer without looking. Empty: it's theirs                                                            |

A flowchart (Mermaid, 5 to 10 nodes) joins section 6 only when the loop has a decision that the trace can't show well.

### Section 11: Time and Space Complexity

Every lesson has it, and it teaches them to find the Big-O, not only to read it.

1. **What Big-O means** in one line, and what each letter is (`n`, `q`, `k`), in words from the story.
2. **How to find it,** as two questions: how many times does the loop run, with how much work in one turn? What new thing do I
   store, and how long does it get?
3. **A time table:** the slow way, then each function or step of the pattern, then the total. Every row says why, in a way
   they can count in the code. Explain once why parts add (one after the other) or multiply (one inside the other).
4. **The numbers:** slow way against the pattern for 3 input sizes, counted by code that ran.
5. **A space table:** the slow way and each function. Say whether the output counts, and why `+ 1` disappears.
6. **The trade** in one line: what is paid, and what is won.
7. **Two folded questions:** the Big-O of section 8's code, and of one solved problem of theirs. Choose the one where they were
   wrong before, if there is one.

Say *worst case* or *average* when they differ (a hash map lookup, for example), in one line.

## Writing rules

- **Simple English.** Short sentences, one idea in each. Everyday words. A new term gets one line the first time.
- **One new thing in each section.** A symbol, an index or a name appears only when the last section made them need it.
- **Why before how.** Nobody needs a trick before they have felt the waste.
- **One story, one set of numbers** from section 1 to section 7. No new example in between.
- **Never an index without the picture.** Every `i`, `+ 1` or `- 1` can be pointed at in the drawing.
- **Never say the same thing twice** in a diagram, a table and a paragraph. Choose the clearest one, and put labels inside
  it.
- **The most readable code wins:** plain loops, named values (`const after = …`), `push` over index arithmetic at first.
  `const`, `let` and strict types. Show the shorter usual form in section 7.
- **Something to do at least every 10 minutes.** Answers are folded, so they can try first. Low stakes: a wrong prediction
  is useful, and the text says so.
- **About 250 to 450 words of prose for a part,** not counting code, tables and checks. Cut before adding.
- Use a story that `07- Pattern Practice` doesn't use for this pattern. Link notes with `[[...]]` only if they exist. Name
  LeetCode problems only if you're sure they exist, and only solved ones as examples.

## Final check

Read it as someone who has never seen the pattern, top to bottom. Every answer must be yes:

1. Could a person who can't code follow Part 1?
2. Does section 2 make the slow way feel slow, with a number?
3. Is there no formula, Big-O or general definition before the trick was seen working?
4. Can every code line be matched to a step done by hand?
5. Can every index be pointed at in the picture?
6. Does each section need only what came before it?
7. Is every number in the text, the pictures and the answers from code that ran?
8. Does section 11 give time and space for the slow way, for every function and in total, each with a reason they can count?
9. Could anything be cut without losing a step? Then cut it.

## Where this comes from

- Concrete first, then more abstract, and the teacher must point out how the two connect:
  [ASCD](https://ascd.org/el/articles/balancing-the-concrete-and-the-abstract),
  [Wilson's ten rules for a lesson](https://third-bit.com/2018/08/18/ten-simple-rules-for-creating-an-effective-lesson/),
  which also asks for a check every 10 to 15 minutes.
- Beginners learn more from worked examples than from solving alone, if the example makes them explain, varies its story
  and leaves more and more steps to them:
  [MIT Teaching + Learning Lab](https://tll.mit.edu/teaching-resources/how-people-learn/worked-examples/).
- Naming the purpose of each step helps beginners, who can't see it alone, use it in new problems:
  [Margulieux, Morrison and Decker, 2019](https://par.nsf.gov/servlets/purl/10171487). It's a pilot: the gain was in early
  uses of a concept.
- Few new things at a time, labels inside the diagram, nothing repeated:
  [Raspberry Pi Foundation on cognitive load](https://static.raspberrypi.org/files/curriculum/quickreads/1-Pedagogy_Summary_Cognitive_Load_Theory_V14b_2023.pdf).
- Read and predict before writing, and start from code that works:
  [Raspberry Pi Foundation on PRIMM](https://static.raspberrypi.org/files/curriculum/quickreads/11-Pedagogy_Summary_PRIMM_V4_2023.pdf).
