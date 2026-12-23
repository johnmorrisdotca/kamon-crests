import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./traced/hosowa-ni-mitsu-kakitsubata.ts";
import { defineCrest } from "./util.ts";

export const hosowaNiMitsuKakitsubata = defineCrest({
  id: "hosowa-ni-mitsu-kakitsubata",
  name: { en: "Three irises in a thin ring", ja: "細輪に三つ杜若" },
  reading: "ほそわにみつかきつばた",
  romaji: "hosowa ni mitsu kakitsubata",
  frame: "ring-thin",
  motifs: [{ motif: "rock-iris", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["細三つ杜若"],
  construction: {
    en: "Three irises stand round the centre inside a thin ring, their lower ends inward. Each has a heart-shaped petal between two broad petals, seven narrow petals above, and a small leaf at each side. The right edge of the heart runs on into a third leaf that points to the left.",
    ja: "細輪の中に、三輪の杜若が花の下側を中央へ向けて並びます。どの花も、ハート形の花びらの左右に広い花びらを置き、その上に細い花びらを七枚立て、両わきに小さな葉をつけます。ハートの右のふちは、下で左向きの葉につながります。",
  },
  measured: "Vectorised from frame 17, right page, row 4, column 4. One flower is drawn from the three printed ones, made mirror-symmetric apart from the fold line in its heart and the leaf at its foot, and turned at exact thirds. That leaf grows out of the right edge of the heart and points to the left, as in all three printed flowers; its place is read from the top one. The ring keeps the width of the printed one. White lines about 2 units wide stand for the printed lines.",
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "right page, fourth row, fourth column from the right: 細わニ三ッ杜若", ja: "右頁、四段目、右から四列目「細わニ三ッ杜若」" }, read: "2026-12-23", vectorised: true },
  build,
});
