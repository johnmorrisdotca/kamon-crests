import { MEIJI_MONCHO } from "./books.ts";
import { chaNoMiBishiBuild } from "./drawn/cha-no-mi-bishi.ts";
import { defineCrest } from "./util.ts";

export const chaNoMiBishi = defineCrest({
  id: "cha-no-mi-bishi",
  name: { en: "Tea-fruit lozenge", ja: "茶の実菱" },
  reading: "ちゃのみびし",
  romaji: "cha no mi bishi",
  frame: "none",
  motifs: [{ motif: "tea-fruit", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["茶のみひし"],
  source: { ...MEIJI_MONCHO, frame: 14, place: { en: "right page, second row, second column from the right: 茶のみひし", ja: "右頁、二段目、右から二列目「茶のみひし」" }, read: "2026-12-26", measured: true },
  measured: "Frame 14, about 1.7 pixels per unit. The lozenge is about 192 across by 140 high. The upper fruit is about 58 wide, the lower about 63. Both are drawn 60 wide with the same folds and caps. The two halves are a half turn apart, the four leaf veins alike. The corners are levelled and the small opening between the caps is kept.",
  construction: {
    en: "Two tea fruits face each other across the middle of a lozenge. Each has a rounded cap between the fruits, two white hooks and a short stalk. Four veined leaves spread from the two stalks to the side corners.",
    ja: "菱の中央で二つの茶の実が向かい合います。どの実も内側に丸い先を置き、白い鉤形を二つ入れ、外側に短い茎を付けます。二本の茎から葉脈のある葉が四枚、左右の角へ伸びます。",
  },
  build: chaNoMiBishiBuild,
});
