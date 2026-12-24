import { MEIJI_MONCHO } from "./books.ts";
import { wariTsunoBuild } from "./drawn/wari-tsuno.ts";
import { defineCrest } from "./util.ts";

export const wariTsuno = defineCrest({
  id: "wari-tsuno",
  name: { en: "Split antlers", ja: "割り角" },
  reading: "わりつの",
  romaji: "wari tsuno",
  frame: "none",
  motifs: [{ motif: "horn", count: 2, arrangement: "facing" }],
  families: [],
  construction: {
    en: "Two antlers stand face to face and make one closed circle. Each has a broad beam that follows the circle and thins out to the top, where the two tips meet, and a shorter tine inside it. At the foot they meet on a round knob split down the middle, with grooves running up from it and short white marks along the edges.",
    ja: "二本の角を向かい合わせて、一つの閉じた円にします。どちらの角も、太い幹が円に沿って上へ細くなり、てっぺんで二本の先が合わさります。幹の内側には短い枝が立ちます。下では、中央で割れた丸いこぶの上で二本が合い、こぶから溝が上へのび、縁に短い白い線が並びます。",
  },
  measured: "In print pixels the rim is about 157 in radius, and the inside of both beams lies on one circle of 128 struck 24 above its centre, so that the beams thin out until the two lines of the print run into one at the top. Ours are 96 and 78.5, struck 15 above. The left antler is 7 to 20 px broader than the right; ours are mirrored, half-way between. One line runs unbroken across the top of the print: our two tips meet there, 2.5 wide, and close the circle. Each group of short marks has four, as printed; the group on the lower rim, printed on the right antler only, is on both.",
  source: { ...MEIJI_MONCHO, frame: 28, place: { en: "right page, first row, first column from the right: わりつの", ja: "右頁、一段目、右から一列目「わりつの」" }, read: "2026-12-24", measured: true },
  build: wariTsunoBuild,
});
