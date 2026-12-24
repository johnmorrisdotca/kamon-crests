import { MEIJI_MONCHO } from "./books.ts";
import { itowaNiWariYotsumeBuild } from "./drawn/itowa-ni-wari-yotsume.ts";
import { defineCrest } from "./util.ts";

export const itowaNiWariYotsume = defineCrest({
  id: "itowa-ni-wari-yotsume",
  name: { en: "Split four eyes in a thread ring", ja: "糸輪に割り四つ目" },
  reading: "いとわにわりよつめ",
  romaji: "itowa ni wari yotsume",
  frame: "ring-thread",
  motifs: [{ motif: "knot-eye", count: 4, arrangement: "quartered" }],
  families: [],
  aliases: ["糸わ割四ツ目"],
  construction: {
    en: "A white X cuts the disc inside a thread ring into four quarters. Each quarter has a right-angled triangular notch at the rim, half of a knot-eye's square eye.",
    ja: "糸輪の中の円を、白いXの形の線で四つに分けます。どの四半分にも、縁に直角三角形の切り込みがあります。目結の四角い目を半分に割った形です。",
  },
  measured: "In print pixels the disc is about 144 in radius, the arms of the X 13 to 19 wide, and the point of each notch 104 to 106 from the centre, its sides at 45 degrees. On our disc of 90.1 the X is 9.9 wide and the notches come to 66. The ring is the package's thread ring with its usual white inside; the print's is about 18 wide on the same scale and touches the quarters. The four quarters are made equal.",
  source: { ...MEIJI_MONCHO, frame: 24, place: { en: "right page, first row, first column from the right: 糸わ割四ツ目", ja: "右頁、一段目、右から一列目「糸わ割四ツ目」" }, read: "2026-12-24", measured: true },
  build: itowaNiWariYotsumeBuild,
});
