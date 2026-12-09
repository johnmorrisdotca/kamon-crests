import { SHINSEN_MONCHO } from "./books.ts";
import * as drawn from "./drawn/hishi-clusters.ts";
import { mitsuMatsukawaBishiSolidBuild } from "./drawn/mitsu-matsukawa-bishi-solid.ts";
import { sandanMatsukawaBishiBuild } from "./drawn/sandan-matsukawa-bishi.ts";
import { defineCrest } from "./util.ts";

export const saizuchiBishi = defineCrest({
  id: "saizuchi-bishi",
  name: { en: "Mallet lozenge with a flower", ja: "才槌菱" },
  reading: "さいづちびし",
  romaji: "saizuchi bishi",
  frame: "none",
  motifs: [{ motif: "diamond", count: 1, arrangement: "quartered" }, { motif: "flower-lozenge", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["さいづちひし"],
  construction: {
    en: "A lozenge has rectangular bites in each side. White diagonal seams lead to the four-petalled flower in its centre. The small white outline around the flower keeps it distinct from the notched field.",
    ja: "菱の四辺に角形の切り欠きを入れます。斜めの白い筋は中央の花菱に向かいます。花菱のまわりに細い白線を残し、外側の菱と分けます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 43, place: { en: "right page, third row, second column from the right: さいづちひし", ja: "右頁、三段目、右から二列目「さいづちひし」" }, read: "2026-11-27", measured: true },
  measured: "The notched frame is about 317 by 258 pixels. The flower spans roughly half to three fifths of the outer width. Four small bites along each side regularise the printed notches.",
  build: drawn.saizuchiBishiBuild,
});

export const mitsuMatsukawaBishi = defineCrest({
  id: "mitsu-matsukawa-bishi",
  name: { en: "Three gathered pine-bark lozenges", ja: "三つ松皮菱" },
  reading: "みつまつかわびし",
  romaji: "mitsu matsukawa bishi",
  frame: "none",
  motifs: [{ motif: "diamond", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["三ッ松川ひし"],
  construction: {
    en: "Set one stepped pine-bark lozenge above two others. Their long diagonals all run horizontally. The top lozenge crosses the two lower ones at their inside steps, with narrow white seams.",
    ja: "松皮菱を一つ上、二つ下に並べ、三つとも長い対角線を横にします。上の菱は下の二つの内側の段と重なり、間に細い白線を残します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 43, place: { en: "left page, third row, first column counted from the right: 三ッ松川ひし (measured, and drawn with compass and ruler)", ja: "左頁、三段目、右から一列目「三ッ松川ひし」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  measured: "Measured from the book's cell, in its pixels, the outer edge of the outline: three alike pine-bark lozenges, each 156 across (78 from the middle to a long corner, the print's 77, 76 and 81), the small lozenges at their sides 0.55 of the half-width out and 0.40 up, their far corners 0.68 of the half-width above and below, the long sides rising 0.61. The lowest two stand left and right with their near corners meeting at a point, the third over them with its lower corner on that point, so the group is 312 across and 160 high, the layout circle 162 from the middle of the group's box, so the long corners stand inside it. The printed white between them is 4.4 across; the drawing makes the three alike and the left and right ones level.",
  build: drawn.mitsuMatsukawaBishiBuild,
});

export const itowaNiMitsuSangaiBishi = defineCrest({
  id: "itowa-ni-mitsu-sangai-bishi",
  name: { en: "Three folded three-tier lozenges in a thread ring", ja: "糸輪に三つ三階菱" },
  reading: "いとわにみつさんがいびし",
  romaji: "itowa ni mitsu sangai bishi",
  frame: "ring-thread",
  motifs: [{ motif: "diamond", count: 9, arrangement: "radial" }],
  families: [],
  aliases: ["糸ワニ三ッ三かいひし"],
  construction: {
    en: "Three angled faces fill a hexagon inside the thread ring. Along each seam two white arrow-shaped cuts point outward. The three seams meet at the centre.",
    ja: "糸輪の内側の六角形を三つの面に分けます。各面の境に外を向く白い矢形を二つずつ置き、三本の境を中央で合わせます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 43, place: { en: "right page, first row, third column from the right: 糸ワニ三ッ三かいひし", ja: "右頁、一段目、右から三列目「糸ワニ三ッ三かいひし」" }, read: "2026-11-27", measured: true },
  measured: "In the engraving the hexagon occupies most of the ring opening. Each of its three seams carries a small inner arrow and a larger outer arrow. The drawing regularises those angles at thirds of a turn.",
  build: drawn.itowaNiMitsuSangaiBishiBuild,
});

export const mitsuMatsukawaBishiSolid = defineCrest({
  id: "mitsu-matsukawa-bishi-solid",
  name: { en: "Three pine-bark lozenges in a cube", ja: "三つ松皮菱（立体）" },
  reading: "みつまつかわびし",
  romaji: "mitsu matsukawa bishi",
  frame: "none",
  motifs: [{ motif: "diamond", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["立体三つ松皮菱", "三ッ松川ひし", "三つ松皮菱"],
  construction: {
    en: "Three stepped lozenges meet like the visible faces of a cube. Each join opens into a pointed notch near the outer corner.",
    ja: "段のある菱三つを、立方体の三つの面に見えるように合わせます。面の境は外側の角でとがった切れ込みに開きます。",
  },
  note: {
    en: "Even the three faces by turning one outline 120° at a time. Open the three seams and their pointed ends.",
    ja: "一つの輪郭を120度ずつ回して三面をそろえます。三本の境の線と尖った先を白く抜きます。",
  },
  measured: "The upper face is about 264 print pixels across. On the 200-unit page use a reach of 94, three 120° faces and 2.4-unit white joins. Open each join at a reach of 59 into shoulders set 12 units off the join, 47 units from the centre. The outer side steps sit about 14 units higher than in the print after the equal turns.",
  source: { ...SHINSEN_MONCHO, frame: 43, place: { en: "right page, fourth row, third column from the right: 三ッ松川ひし", ja: "右頁、四段目、右から三列目「三ッ松川ひし」" }, read: "2026-12-09", measured: true },
  build: mitsuMatsukawaBishiSolidBuild,
});

export const sandanMatsukawaBishi = defineCrest({
  id: "sandan-matsukawa-bishi",
  name: { en: "Three-tier pine-bark lozenge", ja: "三段松皮菱" },
  reading: "さんだんまつかわびし",
  romaji: "sandan matsukawa bishi",
  frame: "none",
  motifs: [{ motif: "diamond", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["□石ひし"],
  construction: {
    en: "A lozenge opens into three levels of corners on either side of its centre. The steps and the four principal points come from intersecting ruled lines.",
    ja: "菱の中心から両側へ開き、左右の角を三段にします。段と主な四つの先は、直線の交点で決めます。",
  },
  note: {
    en: "The working name describes the stepped outline, and part of the printed caption remains unread. Match the opposite steps across both axes.",
    ja: "名は三段の輪郭を表した仮のもので、紋帳の名には読めない字が残ります。段は縦横の中心線でそろえます。",
  },
  measured: "The print spans roughly 300 by 270 pixels, with two shoulder notches between each of the four principal points. Use a 188 by 170-unit lozenge, and average the opposite corners and shoulders about the two axes.",
  source: { ...SHINSEN_MONCHO, frame: 43, place: { en: "right page, second row, second column from the right: □石ひし", ja: "右頁、二段目、右から二列目「□石ひし」" }, read: "2026-12-09", measured: true },
  build: sandanMatsukawaBishiBuild,
});
