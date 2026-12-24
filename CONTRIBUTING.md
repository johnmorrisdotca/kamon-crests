# Contributing

Thank you for helping. Bug reports, ideas, corrections to the Japanese and pull
requests are all welcome.

This first part is the same in every package of the family. It is the master
text kept in
[johnmorrisdotca/.github](https://github.com/johnmorrisdotca/.github/blob/main/CONTRIBUTING.md),
copied unchanged into `scripts/community/CONTRIBUTING.md`, and a test holds
this file to that copy. What is particular to the package follows it, under
the heading "Particular to" and the package's name.

## Before you start

Open an issue first for anything bigger than a typo, so that we can agree on the
shape before you spend time on it. Taking part follows the
[Code of Conduct](CODE_OF_CONDUCT.md); report a security concern privately, as
[SECURITY.md](SECURITY.md) says.

## Making a change

```sh
pnpm install
pnpm check          # lint, types and tests: the same as CI
pnpm test:package   # pack it as npm does, install it in an empty project, import every entry
pnpm site           # build the demo into ./site, as GitHub Pages publishes it
```

The package's own further commands (its browser tests, its command line, its
data scripts) are listed under its own heading below.

## House rules, shared by every package of the family

- **No runtime dependencies.** Development dependencies are for tests, builds and
  documentation only.
- **The core is pure.** Every function in it returns new values and never
  changes what it was given.
- **Test what you change.** Tests sit beside the code they test. A rule you
  change has a test that would have caught it.
- **Words a person reads come in English and Japanese.** If you cannot write the
  Japanese, say so in the pull request and someone will.
- **Option values and names are kebab case.**
- **Art and sound are CC0 or public domain only**, checked at the source and
  credited. Data and word lists may be under another licence that lets them be
  shipped, with its notice kept in `NOTICE.md`. No GPL or LGPL code.
- **Needs Node 24 or later.**
- **A README table, example or count that a test holds to the code** changes
  together with the code.
- **The family's own files are the same in every package**: `demo/family.css`,
  `scripts/family-template.mjs`, `scripts/family-readme.mjs`,
  `scripts/release-notes.mjs`, the files in `scripts/community/` and
  `family.test.js` (in `src/`, or in `test/`). Do not edit one here. To change
  one, change it in every repository at once, bump `FAMILY_TEMPLATE_VERSION` for
  the template, and record the new hash in `family.test.js`. What is the
  package's own goes in its own stylesheet, `demo/<name>.css`, and its page
  builder, `scripts/site.mjs`.
- **The list of the family in the README is made, not written.**
  `pnpm family:readme` writes it between its markers from
  `scripts/family-template.mjs`.
- **The workflows are the family's too.** `ci.yml` runs `pnpm check`, the demo's
  browser tests and the packed package on Linux, macOS and Windows; `pages.yml`
  is the same text in every package. A package adds jobs of its own after those.

## Pull requests

One change per pull request. Say what changed and how you checked it, and add a
line to `CHANGELOG.md` under **Unreleased**: for a change a user would notice,
and for one to the repository alone.

## Releasing

Maintainers bump the version in `package.json` (and in `src/version.ts`, where
the package has one), move *Unreleased* to the new version in `CHANGELOG.md`,
dated, push, wait for CI and tag `vX.Y.Z`, the same as `package.json`'s version.
The Release workflow (`.github/workflows/release.yml`) checks and builds the
package, attaches the tarball to a GitHub release and publishes it to npm by
trusted publishing, with provenance and no token. A version already on npm is
not published again.

## Particular to Kamon Crests

