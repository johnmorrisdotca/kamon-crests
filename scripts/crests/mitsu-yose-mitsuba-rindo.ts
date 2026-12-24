import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./traced/mitsu-yose-mitsuba-rindo.ts";
import { defineCrest } from "./util.ts";

export const mitsuYoseMitsubaRindo = defineCrest({
  id: "mitsu-yose-mitsuba-rindo",
  name: { en: "Three grouped three-leaf gentians", ja: "三つ寄せ三つ葉竜胆" },
  reading: "みつよせみつばりんどう",
  romaji: "mitsu yose mitsuba rindō",
  frame: "none",
  motifs: [{ motif: "gentian", count: 9, arrangement: "radial" }],
  families: [],
  aliases: [],
  construction: {
    en: "Three gentian sprays meet at the centre. Each spray has three leaves, the middle one in front, with a star-shaped flower standing on it and a smaller bud on either side.",
    ja: "三組の竜胆が中央で寄り合います。どの組も葉が三枚で、中央の葉が手前にあり、その先に星形の花が一つ、両わきに小さなつぼみが一つずつつきます。",
  },
  measured: "Traced from frame 13, right page, row 1, column 3. The three printed sprays are averaged, made mirror-symmetric and turned at exact thirds, which evens their different sizes.",
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "right page, first row, third column from the right, 三ッよせ三ッばりんどう", ja: "右頁、一段目、右から三列目「三ッよせ三ッばりんどう」" }, read: "2026-12-22", vectorised: true },
  build,
});
