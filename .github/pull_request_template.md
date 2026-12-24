**What this changes**

**For a new or redrawn crest**

- The crest, and its cell in the 1892 book (NDL 780550) or the 1891 one (NDL 780551): frame, page, row, column:
- Any number taken from a Wikimedia Commons picture (a count, an aspect ratio, a main angle), or "none":
- The side-by-side sheet (drag the PNG here): ours, the book cell, ours over the book cell, the Commons picture if any, our guides
- What differs from the book, and why:

**How it was checked**

- [ ] I looked at every row of the sheet myself
- [ ] `pnpm check` passes (lint, types, build, the documentation of every export, tests, the packed package)
- [ ] `KAMON_TEST_PORT=8451 pnpm test:demo` passes (use the worktree's port if assigned)
- [ ] `pnpm data` leaves the tree unchanged after my last commit, and `pnpm pictures` was run after any drawing change
- [ ] Every commit is mine, under my own name, with no co-author trailer naming a model or tool, no line saying a tool made the change, and no tool or model name
- [ ] A line for each change under **Unreleased** in `CHANGELOG.md`, ending *Contributed by [@you](https://github.com/you).* for a crest
- [ ] I added myself (or the crest's id) to `scripts/contributors.mjs` and ran `pnpm contributors`

Closes #
