# Contributing

This is a personal practice repo. The flow below is how every change reaches `main`, which only accepts pull requests.

## Workflow

1. Start from an issue. The week's problems come from `/problem-issues`; anything else uses an issue form.
2. Branch off an up-to-date `main`:

   | Branch                  | For                            |
   |-------------------------|--------------------------------|
   | `solve/<number>-<slug>` | One problem                    |
   | `feat/<name>`           | New tooling                    |
   | `fix/<name>`            | A bug in a solution or tooling |
   | `docs/<name>`           | Docs only                      |
   | `chore/<name>`          | CI, dependencies, cleanup      |

3. Commit with [Conventional Commits](https://www.conventionalcommits.org), `type(scope): summary`. Example:
   `feat(leetcode): solve 0001 two-sum in TypeScript`. The types and scopes are in the `/git-commit` skill.
4. Run the checks CI runs:

   ```sh
   make test
   make lint
   make docs
   make index    # must leave README.md unchanged
   ```

5. Open a pull request with a Conventional Commits title. A `solve/` pull request needs `Closes #<issue>` in its text.
6. Squash and merge once CI is green. The branch is deleted, and the issue closes itself.

## Rules

- One problem per branch, and one branch at a time. Every problem changes the index in `README.md`, so two open branches
  conflict there. To fix such a conflict, run `make index`.
- Only finished problems are merged: passed, tested and with a complete README.
- The repo is public. Hints, attempts and personal notes stay out of issues and pull requests.
- Pin any new GitHub Action to a full commit SHA with a version comment.
- Markdown follows [the conventions](../.claude/rules/markdown.md). For every command, see [`USAGE.md`](../USAGE.md).
