import { SHINSEN_MONCHO } from "./books.ts";
import { awaNoMaruBuild } from "./drawn/awa-sprays.ts";
import { mitsuAwaBuild } from "./drawn/mitsu-awa.ts";
import { mitsuKumiAwaBuild } from "./drawn/mitsu-kumi-awa.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const awaNoMaru = defineCrest({
  id: "awa-no-maru",
  name: { en: "Millet circle", ja: "粟の丸" },
  reading: "あわのまる",
  romaji: "awa no maru",
  frame: "none",
  motifs: [{ motif: "millet", count: 2, arrangement: "ring" }],
  families: [],
  aliases: ["あわの丸"],
  source: cell(35, "right page, row 4, second column from the right: あわの丸", "右頁、四段目、右から二列目「あわの丸」"),
  measured: "Two grain heads sit on curving stems. The larger lies nearly horizontal at the top. Long pointed leaves turn around the upper stem and leave a clear open field on the right. The outside sweep is open beside that field.",
  construction: {
    en: "Curve long stems and leaves around an open circle. Place a nearly level seed head above the smaller upright head. Leave a clear space between the leaf tips on the right.",
    ja: "開いた円に沿って長い茎と葉を曲げます。小さく立った穂の上にほぼ水平の穂を置き、右側の葉先の間を白く残します。",
  },
  build: awaNoMaruBuild,
});

export const mitsuAwa = defineCrest({
  id: "mitsu-awa",
  name: { en: "Three millet heads", ja: "三つ粟" },
  reading: "みつあわ",
  romaji: "mitsu awa",
  frame: "none",
  motifs: [{ motif: "millet", count: 3, arrangement: "rows" }],
  families: [],
  aliases: ["三ッあわ", "three millet ears"],
  construction: {
    en: "Three upright loaves in one band: a tall one in the middle and a lower, wider one each side, each white inside with a half-round top. Each side loaf is wider below than above, and its band comes to a sharp spur on the outer edge where the two widths meet. Each half-round is a circle, the band's edge a circle a band's width further out; the spur is where two circles cross, each touching one of the band's outer sides. The middle loaf, the topmost, is drawn first, then the right one, then the right one mirrored to the left.",
    ja: "一本の帯でつながった、立った三つの山形です。真ん中は高く、左右は低くて幅が広く、どれも中は白で上は半円です。左右の山は上より下が広く、その境目で帯の外の縁がとがって突き出します。半円はどれも一つの円で、帯の外の縁は帯の幅だけ大きい円です。とがった先は、帯の外の二つの辺にそれぞれ接する二つの円が交わるところです。いちばん高い真ん中の山を最初に作図し、次に右の山、最後に右の山を裏返して左に置きます。",
  },
  measured:
    "From the cell, in its pixels (1.85 to a unit, the crest's middle at 209.5, 190, halfway between the side loaves and on the middle one's axis). The print draws each loaf as two lines about 10 pixels apart, middle to middle; ours inks the band from the outer edge of the outer line to the middle of the inner one, 6.5 wide. The whites of all three loaves are about 31 units across with half-round tops: the middle one from 72.2 down to 24.3 below the middle (ours 72 to 24), the side ones' tops at 22.2 (ours 22), their feet at 67.6 (ours 67.5), and their centres 37.6 and 37 either side (ours 37.5). The band's outer top over the middle stands at 78.9 (ours 78.5); under the middle loaf the band is about 7.6 wide, middle to middle (ours 6.5, so its lower edge is about 2 units higher than the print's). The two side loaves differ, and ours are one loaf mirrored, at about the mean of the two: the white's outer side above the spur stands 53.2 out on the left and 53.8 on the right (ours 53, the edge of its half-round top), below it 58.9 and 53.5 (ours 56.5); the band's outer side below the spur 65.3 and 58.9 (ours 63, so the right loaf's band stands up to 4.1 units outside the print's line there); the spur's tip 71.6 and 68.9 out, about 25 below the middle (ours 70). The spur's two flanks are circles chosen to touch the band's outer sides, 0.5 and 36.5 below the middle, and to pass through that tip, radius 35 above and 12 below: the print's upper flank on the left stands 61.6, 64.6 and 69.2 out at 10.8, 16.2 and 21.6 below the middle (ours 61, 63.2 and 66.6), and only the tip was measured for the lower one. The white's foot has corners of radius 8, about the print's (6 to 9). The white's step out at the spur is a flare (ours a circle of radius 8 touching the upper side, meeting the lower side 22.6 below the middle; the left loaf's print runs out more sharply, by up to 2.4 units). The side loaves' inner sides lean outwards by about 5 units over their height in the print (ours upright at 22), so the paper between the two side loaves, under the middle one, is 31 wide in ours, between the bands' outer edges, where the print's widens from 35 to 40 going down.",
  source: { ...SHINSEN_MONCHO, frame: 35, place: { en: "right page, fourth row, third column from the right: 三ッあわ", ja: "右頁、四段目、右から三列目「三ッあわ」" }, read: "2026-12-06", measured: true },
  build: mitsuAwaBuild,
});

export const mitsuKumiAwa = defineCrest({
  id: "mitsu-kumi-awa",
  name: { en: "Three joined millet heads", ja: "三つ組み粟" },
  reading: "みつくみあわ",
  romaji: "mitsu kumi awa",
  frame: "ring-medium",
  motifs: [{ motif: "millet", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["三ッ組あわ"],
  construction: {
    en: "A figure of thin lines in a ring. Three six-sided cells meet at the centre like the meshes of a net: one above and two below, their corners stepped round three circles with the compass. The three corners farthest from the centre touch the white inside the ring. The sloping sides are ruled. Each of the five upright sides is a chain of four loops, two lines twisted together: every loop is a lens of two arcs of one radius through the same two points. The corners are rounded with the compass.",
    ja: "輪の中の、細い線だけの紋です。六角形の目を三つ、網の目のように中心で合わせます。上に一つ、下に二つで、角はコンパスで三つの円を六つに区切って決めます。中心からいちばん遠い三つの角は、輪の内側の白にふれます。斜めの辺は定規で引きます。たての辺は五本とも、二本の線をより合わせた四つの輪のくさりにします。輪はどれも、同じ二つの点を通る同じ半径の弧二本でできたレンズ形です。角はコンパスで丸くします。",
  },
  measured: "From the cell, with the outside of its ring taken as 96 units (1.667 pixels to a unit): the ring is two thin lines from 87 to 96, and the top corner touches the inner one. A cell’s side is about 42, and the three cells meet at the ring’s centre. Each upright side has four loops, about 4.8 wide; the lines are about 1.5 wide. Ours has the package’s ring, so the three far corners touch its white at 75.7 and a side is 37.35. Ours has lines 2 wide and loops 9.3 long and 5.8 wide, wider than the print’s so that each stays open.",
  source: cell(35, "right page, row 2, fourth column from the right: 三ッ組あわ", "右頁、二段目、右から四列目「三ッ組あわ」"),
  build: mitsuKumiAwaBuild,
});
