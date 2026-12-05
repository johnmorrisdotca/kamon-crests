import { SHINSEN_MONCHO } from "./books.ts";
import { awaNoMaruBuild } from "./drawn/awa-sprays.ts";
import { mitsuAwaBuild } from "./drawn/mitsu-awa.ts";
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
    en: "Three upright loaves in one band: a tall one in the middle and a lower, wider one each side, each white inside with a half-round top. Each side loaf is wider below than above, and its band comes to a sharp spur on the outer edge where the two widths meet. Each half-round is a circle, the band's edge a circle a band's width further out; the spur is where two circles cross, each touching one of the band's outer sides. The left loaf is drawn, then the middle one, then the left one mirrored to the right.",
    ja: "一本の帯でつながった、立った三つの山形です。真ん中は高く、左右は低くて幅が広く、どれも中は白で上は半円です。左右の山は上より下が広く、その境目で帯の外の縁がとがって突き出します。半円はどれも一つの円で、帯の外の縁は帯の幅だけ大きい円です。とがった先は、帯の外の二つの辺にそれぞれ接する二つの円が交わるところです。左の山を作図し、次に真ん中、最後に左の山を裏返して右に置きます。",
  },
  measured:
    "From the cell, in its pixels (1.85 to a unit, the crest's middle at 209.5, 190, halfway between the side loaves and on the middle one's axis). The print draws each loaf as two lines about 10 pixels apart, middle to middle; ours inks the band from the outer edge of the outer line to the middle of the inner one, 6.5 wide. The whites of all three loaves are about 31 units across with half-round tops: the middle one from 72.2 down to 24.3 below the middle (ours 72 to 24), the side ones' tops at 22.2 (ours 22), their feet at 67.6 (ours 67.5), and their centres 37.6 and 37 either side (ours 37.5). The band's outer top over the middle stands at 78.9 (ours 78.5); under the middle loaf the band is about 7.6 wide, middle to middle (ours 6.5, so its lower edge is about 2 units higher than the print's). The two side loaves differ, and ours are one loaf mirrored, at about the mean of the two: the white's outer side above the spur stands 53.2 out on the left and 53.8 on the right (ours 53, the edge of its half-round top), below it 58.9 and 53.5 (ours 56.5); the band's outer side below the spur 65.3 and 58.9 (ours 63); the spur's tip 71.6 and 68.9 out, about 25 below the middle (ours 70, where circles of radius 35 and 12 touching the band's two outer sides cross). The white's step out at the spur is a flare (ours a circle of radius 8 touching the upper side, meeting the lower side 22.6 below the middle; the left loaf's print runs out more sharply, by up to 2.4 units). The side loaves' inner sides lean outwards by about 5 units over their height in the print (ours upright at 22), so the gap under the middle loaf is 31 wide in ours where the print's widens from 35 to 40.",
  source: { ...SHINSEN_MONCHO, frame: 35, place: { en: "right page, fourth row, third column from the right: 三ッあわ", ja: "右頁、四段目、右から三列目「三ッあわ」" }, read: "2026-12-06", measured: true },
  build: mitsuAwaBuild,
});
