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
    en: "Drawn in line, as the book prints it: a round middle peak between two shoulders, three hooked wisps of mist at the right and a two-lobed curl at the foot.",
    ja: "紋帳のとおり、線で描きます。丸い頂の両側に肩があり、右に先を巻いた霞が三本、すそに二つのふくらみの巻きがあります。",
  },
  construction: {
    en: "Ink every printed line as a band of the thread weight and leave white on both sides. Strike a half circle for the middle peak over two upright sides that splay at the foot. Round each shoulder off the peak's side and run it down the slope. Rule the mist lines level, roll the left end of the two upper wisps into hooks of one radius, and carry the lowest wisp round the two lobes of the curl and out to the left as the foot of the mountain.",
    ja: "紋帳の線を糸線の太さの帯にして、両側を白く残します。中央の頂は半円を打ち、両脇をまっすぐ下ろして、下で外へ開きます。肩は頂の脇から丸く回して、斜面へ下ろします。霞の線は水平に引き、上の二本は左の端を同じ半径で巻きます。いちばん下の一本は巻きの二つのふくらみを回り、山のすそとして左へ伸ばします。",
  },
  measured: "From frame 29 in crop pixels (the crop's corner is at 3030, 580 of the full-size frame), at the middle of the printed lines, which are about 4 pixels wide and are drawn at the thread weight, 2.4. The middle peak is a half circle of radius 21 about (178, 58). Its sides are upright to y = 100 and splay to 34.5 from the axis at y = 145, near the mean of the print's 33.5 on the left and 36 on the right. The shoulders leave the peak at y = 57, and the two slopes are made the same down to y = 110, where both are 60 from the axis. Below that each is drawn as printed: the left slope runs through (94, 180) to the foot line at x = 43.5, the right slope to the top wisp at x = 271. The mist lines are ruled level at y = 166, 189.5, 210.5, 225, 242.5, 256.5 and 274. The print's foot line falls about 5 pixels towards its left end and is drawn level at 242.5, the height of the line across the curl. The open ends are at x = 336, 281 and 252 on the right and x = 29 on the left. The two rolled hooks are both of radius 9, turned through three eighths of a circle and run straight back onto the next line. The scale is 0.536 page units per pixel.",
  source: { ...SHINSEN_MONCHO, frame: 29, place: { en: "right page, second row, second column from the right: ふじの山", ja: "右頁、二段目、右から二列目「ふじの山」" }, read: "2026-12-21", measured: true },
  build: fujiNoYamaBuild,
});
