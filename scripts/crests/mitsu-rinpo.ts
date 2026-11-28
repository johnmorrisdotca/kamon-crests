import { SHINSEN_MONCHO } from "./books.ts";
import { mitsuRinpoBuild } from "./drawn/mitsu-rinpo.ts";
import { defineCrest } from "./util.ts";

export const mitsuRinpo = defineCrest({
  id: "mitsu-rinpo",
  name: { en: "Dharma wheel with six knobs", ja: "三つ輪宝" },
  reading: "みつりんぽう",
  romaji: "mitsu rinpo",
  frame: "none",
  motifs: [{ motif: "dharma-wheel", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["三ッ輪宝", "三ッりんぼう"],
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "left page, row 3, first column from the right: 三ッりんぼう (measured, and drawn with compass and ruler)", ja: "左頁、三段目、右から一列目「三ッりんぼう」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-28", measured: true },
  measured: "The book's cell, in its pixels from the hub's centre: the ring from 107 to 133 out (the book draws it as two lines, 107 to 112 and 126 to 133); the hub about 21.5 in radius; the spokes about 8 wide, each running straight to a fork about 62 out, whose two straight cheeks meet the ring 8 degrees either side of the middle of the window beside them; in each fork an opening from about 72 out to the ring; the six knobs standing on the ring, out to corners about 31 to either side at 138 and to a point at 157. The book's knobs and spokes differ a little from one to the next and are drawn alike.",
  construction: {
    en: "Strike a ring and a hub, and divide them into six. Rule six narrow spokes from the hub, each forking near the ring into two straight cheeks, so that the windows between the spokes are straight-sided, like hexagons, and a three-sided opening lies in each fork. Between each pair of spokes stand a pointed knob on the ring.",
    ja: "輪と軸を打ち、六等分します。軸から細い輻を六本、直線で引き、輪の近くでそれぞれ二本のまっすぐな肩に分けます。輻と輻の間の窓は六角形のような直線の形になり、肩の分かれ目には三角のすき間ができます。輻と輻の間ごとに、とがった突起を輪の上に立てます。",
  },
  build: mitsuRinpoBuild,
});
