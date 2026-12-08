import { SHINSEN_MONCHO } from "./books.ts";
import { fujiNoYamaBuild } from "./drawn/fuji-no-yama.ts";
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
    en: "The three ridges and the mist on the right follow the 1892 cell. The ends of the mist are rounded.",
    ja: "三つの峰と右へ伸びる霞は紋帳の図に合わせました。霞の先は丸めています。",
  },
  construction: {
    en: "Three rounded ridges stand close together at the summit. The highest ridge has two narrow channels down its sides. The long left slope joins the level foot. On the right the slope gives way to three thin mist wisps above one broad winding curve.",
    ja: "頂に三つの丸い峰が並び、いちばん高い峰の両側を細いすき間が下ります。左の長い斜面は水平なすそにつながります。右の斜面は、太く曲がる霞の上で三本の細い霞につながります。",
  },
  measured: "From frame 29, in crop pixels. The summit reaches crop y = 27, the shoulders on either side y = 46–47, and the foot y = 229. The two lines under the main ridge end at y = 130–132. They are cut as 3.8-pixel wide channels. The farthest mist wisp reaches x = 324, the next two approximately x = 271 and x = 243, and the lowest bend reaches y = 264. The thin printed ends are rounded over 4 to 6 pixels and the crest uses 0.526 page units per pixel.",
  source: { ...SHINSEN_MONCHO, frame: 29, place: { en: "right page, second row, second column from the right: ふじの山", ja: "右頁、二段目、右から二列目「ふじの山」" }, read: "2026-12-09", measured: true },
  build: fujiNoYamaBuild,
});