Bug reports and ideas go in the [issues](https://github.com/johnmorrisdotca/kamon-crests/issues). Kamon Crests needs Node 24 or
later to build, because its data scripts are TypeScript that Node runs as it is.

### Commands

```sh
pnpm exec playwright install chromium webkit   # once, for the demo tests and pictures
pnpm check            # lint, types, build, every export's documentation, tests (sizes included), the packed package
KAMON_TEST_PORT=8451 pnpm test:demo # build and test the demo
pnpm data             # rebuild src/crests, src/steps, src/data and the lists in docs/ from scripts/crests (no network); keeps the revision ledger
pnpm data --release   # at a release only: as pnpm data, and stamps the revisions marked next with package.json's new version
pnpm dev              # build the demo and serve it on port 8450
pnpm pictures         # take the README's pictures from the built demo
pnpm coverage         # write docs/coverage.md: the crests the books name, drawn and still to draw
pnpm contributors     # write the README's "People who helped" from scripts/contributors.mjs
node scripts/preview.ts out.png 8452 <ids...> --size 300 --cols 6 [--guides]   # draw crests from their definitions to look at (it opens no server; the port is only named)
```

### Editing the demo

Edit the browser modules in `demo/` and the page templates in `scripts/site.mjs`.
`pnpm typecheck` checks the demo against the package's TypeScript source.
`pnpm site` builds the package and emits the demo modules as JavaScript in `site/`.
Edit the demo's English and Japanese words together in `scripts/demo-words.ts`.

### Adding a crest

**New here? Start with [Draw a crest: a guide for contributors](docs/guides/draw-a-crest.md)**: how to take a crest from the [issues labelled draw a crest](https://github.com/johnmorrisdotca/kamon-crests/issues?q=is%3Aopen+label%3A%22draw+a+crest%22), find it in the public-domain 1892 or 1891 book, build it, check it on a side-by-side sheet, and open the pull request, with prompts for your AI agent. Its rules on sources and on attribution are strict.

**Required reading first: [the construction rules](docs/construction-rules.md).** Every rule a crest is drawn by, each with the test that holds it or the note that it is checked on the side-by-side sheet.

A crest is a definition in `scripts/crests/`: its id, its names (English, Japanese, the reading in hiragana, romaji), its frame, its
motifs with their counts and arrangements, the houses that bore it, a line on its construction in both languages, and a `build`
function that draws it. Everything under `src/crests/`, `src/steps/`, `src/data/` and `src/i18n/`, as well as `docs/catalogue.md`, `docs/sizes.md`,
`docs/strings/` and `docs/provenance.md`, is written by `scripts/build-data.ts`, and `docs/coverage.md` by `pnpm coverage`; never edit one by hand. `pnpm data` run twice leaves the tree as it was,
and CI checks that it does.

- **Draw it from its construction.** Strike the guides first (`c.guideCircle`, `c.guideLine`: the compass circles and ruler lines of its
  layout), then draw each shape (`c.fill`) in the order it should be traced. A shape is a fill outlined in arcs and ruled lines: no
  Bézier curve and no stroke, and a white line is the gap between two fills (`src/compass.test.ts` holds this). Each shape belongs to one part: `"frame"`, or one of the
  crest's motif ids. The animation is made from this order. See [how crests are constructed](docs/guides/how-crests-are-constructed.md).
- **Ink it from arcs and lines.** A new crest is a compass-and-ruler construction: circles of whole-number widths on grid points, or placed by
  touching circles already struck, and ruled lines where the crest is straight. Write the circles in the crest's own frame, cut and join
  them with `scripts/construct/compass.ts` (`carve`, `toPath`), and strike the same circles as its guides; see `scripts/crests/drawn/`.
  The shapes come from the two public-domain books; from a modern picture (Wikimedia Commons included) you may take only a few overall numbers, such as a count, an aspect ratio or a main angle, never its features or its outline.
- **Never copy a modern drawing.** A crest is not traced from a picture of unknown licence, and not taken from a modern crest book, a piece of software or a clip-art set,
  whose drawings are their own. Draw it afresh from the design's rules and write the rule in its construction note, or vectorise it from
  a public-domain period crest book (printed before 1930 and marked 保護期間満了 by the National Diet Library): clean it, keep one half or
  one part, store it in `scripts/crests/traced/`, draw it with `mirrored` or `turned` (`scripts/construct/traced.ts`), and cite the book,
  its NDL permalink, the frame, the place and the day read in the crest's `source`. No scan or crop goes in the repository.
- **Keep the weights.** Lines are the weights in `scripts/construct/builder.ts` (`WEIGHT`, and the rings' weights measured from real
  ringed crests): a thin ring is a thirtieth of the diameter, a medium ring about a tenth (16.8 of the 192), and a ringed motif fills the
  ring to within `RING_GAP` (3.5). Everything sits inside the page's 200 by 200 units, and a test holds it there.
- **Cut holes with the even-odd rule.** A vein or a slit inside a leaf is a hole in the same path (`c.fill(part, path, "evenodd")`), wholly
  inside the shape; there are no masks, clips or colours in a crest.
- **Words in both languages.** A new name, house or note has its Japanese, and its reading; say in the pull request if you cannot write it.
- **The name in six more languages.** A new crest needs its name in all six files under `scripts/i18n/` (`de.ts`, `es.ts`, `fr.ts`, `ko.ts`, `zh-Hans.ts` and `zh-Hant.ts`), or `pnpm data` stops with "Missing <lang> crest translation for <id>". A reader checks them in `docs/strings/<lang>/`.
- **Facts need a source.** A present-day user goes in `scripts/crests/used-by.ts` only with a public page that says so, and the day it was read.
  Leave out what you cannot source. Never draw a company's logo.
- **Sizes**: a crest over the budget is listed in `docs/sizes.md`, and the size test holds the list; a crest over the ceiling stops the build.
- **Its place in the books' order.** A crest's family comes from its first motif (`MOTIF_FAMILY` in `scripts/crests/families.ts`), its kind from its parts
  (a frame variant is the same crest with a frame, a combination has a motif more, an arrangement is set out differently, a count has more or fewer),
  and `pnpm data` numbers it: it takes the next catalogue number, and `scripts/crests/numbers.ts` is the ledger, which you commit and never edit
  (a number is never changed or reused). A crest of a new motif needs its family added to `FAMILIES`, with its base and its name as the coverage list
  writes it. Where the parts cannot say (a crest drawn differently from its plain twin, two plain twins), name the kind or the twin in that file.
- **The README's counts.** `src/readme-counts.test.ts` holds the table under *What's in it* and the number in "N crests" to the data, so a new crest changes them: change the numbers the test names, and the crest count wherever else the README states it, in the same pull request.
- **The guides.** Each guide in `docs/guides/` has a Japanese twin in `docs/guides/ja/`, with the same front matter and the same number of code blocks; `src/docs.test.js` holds it, and checks every relative link. Change both together, and say in the pull request if you cannot write the Japanese. The same test refuses any file that names a tool that wrote something.

### Versions, revisions and ids

From 1.0.0 the package follows [semantic versioning](https://semver.org/):

- **Patch**: fixes that do not change any drawing.
- **Minor**: new crests, crests redrawn (always listed in `CHANGELOG.md` and in `revisions.json`), and new options.
- **Major**: removing an id or an export, or a breaking change to the API.

Anyone who needs a frozen look pins an exact version. Old versions stay on npm and on the CDN, and old drawings are not kept inside the package.

- **A crest id is permanent.** Never remove one or rename one away. To rename a crest, change its id in its definition and add the old id to `scripts/crests/renamed.ts` (old id, then new id). The old id then loads the same crest, `manifest()` finds it, `RENAMED_IDS` in `/manifest` lists it, and `crests/<old>`, `steps/<old>` and `svg/<old>.svg` are written beside the new files. Its catalogue number and its revisions move to the new id. `pnpm data` refuses a released id that is neither a crest nor in that file. `aliases` on a crest are search words and are not the same.
- **Revisions are counted, not typed.** `scripts/crests/revisions.json` is the ledger: for each id, a list of `{ revision, version, hash }`, where the hash is a fingerprint of the crest's finished SVG. `pnpm data` adds a revision when a drawing's hash changes, marked `next`, and a drawing changed again before the release is still the one revision. Commit the ledger with the redraw, never edit it by hand, and list the redrawn crest under **Changed** in the changelog. A change that leaves the SVG as it was (a doc, a word, a step's timing) changes no revision.
- **At a release**, after the version is bumped and *Unreleased* is moved in `CHANGELOG.md`, run `pnpm data --release`: it stamps each revision marked `next` with the new version, and a test fails until it is done. `pnpm build` writes the ledger into the package as `revisions.json`, with each crest's current revision, the version it first shipped in, and its history.
