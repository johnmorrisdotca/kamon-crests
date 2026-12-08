import { fujiNoYamaBuild } from "./drawn/fuji-no-yama.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { itsutsuYamaBuild, mitsuYamaBuild, wariIriMitsuYamaBuild } from "./drawn/yama.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const mitsuYama = defineCrest({
  id: "mitsu-yama",
  name: { en: "Three mountains", ja: "三つ山" },
  reading: "みつやま",
  romaji: "mitsu yama",
  frame: "none",
  motifs: [{ motif: "mountain", count: 3, arrangement: "radial" }],
  families: [],
  source: cell(29, "right page, row 3, first column from the right: 三ッ山", "右頁、三段目、右から一列目「三ッ山」"),
  measured: "Three broad facets fill a circle about 288 pixels across. The straight runs meet a small triangular opening with curved sides. The point at the foot of this opening is about 17 pixels below its upper edge. The drawing spaces the three parts in exact thirds with one standing at the top.",
  construction: {
    en: "Three equal facets fill a circle around a small triangular opening. Each facet has an outer compass arc and two ruled sides. A smaller arc makes one side of the opening.",
    ja: "小さな三角の白を囲んで、同じ大きさの山を三つ円に収めます。各山の外はコンパスの弧、両脇は直線で描き、白に面する辺にも小さな弧を使います。",
  },
  build: mitsuYamaBuild,
});

export const itsutsuYama = defineCrest({
  id: "itsutsu-yama",
  name: { en: "Five mountains", ja: "五つ山" },
  reading: "いつつやま",
  romaji: "itsutsu yama",
  frame: "none",
  motifs: [{ motif: "mountain", count: 5, arrangement: "radial" }],
  families: [],
  source: cell(29, "right page, row 4, first column from the right: 五ッ山", "右頁、四段目、右から一列目「五ッ山」"),
  measured: "Five facets run from a circle about 292 pixels wide to a small opening about 45 across. The sides of the opening are curved. The upper facet stands a little to the right. The drawing sets five equal facets at fifths of a turn and gives each divider the same width.",
  construction: {
    en: "Five equal facets fill the circle. Narrow ruled seams lead towards a five-sided opening. The five inner edges are compass arcs, and the upper facet turns slightly towards the right.",
    ja: "同じ大きさの山を五つ円に収めます。細い直線のすき間が五辺の白へ伸びます。白に面する五辺はコンパスの弧で描き、上の山をわずかに右へ振ります。",
  },
  build: itsutsuYamaBuild,
});

export const wariIriMitsuYama = defineCrest({
  id: "wari-iri-mitsu-yama",
  name: { en: "Three mountains with open divisions", ja: "割り入り三つ山" },
  reading: "わりいりみつやま",
  romaji: "wari iri mitsu yama",
  frame: "none",
  motifs: [{ motif: "mountain", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["ワリ入三ッ山"],
  source: cell(29, "right page, row 1, second column from the right: ワリ入三ッ山", "右頁、一段目、右から二列目「ワリ入三ッ山」"),
  measured: "The book cell shows three ruled seams that fork near the centre and branches that stop before the rim. The three divisions and curved sides of the centre are made equal.",
  construction: {
    en: "Leave a ruled white seam between the solid facets. Split each seam into two white curved branches and link the forks with small compass arcs around the open centre.",
    ja: "塗った山の間に定規で引いた白いすき間を残します。すき間を二本の白い円弧に分け、分かれ目を小さな円弧で結んで中央を白く残します。",
  },
  build: wariIriMitsuYamaBuild,
});

export const fujiNoYama = defineCrest({
  id: "fuji-no-yama",
  name: { en: "Mount Fuji", ja: "富士の山" },
  reading: "ふじのやま",
  romaji: "fuji no yama",
  frame: "none",
  motifs: [{ motif: "mount-fuji", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["ふじの山", "富士", "富士山", "ふじさん", "Fujisan"],
  note: {
    en: "A round summit rises above two shoulders. Three hooked wisps and an open S-shaped curl form the mist.",
    ja: "丸い頂の両側に肩があります。右の三本の巻きとすそのＳ字で霞を描きます。",
  },
  construction: {
    en: "Strike a symmetric dome above the two slopes and cut its sides as matching white channels. Fill the enclosed mountain and keep the open mist gaps between the three rightward wisps and the two lobes of the lower curl.",
    ja: "左右対称の丸い頂を斜面の間に打ち、両側に同じ形の白い筋を抜きます。山は塗り、右へ伸びる霞三本と下の巻きの二つのふくらみの間を白く残します。",
  },
  measured: "From frame 29 in crop pixels: the summit reaches y = 26 and the shoulder junctions were levelled at y = 47. The 21-pixel summit radius comes from its measured span. The two 3.8-pixel channels are reflected and end at their mean height. The rightward wisp tips are near x = 324, 271 and 243, with open rolls below each. The two lobes of the lower S end near y = 264. The scale is 0.526 page units per pixel.",
  source: { ...SHINSEN_MONCHO, frame: 29, place: { en: "right page, second row, second column from the right: ふじの山", ja: "右頁、二段目、右から二列目「ふじの山」" }, read: "2026-12-09", measured: true },
  build: fujiNoYamaBuild,
});
