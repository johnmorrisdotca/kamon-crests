import { SHINSEN_MONCHO } from "./books.ts";
import { mitsuKameNoMaruBuild } from "./drawn/mitsu-kame-no-maru.ts";
import { defineCrest } from "./util.ts";

export const mitsuKameNoMaru = defineCrest({
  id: "mitsu-kame-no-maru",
  name: { en: "Three turtles in a circle", ja: "三つ亀の丸" },
  reading: "みつかめのまる",
  romaji: "mitsu kame no maru",
  frame: "none",
  motifs: [{ motif: "turtle", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッかめの丸"],
  source: { ...SHINSEN_MONCHO, frame: 19, place: { en: "left page, fourth row, first column from the right: 三ッかめの丸", ja: "左頁、四段目、右から一列目「三ッかめの丸」" }, read: "2026-12-22", measured: true },
  measured: "Each of the three turtles in the cell in frame 19 has a shell lying across the circle with its point at the rim, a head with two ears on a neck that rises from the shoulder towards the middle, a clawed foot at each shoulder, and a mantle of hair that sweeps clockwise along the rim from the point of the shell and passes behind the next turtle. The right-hand turtle is the clearest in the print and gives the unit: a shell 74 long with its middle 61 from the centre, a head 30 long, and a mantle 46 deep at its root. The print's three turtles differ in pose, their heads 30 to 46 from the centre and only roughly a third of a turn apart; they are drawn alike, exactly a third of a turn apart. The print draws uneven shell plates and open mouths; the shells are drawn with regular six-sided plates, and the heads are the head of 追い掛け二つ亀 with the two ears added.",
  construction: {
    en: "Sweep three mantles of hair clockwise round the rim, each a band of fine circles about the centre that narrows to nothing. On the root of each lay a turtle: the head with two ears on its neck, a clawed foot at each shoulder, and the shell with its point at the rim. The three turtles stand a third of a turn apart.",
    ja: "中心のまわりの細い円の筋で、ふちに沿って時計回りに流れる蓑毛を三つ描きます。先へいくほど細くなります。それぞれの根元に亀を置きます。首の先に耳が二つある頭、両肩につめのある足、先をふちに向けた甲です。三匹を三分の一回転ずつずらして並べます。",
  },
  build: mitsuKameNoMaruBuild,
});
