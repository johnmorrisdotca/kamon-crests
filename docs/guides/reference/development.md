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

Biome lints the code. Vitest enforces coverage thresholds for lines, branches, functions and statements. Playwright checks the demo in desktop and phone browsers, with axe accessibility checks and screenshot baselines in desktop Chromium on Linux x64.

コードのリントには Biome を使います。Vitest は行・分岐・関数・文のカバレッジの下限を確認します。Playwright はデスクトップとスマートフォン向けの表示をテストし、axe でアクセシビリティを確認します。スクリーンショットは Linux x64 上のデスクトップ版 Chromium で比較します。

To refresh screenshots after an intentional change, use the Playwright image pinned in CI and append `--project=chromium-desk --grep screenshot --update-snapshots` to the demo test command. Review and commit the new PNGs.

表示を意図的に変更したときは、CI と同じバージョンの Playwright イメージを使い、デモのテストコマンドに `--project=chromium-desk --grep screenshot --update-snapshots` を追加します。新しい PNG を確認してコミットしてください。

Ports 8450 to 8474 are this project's: 8450 for the demo, 8451 for the tests and 8452 for pictures; every server names its port. See [CONTRIBUTING.md](../../../CONTRIBUTING.md) for how a crest is added.

このプロジェクトはポート8450〜8474を使います。デモには8450、テストには8451、画像の撮影には8452を使い、すべてのサーバーでポートを明示します。家紋を追加する方法は [CONTRIBUTING.md](../../../CONTRIBUTING.md) をご覧ください。

## Architecture / 構造

Each crest is a small function that strikes its guides and draws its shapes, assigning each shape to one of the crest's parts. `scripts/build-data.ts` runs it and writes the crest's module, construction and record. The package ships only the resulting strings. The layout follows the package family's, modelled on [Hata](https://github.com/johnmorrisdotca/hata): `index` (ids and helpers), `load` (a crest by its id), `manifest`, `parts`, `search`, `animate`, `names`, `element`. See [the architecture guide](../architecture.md).

家紋は、補助線を引き、部品ごとの図形を描く小さな関数で定義します。`scripts/build-data.ts` がこの関数を実行し、家紋のモジュール、作図データ、レコードを書き出します。パッケージが持つのは文字列だけです。構成は関連パッケージ共通のもので、[Hata](https://github.com/johnmorrisdotca/hata) に倣っています。`index`（ID と補助関数）、`load`（ID で家紋を読み込む）、`manifest`、`parts`、`search`、`animate`、`names`、`element` に分かれています。[構造のガイド](../ja/architecture.md)をご覧ください。
