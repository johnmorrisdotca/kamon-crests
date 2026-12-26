import { mitsuKariganeBuild } from "./drawn/mitsu-karigane.ts";
import { kenjiriKariganeBuild } from "./drawn/kenjiri-karigane.ts";
import { kariganeBishiBuild } from "./drawn/karigane-bishi.ts";
import { hosowaNiNiwaKariganeBuild } from "./drawn/hosowa-ni-niwa-karigane.ts";
import { kanawaKariganeBuild } from "./drawn/kanawa-karigane.ts";
import { maruNiKariganeBuild, sanbaKariganeBuild, tobiGanBuild } from "./drawn/karigane-variants.ts";
import { sanbaGanBuild } from "./drawn/sanba-gan.ts";
import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const maruNiKarigane = defineCrest({
  id: "maru-ni-karigane",
  name: { en: "Wild goose in a circle", ja: "丸に雁金" },
  reading: "まるにかりがね",
  romaji: "maru ni karigane",
  frame: "ring-medium",
  motifs: [{ motif: "goose", count: 1, arrangement: "single" }],
  families: [],
  source: cell(18, "right page, row 1, first column from the right: 丸ニ雁金", "右頁、一段目、右から一列目「丸ニ雁金」"),
  measured:
    "The ring spans about 300 pixels. The two wings spread to about 245 pixels at its middle height and slope in to the long tail directly below. The bird looks to the left. Its eye lies on the upright axis, about 60 pixels above the wing tips, and has a curved cheek passing round it. The drawing centres the wing tips, sets the eye and tail on the same axis and uses the package's medium ring.",
  construction: {
    en: "Two compass arcs rise to the shoulders from the wing tips. Two lower arcs run in to the pointed tail. The head looks left over the folded collar, with a ring around its eye, an arc through the cheek and a ruled division in the beak.",
    ja: "翼の左右の先から肩に向かって弧を描き、下は二本の弧をしぼって尾の先で合わせます。折り返した襟の上の頭は左を向き、目に輪、頬に弧、くちばしに直線の切れ込みを入れます。",
  },
  build: maruNiKariganeBuild,
});

