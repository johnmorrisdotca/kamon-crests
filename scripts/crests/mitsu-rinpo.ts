import { RING_GAP } from "../construct/builder.ts";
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

/** Radial reach of the tips of the six knobs on the wheel in the plain drawing, in page units. */
const MITSU_RINPO_REACH = 95.39;

export const maruNiMitsuRinpo = defineCrest({
  id: "maru-ni-mitsu-rinpo",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the motif is the package's 三つ輪宝 (mitsu-rinpo), drawn from frame 13, left page, third row, first column from the right: 三ッりんぼう. In the plain drawing, the tips of the six knobs on the wheel are farthest from the centre, at 95.39 page units. The motif is scaled by 75.7 / 95.39 and set inside the package's standard medium ring (rule 6). The ring's outer and inner radii are 96 and 79.2 page units. 75.7 is the package's ring clearance, the inner radius less 3.5 units of white, so in the variant the farthest points stand 75.7 from the centre, with 3.5 units of white between them and the ring's inner edge.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。図柄は13コマ、左頁、三段目、右から一列目の「三ッりんぼう」から描いた、このパッケージの「三つ輪宝」です。輪のない絵で中心からいちばん遠いのは輪宝の外に出る六つの突起の先で、その距離は図の単位で95.39です。図柄を75.7÷95.39倍に縮め、このパッケージの標準の中輪（ルール6）に入れます。輪の外側の半径は96、内側は79.2です。75.7は、このパッケージの輪のすき間で、輪の内側の半径から白の3.5を引いた値です。縮めた図柄のいちばん外は中心から75.7のところにあり、輪の内側との間に3.5の白いすき間が残ります。",
  },
  name: { en: "Dharma wheel with six knobs in a circle", ja: "丸に三つ輪宝" },
  reading: "まるにみつりんぽう",
  romaji: "maru ni mitsu rinpo",
  frame: "ring-medium",
  motifs: mitsuRinpo.motifs,
  families: [],
  construction: {
    en: "A medium ring encloses the dharma wheel with six knobs. The six spokes and their forked ends remain as drawn. The printed 丸に三つ輪宝崩し (frame 13, left page, first row, second column from the right) has a different interior.",
    ja: "「三つ輪宝」を中輪の中に収めます。六本の輻と枝分かれした先は元の絵のままです。紋帳の「丸に三つ輪宝崩し」（13コマ、左頁、一段目、右から二列目）は内側の形が異なります。",
  },
  source: mitsuRinpo.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / MITSU_RINPO_REACH);
    mitsuRinpo.build(c);
  },
});
