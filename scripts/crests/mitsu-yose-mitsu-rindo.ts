import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./traced/mitsu-yose-mitsu-rindo.ts";
import { defineCrest } from "./util.ts";

export const mitsuYoseMitsuRindo = defineCrest({
  id: "mitsu-yose-mitsu-rindo",
  name: { en: "Three grouped three-leaf gentians", ja: "三つ寄せ三つ竜胆" },
  reading: "みつよせみつりんどう",
  romaji: "mitsu yose mitsu rindō",
  frame: "none",
  motifs: [{ motif: "gentian", count: 9, arrangement: "radial" }],
  families: [],
  aliases: [],
  construction: {
    en: "Three gentian sprays meet at the centre. Each spray has three leaves, the middle one in front, with a star-shaped flower standing on it and a smaller bud on either side.",
    ja: "三組の竜胆が中央で寄り合います。一組は葉が三枚で、中央の葉が手前にあり、その先に星形の花が一つ、両わきに小さなつぼみが一つずつつきます。",
  },
  measured: "Traced from frame 13, right page, row 1, column 3. The three printed sprays are averaged, made mirror-symmetric and turned at exact thirds, which evens their different sizes. The label has one more letter before りんどう, which is not certain (ば or ど), so the name leaves it out.",
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "right page, first row, third column from the right, 三ッよせ三ッ□りんどう", ja: "右頁、一段目、右から三列目「三ッよせ三ッ□りんどう」" }, read: "2026-12-22", vectorised: true },
  build,
});
