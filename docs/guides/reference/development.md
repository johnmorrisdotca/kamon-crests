# Development / 開発

```sh
pnpm install
pnpm exec playwright install chromium webkit   # once, for the browser tests
pnpm check        # lint, types, build, docs, tests with coverage, and the packed package
pnpm test:coverage # run the Vitest coverage checks after building
pnpm data         # write the crests, constructions and records from scripts/crests
pnpm site         # build the demo into ./site
pnpm coverage     # write docs/coverage.md, the list of named crests drawn and still to draw
pnpm dev          # the demo on its own port, 8450
KAMON_TEST_PORT=8451 pnpm test:demo # build and run Playwright
pnpm pictures     # the README's pictures
pnpm contributors # the README's "People who helped", from scripts/contributors.mjs
```

Biome lints the code. Vitest enforces a coverage floor for lines, branches, functions and statements. Playwright checks the demo in desktop and phone browsers, with axe accessibility checks and screenshot baselines in desktop Chromium on Linux x64.

コードのリントには Biome を使います。Vitest は行・分岐・関数・文のカバレッジの下限を確認します。Playwright はデスクトップとスマートフォン向けの表示をテストし、axe でアクセシビリティを確認します。スクリーンショットは Linux x64 上のデスクトップ版 Chromium で比較します。

To refresh screenshots after an intentional change, use the Playwright image pinned in CI and append `--project=chromium-desk --grep screenshot --update-snapshots` to the demo test command. Review and commit the new PNGs.

表示を意図的に変更したときは、CI と同じバージョンの Playwright イメージを使い、デモのテストコマンドに `--project=chromium-desk --grep screenshot --update-snapshots` を追加します。新しい PNG を確認してコミットしてください。

Ports 8450 to 8474 are this project's: 8450 for the demo, 8451 for the tests and 8452 for pictures; every server names its port. See [CONTRIBUTING.md](../../../CONTRIBUTING.md) for how a crest is added.
