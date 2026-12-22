import { SHINSEN_MONCHO } from "./books.ts";
import { oikakeNamiBuild } from "./traced/oikake-nami.ts";
import { defineCrest } from "./util.ts";

export const oikakeNami = defineCrest({
  id: "oikake-nami",
  name: { en: "Chasing waves", ja: "追い掛け波" },
  reading: "おいかけなみ",
  romaji: "oikake nami",
  frame: "none",
  motifs: [{ motif: "wave", count: 9, arrangement: "radial" }],
  families: [],
  aliases: ["おひかけなみ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 23,
    place: {
      en: "left page, second row, first column from the right: おひかけなみ",
      ja: "左頁、二段目、右から一列目「おひかけなみ」",
    },
    read: "2026-12-22",
    vectorised: true,
  },
  construction: {
    en: "Nine waves chase each other round an open centre. Each ends in a large round curl, lies over the wave behind it, and carries a scalloped band of foam on its inner side.",
    ja: "九つの波が、白く開いた中心のまわりを追い掛け合います。どの波も先が大きく丸く巻き、後ろの波の上に重なります。内側には波形の泡の帯が付きます。",
  },
  note: {
    en: "The wave is the one at the lower right of おひかけなみ, drawn once with its round head, its outer edge of three scallops and its band of foam, then turned by exact ninths, each over the one before it as printed. The print spaces its nine waves unevenly and draws their heads at different sizes. Here every head is part of a true circle about 20 units across; it is 12 percent smaller than the printed one and about 6 units nearer the centre, so that nine fit side by side. The printed lines are white lines 2.4 units wide on their centres. The centre and the bay inside each wave are open ground.",
    ja: "「おひかけなみ」の図の右下の波を取りました。丸い波頭、三つのふくらみがある外の縁、泡の帯を一度描き、正確に九分の一回転ずつ置いて、図のとおり順に重ねました。図の九つの波は、間隔も波頭の大きさもそろっていません。ここでは波頭をどれも直径約20単位の円の一部にしました。九つが並ぶように、図の波頭より12パーセント小さくし、中心へ約6単位寄せました。図の線の中心に幅2.4単位の白い線を入れました。中心と、それぞれの波の内側は白地です。",
  },
  build: oikakeNamiBuild,
});