export const tobiGan = defineCrest({
  id: "tobi-gan",
  name: { en: "Flying goose", ja: "飛び雁" },
  reading: "とびがん",
  romaji: "tobi gan",
  frame: "none",
  motifs: [{ motif: "goose", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["飛雁"],
  source: cell(18, "right page, row 2, first column from the right: とびがん", "右頁、二段目、右から一列目「とびがん」"),
  measured:
    "The cell is about 310 pixels from wing tip to wing tip. The tail rises about 68 pixels above the left wing tip. The neck curves down and left, and the little beak lies about 150 pixels to the left of the tail tip. The eye is about 10 pixels above the point of the beak. The drawing keeps the wings staggered by 9 drawing units and carries the two curves of the neck down to the beak.",
  construction: {
    en: "The wings spread wide and the tail rises to a point above them. Across the left wing a curved cut marks the far side of the body. Two arcs bring the long neck down to the small head, with a ring around its eye and a ruled line in the beak.",
    ja: "左右に長い翼を広げ、その間から尾をとがらせて立ち上げます。左の翼に白い弧を入れて胴の向こう側を表します。長い首を二本の弧で下へ曲げ、小さな頭の目に輪、くちばしに直線を入れます。",
  },
  build: tobiGanBuild,
});

export const sanbaKarigane = defineCrest({
  id: "sanba-karigane",
  name: { en: "Three geese in flight", ja: "三羽雁金" },
  reading: "さんばかりがね",
  romaji: "sanba karigane",
  frame: "none",
  motifs: [{ motif: "goose", count: 3, arrangement: "stacked" }],
  families: [],
  source: cell(18, "right page, row 2, second column from the right: 三羽雁金", "右頁、二段目、右から二列目「三羽雁金」"),
  measured:
    "The top bird measures about 198 pixels from wing tip to wing tip and about 92 from crown to the lower shoulder. The birds repeat 37 to 43 pixels to the right and about 85 down, with the beaks still pointing left. The drawing spaces the three geese evenly and turns the lower two to follow their higher leading wings. Each has a ringed eye and pointed tail.",
  construction: {
    en: "Three geese descend from upper left to lower right. Each has one wing higher than the other, a ringed eye, and a long hollow under the higher wing that ends in the point of the tail. A curved white line across the body meets the short ruled division in the beak.",
    ja: "三羽の雁が左上から右下へ降りてきます。一方の翼を高く上げ、目に輪を入れます。高い方の翼の下を弧でくぼませ、尾をとがらせます。胴に入れた白い弧は、くちばしの短い直線につながります。",
  },
  build: sanbaKariganeBuild,
});

export const kanawaKarigane = defineCrest({
  id: "kanawa-karigane",
  name: { en: "Interlaced wild geese", ja: "金輪雁金" },
  reading: "かなわかりがね",
  romaji: "kanawa karigane",
  frame: "none",
  motifs: [{ motif: "goose", count: 3, arrangement: "radial" }],
  families: [],
  source: cell(18, "right page, row 4, third column from the right: 金輪雁金, with かなわ beside 金輪", "右頁、四段目、右から三列目「金輪雁金」（金輪の脇に「かなわ」）"),
  measured: "Three goose heads sit just outside the loops that form their bodies. Each band is narrow at the outer edge and broad near the centre, where it crosses over one neighbour and under the other.",
  construction: {
    en: "Use offset circles to make each goose body broad inside and fine along the outside. Give a band its own head, then leave a white crossing gap under the next band.",
    ja: "中心をずらした円で胴を描き、内側を太く、外側を細くします。帯に頭を添え、隣の帯の下になる所に白いすき間を残します。",
  },
  build: kanawaKariganeBuild,
});

export const hosowaNiNiwaKarigane = defineCrest({
  id: "hosowa-ni-niwa-karigane",
  name: { en: "Two wild geese in a thin ring", ja: "細輪に二羽雁金" },
  reading: "ほそわににわかりがね",
  romaji: "hosowa ni niwa karigane",
  frame: "ring-thin",
  motifs: [{ motif: "goose", count: 2, arrangement: "stacked" }],
  families: [],
  aliases: ["細ワニ二羽かりがね"],
  note: {
    en: "The two geese are drawn exactly alike and stand on the upright axis. In the print the lower goose is a little larger, both stand a little to the left, and the left wing tips touch the ring.",
    ja: "二羽は同じ形で、縦の軸の上に置きます。紋帳の図では下の雁が少し大きく、二羽とも少し左に寄り、左の翼の先が輪に触れています。",
  },
  construction: {
    en: "Two equal geese stand one over the other inside the package's thin ring, each looking left. A goose's two wings are one part: a hump rises from the foot of the collar to each tip, and a hollow edge runs from each tip in to the point of the tail. The head stands behind the wings, with a white line between them, a white ring round the pupil, a white line parting the beak and a white arc for the cheek. The upper goose's wing tips reach the white inside the ring.",
    ja: "同じ形の雁を二羽、細輪の中に上下に並べ、どちらも左を向かせます。左右の翼は一つの形です。襟の下の点から翼の先まで上にふくらむ弧を描き、翼の先から尾の先までは内側にへこむ弧を描きます。頭は翼の後ろに置き、翼との間に白い線を残します。目には白い輪、くちばしには白い線、頬には白い弧を入れます。上の雁の翼の先は、輪の内側の白まで届きます。",
  },
  measured: "Read from the cell in its pixels, from the middle of its lines. The ring is drawn as two lines, 288.5 across its outer edge and 265 across its inner (mean of height and width), about 7.8 units of band; the package's thin ring is 6.4 with 3.5 of white inside it. Each goose is measured from the foot of its collar: the upper one spans 228 between its wing tips, 57 from collar to tail and 55 from collar to crown; the lower one 242, 74 and 49. The drawing uses one goose for both: 235 between the tips, which stand 5 above the collar's foot; wing humps 19.5 high; 62 from collar to tail; 52 from collar to crown; the eye 8 in radius with a pupil of 3, 6.5 right of the collar and 32.5 above it; the beak's tip 41.5 left and 31 above. The collars stand 61 above and 56 below the ring's centre in the print and are drawn 62 above and 59 below, which leaves 7 between the upper tail and the lower crown (the print has 9). The geese stand 8 left of the ring's centre in the print and are drawn on the axis. Straight edges and the square ends of the cheek's white arc are turned to the nearest whole degree. The upper goose's wing tips, 135.3 from the centre, are set at the white inside the ring.",
  source: { ...SHINSEN_MONCHO, frame: 18, place: { en: "right page, first row, second column from the right: 細ワニ二羽かりがね", ja: "右頁、一段目、右から二列目「細ワニ二羽かりがね」" }, read: "2026-12-21", measured: true },
  build: hosowaNiNiwaKariganeBuild,
});

export const sanbaGan = defineCrest({
  id: "sanba-gan",
  name: { en: "Three flying geese", ja: "三羽雁" },
  reading: "さんばがん",
  romaji: "sanba gan",
  frame: "none",
  motifs: [{ motif: "goose", count: 3, arrangement: "stacked" }],
  families: [],
  note: {
    en: "The three geese are drawn exactly alike, each where the print has it. In the print they differ: the lowest is the largest and its far wing stands more upright.",
    ja: "三羽は同じ形で、紋帳の図と同じ位置に置きます。紋帳の図では少しずつちがい、いちばん下の雁がいちばん大きく、向こう側の翼が立っています。",
  },
  construction: {
    en: "Three equal geese fly up to the left, one below the other, the middle and the lowest further to the right. A goose has a long beak, a small head with a white eye, a neck stretched forward, and a near wing that sweeps down to the left from its body as one part with it, hollow below and full above. Its far wing is a curved blade that rises to the right behind the neck, with a white line where the body lies over it. A short white line marks the breast at the root of the near wing.",
    ja: "同じ形の雁を三羽、左上へ飛ぶ向きに上下に並べ、中と下の雁を右へずらします。雁は長いくちばし、白い目のある小さな頭、前へ伸ばした首を持ちます。手前の翼は胴と一つの形で、胴から左下へ伸び、下の縁はへこみ、上の縁はふくらみます。向こう側の翼は首の後ろから右上へ立つ曲がった羽で、胴が重なるところに白い線を残します。手前の翼の付け根には、胸を表す短い白い線を入れます。",
  },
  measured: "Read from the cell in its pixels, from the middle of its lines. The goose is measured from the middle one of the three: 104 from the tip of its beak to its rump; the beak 33 long and 8 high at its root; the near wing 117 from root to tip with its lower edge hollowed 16.5 and its upper edge bowed 10; the far wing 108 from root to tip, about 12 wide, hollowed 13 on its lower edge and bowed 17 on its upper. The top goose in the print is 108 long with wings of 104 and 106, and the lowest 133 long with wings of 115 and 92, its far wing more upright. From the middle goose the print's top one stands 62 to the left and 65 up, and the lowest 25 to the right and 78 down, each the mean of six points (the beak's tip, the crown, the root of the far wing, the rump and the two wing tips); the drawing keeps those places. Straight edges are turned to the nearest whole degree. The cell is in outline and is drawn here as solid black with white lines 2.5 units wide. The three geese fit a circle 152.24 pixels in radius, set at 95 of the page's 96.",
  source: { ...SHINSEN_MONCHO, frame: 18, place: { en: "right page, first row, fourth column from the right: 三羽雁", ja: "右頁、一段目、右から四列目「三羽雁」" }, read: "2026-12-21", measured: true },
  build: sanbaGanBuild,
});

export const kariganeBishi = defineCrest({
  id: "karigane-bishi",
  name: { en: "Wild goose lozenge", ja: "雁金菱" },
  reading: "かりがねびし",
  romaji: "karigane bishi",
  frame: "none",
  motifs: [{ motif: "goose", count: 2, arrangement: "radial" }],
  families: [],
  aliases: ["厂金びし"],
  source: { ...MEIJI_MONCHO, frame: 21, place: { en: "right page, second row, third column from the right: 厂金びし", ja: "右頁、二段目、右から三列目「厂金びし」" }, read: "2026-12-26", measured: true },
  measured: "The lozenge is about 292 by 258 pixels. The two halves lean slightly in print and have been made alike and turned half a turn apart. From the middle the wing tips reach 96 and the two outer points 84. The inner arcs meet 39 from the middle and run to the tips. The two heads are circles of radius 22 centred 23 from the middle, with eyes of radius 7.5 and pupils of radius 2.8. The beaks point out to 34 on opposite sides. The wings and heads are ink, the spaces between them and the lines on the beaks white.",
  construction: {
    en: "The wings of two wild geese form a lozenge. The upper goose looks to the right and the lower one to the left, their round heads almost touching in the middle. Each has one ringed eye and a short beak divided by a white line.",
    ja: "二羽の雁金の翼で菱形を作ります。上の雁は右を、下の雁は左を向き、丸い頭が中央でほとんど触れ合います。どちらも輪のある目が一つあり、短いくちばしに白い筋を一本入れます。",
  },
  build: kariganeBishiBuild,
});

export const kenjiriKarigane = defineCrest({
  id: "kenjiri-karigane",
  name: { en: "Sword-tailed wild goose", ja: "剣尻雁金" },
  reading: "けんじりかりがね",
  romaji: "kenjiri karigane",
  frame: "none",
  motifs: [{ motif: "goose", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["けん尻厂金"],
  source: { ...MEIJI_MONCHO, frame: 21, place: { en: "left page, first row, first column from the right: けん尻厂金", ja: "左頁、一段目、右から一列目「けん尻厂金」" }, read: "2026-12-26", measured: true },
  measured: "The wing span is about 300 pixels, the height about 200. With the tips 95 either side of the middle the upper edges rise 22 above their chords, the hollows 23. The two wings are drawn alike and level, averaging the print’s tilt. The tail narrows to 24 across, then flares to 40 before its single point at 66 below the middle. The head turns to the left, with a small hollow under its brow and one open eye of radius 5.5. The silhouette is ink and the line between the head and wings is white.",
  construction: {
    en: "A wild goose spreads its wings to either side. It has one round eye and a short beak pointing left. Below the wings the body narrows, then flares out to a single sharp point like the tip of a sword.",
    ja: "雁金が左右に翼を広げます。丸い目が一つあり、短いくちばしは左を向きます。翼の下で胴が細くなり、左右に広がって剣先のような一つのとがった尾で終わります。",
  },
  build: kenjiriKariganeBuild,
});

export const mitsuKarigane = defineCrest({
  id: "mitsu-karigane",
  name: { en: "Three wild geese", ja: "三つ雁金" },
  reading: "みつかりがね",
  romaji: "mitsu karigane",
  frame: "none",
  motifs: [{ motif: "goose", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ツ厂金"],
  source: { ...MEIJI_MONCHO, frame: 21, place: { en: "left page, first row, second column from the right: 三ツ厂金", ja: "左頁、一段目、右から二列目「三ツ厂金」" }, read: "2026-12-26", measured: true },
  measured: "The three heads stand about 145 to 165 pixels from the middle and the wing tips about 130 to 141. They are set at exact thirds, the heads reaching 96 and the wing tips 89. The upper edges bow 16 above their chords and the arcs of the three overlaps bow 13.5 either side. Each head has one ringed eye with a pupil and a short beak divided by a white line. The wings, including the three almond-shaped overlaps in the middle, are ink with the edges between them left white.",
  construction: {
    en: "Three wild geese spread their wings in a rounded triangle. The heads face out, each with one ringed eye and a short beak. Three almond-shaped overlaps between the wings meet at the centre.",
    ja: "三羽の雁金が翼を広げ、丸みのある三角形を作ります。頭は外側に出て、どれも輪のある目が一つと短いくちばしがあります。翼の重なりは三つの葉の形になり、中央で合わさります。",
  },
  build: mitsuKariganeBuild,
});
