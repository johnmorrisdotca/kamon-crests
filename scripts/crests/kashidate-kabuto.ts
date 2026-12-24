import { MEIJI_MONCHO } from "./books.ts";
import { kashidateKabutoBuild } from "./drawn/kashidate-kabuto.ts";
import { defineCrest } from "./util.ts";

export const kashidateKabuto = defineCrest({
  id: "kashidate-kabuto",
  name: { en: "Helmet with oak-leaf crests", ja: "かし立兜" },
  reading: "かしだてかぶと",
  romaji: "kashidate kabuto",
  frame: "none",
  motifs: [{ motif: "kabuto-helmet", count: 1, arrangement: "single" }, { motif: "oak", count: 2, arrangement: "facing" }],
  families: [],
  aliases: [],
  source: {
    ...MEIJI_MONCHO,
    frame: 23,
    place: { en: "right page, second row, fourth column from the right: かし立兜", ja: "右頁、二段目、右から四列目「かし立兜」" },
    read: "2026-12-24",
    measured: true,
  },
  measured: "Read with half the width of the print at 97 units. The helmet faces the front, so its two halves are exact mirrors, each mark the mean of the two. In the print they differ: the left side of the neck guard spreads 15 units farther out than the right one, which stops at the frame of the cell, the knob stands 4 units right of the middle, and the left leaf hangs lower and has a torn tip, so the tip and the veins follow the right leaf. The print is drawn in outline; here the parts are solid and their lines white. The bowl has ten white lines, as many as in the print. The rows of lacing have eleven, fourteen and fifteen lines on each side, as on the clearer left side, at equal steps in the two lower rows. The lower line of the brow plate, open for 2 units at its point in the print, is closed, and the ink specks in the feet are left out.",
  construction: {
    en: "A helmet faces the front. Its bowl is marked with ten white lines that spread down from a two-tiered knob. The plate over the brow carries a half round that hangs from its top edge, and under it lies an eye-shaped plate that dips to a point. An oak leaf with white veins stands out on each side of the bowl. The neck guard hangs down on both sides in three rows of laced plates, marked with short white lines, and ends in a solid foot. A flap with a rounded tongue is turned back over the top of each side, and a little of the back of the guard shows above it.",
    ja: "正面を向いた兜の紋です。鉢には二段のつまみから下へ広がる白い線を十本入れます。額の板には、上のふちから下がる半円を置き、その下に、真ん中がとがって下がる目の形の板を重ねます。鉢の左右には、白い葉脈を入れた柏の葉を一枚ずつ立てます。左右に下がるしころ（首を守る部分）は、短い白い線でおどし糸を表した三段の板と、無地の裾からなります。しころの上には、舌のような丸い張り出しのある吹き返しを左右に重ね、その上にしころの後ろ側を少し見せます。",
  },
  placementBuild: { module: new URL("./drawn/kashidate-kabuto.ts", import.meta.url), export: "kashidateKabutoBuild" },
  build: kashidateKabutoBuild,
});
