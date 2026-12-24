import { MEIJI_MONCHO } from "./books.ts";
import { komochiBishiBuild } from "./drawn/komochi-bishi.ts";
import { defineCrest } from "./util.ts";

export const komochiBishi = defineCrest({
  id: "komochi-bishi",
  name: { en: "Nested lozenge", ja: "子持ち菱" },
  reading: "こもちびし",
  romaji: "komochi bishi",
  frame: "none",
  motifs: [{ motif: "diamond", count: 2, arrangement: "stacked" }],
  families: [],
  aliases: ["parent and child lozenges", "子持菱"],
  construction: {
    en: "A broad lozenge band has a thin lozenge line inside it, the parent and its child. All four outlines share a centre and are two thirds as high as they are wide.",
    ja: "太い菱形の枠の内側に、細い菱形の線を一本入れます。太い枠を親、細い線を子に見立てた形です。四つの輪郭は中心がそろい、どれも高さが幅の三分の二です。",
  },
  measured: "The cell prints three lozenges, about 157, 96 and 73 wide on one scale and 0.68, 0.68 and 0.70 as high as wide. The space between the outer two is read as the broad band and the innermost printed line as the thin line inside it. At the page's size they come to 96, 59 and 45 from the centre to a side corner; ours are 96 and 60 for the band and 48 and 42 for the line, which makes the line a little thicker than the print's so that it holds at small sizes. The label prints 子持いし, taken as a slip for 子持ひし.",
  source: { ...MEIJI_MONCHO, frame: 42, place: { en: "right page, first row, first column from the right: 子持いし", ja: "右頁、一段目、右から一列目「子持いし」" }, read: "2026-12-24", measured: true },
  build: komochiBishiBuild,
});
