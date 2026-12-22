# Coverage name lists / 家紋名の一覧

- [`kamon.json`](kamon.json) records the crest names and readings listed in the reference books. It omits catalogue IDs so that renaming a crest in the catalogue leaves the record of the books intact.
- [`matches.json`](matches.json) gives one row per book name in the same order. Each row has the name (`ja`), its `reading`, and a `match` with the catalogue `id`, the basis (`by`, one of `name`, `alias`, or `reading`), and the `quality` (`exact` or `loose`). An exact match uses normalized spelling. A loose match also ignores の or, in some tomoe names, 左. A name without a match has `"match": null`. Regenerate this file with `pnpm data` or `pnpm coverage`. Never edit it by hand.

## 日本語

- [`kamon.json`](kamon.json) には、資料の紋帳に載っている家紋の名前と読みを記録します。カタログで家紋の名前を変えても紋帳の記録が変わらないように、カタログのIDは入れません。
- [`matches.json`](matches.json) には、紋帳の家紋名を同じ順に一行ずつ並べます。各行には名前（`ja`）、読み（`reading`）、対応する家紋の情報（`match`）が入ります。対応する家紋がある場合は、カタログのID（`id`）、照合に使った項目（`by`。名前は `name`、別名は `alias`、読みは `reading`）、照合の種類（`quality`）を記録します。表記をそろえると一致する場合は `exact`、さらに「の」や、一部の巴紋の名前に付く「左」を省くと一致する場合は `loose` です。対応する家紋がない場合は `"match": null` です。このファイルは `pnpm data` または `pnpm coverage` で作り直します。手で編集しないでください。
