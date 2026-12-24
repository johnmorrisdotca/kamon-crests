---
name: draw-a-crest
description: Draw one new crest for kamon-crests from its cell in the public-domain 1892 crest book (NDL 780550) or, where that has none, the 1891 one (NDL 780551), as a compass-and-ruler construction, with its side-by-side sheet. Use when asked to draw, add or build a crest, or to take a "draw a crest" issue.
---

# Draw a crest

Follow [docs/guides/draw-a-crest.md](../../../docs/guides/draw-a-crest.md); this is the same work as a checklist. Read these in full before writing anything: `AGENTS.md`, `CONTRIBUTING.md` ("Adding a crest"), `docs/construction-rules.md` and the guide.

## 1. Know what you are drawing

- The crest's Japanese name, romaji and tier, from `docs/coverage.md`.
- Its cell in the 1892 book or, only if that has none, in the 1891 book: frame, left or right page, row, column. If the person has not given it, help them find it: search `docs/provenance.md` for crests of the same family to find nearby frames. **If neither book has a cell for the crest itself, it can only be a variant:** built from parts already drawn from book cells (a book-drawn motif in the package's standard ring, rule 6) or from a plain geometric construction, and marked with `variantSource` (English and Japanese: plainly that it has no cell, and the book cells of its parts). If its parts are not in the books either, stop and say so: it is not drawn.
- The closest crest already drawn (search `docs/catalogue.md` and `scripts/crests/`). Read its build and follow its pattern; reuse its motif's build where the crest is that motif in a frame or another count.
- The parts already drawn. `docs/parts-library.md` lists the small parts (leaves, buds, berries, stalks, joints, wings) in `scripts/crests/library/`, each from one of the book's simpler cells. A part the crest shares with another crest is that part, placed and sized, never a new drawing of it. If a part is missing, add it to the library from the simplest cell that shows it, then use it.

## 2. The source rule (a licence rule)

- Geometry comes **only** from the book cell: measure it, turn the measurements into simple numbers on the 200-unit page, and build from your own circles of whole-number widths on grid points and ruled lines (`scripts/construct/compass.ts`).
- A Wikimedia Commons or Wikipedia picture is for checking only. From it, take at most a few overall numbers (a count, an aspect ratio, a main angle), and name them in the note. Never place features from it, never adjust toward its outline, never run fitting or search scripts against it, never trace it.
- Never use a modern crest book, a website, a font, clip art or software as a source. Modern drawings may be looked at to learn what parts a crest is made of. No outline, position or measurement is taken from them, nothing is traced, and none is saved in the repository.

## 3. Build

- Strike the guides first (`c.guideCircle`, `c.guideLine`), then the fills in the order they would be inked. A white line is a gap between two fills. No Bézier curves, no strokes. Holes use the even-odd rule.
- Draw what the cell means, not what the print happens to show. Repeats are exact and the print's unevenness is not copied (rule 16): the leaves of one bundle are one leaf, veins are one width. Parts that join in the cell join in ours: a stalk reaches the ring, a leaf sits on its stalk. A line the book draws once is one line (rule 18).
- The order of the steps is part of the crest: the outer circle before the inner one it holds (rules 7 and 11), and a white line before any part that crosses it is filled.
- Names, reading (hiragana), houses and construction note in English and Japanese; cite the book cell in `source`, or for a variant the cells of its parts in `variantSource` (a variant's `source`, if it has one, is the cell its main part is measured from, never a cell of its own).
- `pnpm data` (never hand-edit generated files), then `pnpm pictures`, then `pnpm lint && pnpm typecheck` and `pnpm test <file>` for the files you touched. Do not run the full gate (`pnpm check`) or the browser suite for one crest: CI runs them once for the whole batch.

## 4. The sheet

Make the side-by-side sheet: one row per crest, the same size and colour throughout, with these pictures in order: ours; the book cell; ours in red, half transparent, over the book cell; the Commons picture (if any, check only); ours with guides (`node scripts/preview.ts <out.png> 8452 <id> --size 600 --guides`). Under each row, one line on what differs from the book and why. Do not commit the sheet or any crop of the book.

Look at every row yourself first, and play the crest step by step: a passing test says nothing about the drawing. When you write a crest's name for the person, give its reading and its English: 覗き梅鉢 (nozoki-umebachi, Peeping plum bowl). Show the sheet to the person and wait for them to look at it before calling the crest done. Then suggest running the `crest-reviewer` agent in a fresh context.

## 5. Commit

- One commit per crest: `feat: <Japanese> (<id>), <what it is in a few words>`, in the style of `git log`. Add a line under **Unreleased** in `CHANGELOG.md`.
- The commit is the person's, under their own name and email. **Never** add a co-author trailer naming a model or tool, a line saying a tool made the change, or any tool or model name to a commit, pull request, code, comment or doc.
- No note, doc or comment names a person or quotes one: say what was decided and why.
- Before opening the pull request: rebase on the latest `main` and run `pnpm data` again (it renumbers crests that others added first). The pull request's CI runs the full gate.
