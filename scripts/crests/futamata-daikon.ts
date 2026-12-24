import { MEIJI_MONCHO } from "./books.ts";
import { futamataDaikonBuild } from "./drawn/futamata-daikon.ts";
import { defineCrest } from "./util.ts";

export const futamataDaikon = defineCrest({
  id: "futamata-daikon",
  name: { en: "Forked radish", ja: "二股大根" },
  reading: "ふたまただいこん",
  romaji: "futamata daikon",
  frame: "none",
  motifs: [{ motif: "daikon", count: 1, arrangement: "single" }],
  families: [],
  source: { ...MEIJI_MONCHO, frame: 25, place: { en: "right page, second row, third column from the right: 二股大根", ja: "右頁、二段目、右から三列目「二股大根」" }, read: "2026-12-24", measured: true },
  measured: "Read with the outer circle at 96 units; the printed circle is about 1 to 3 units smaller at the top and the lower right and is made round here. The radish and its leaves are ink, the printed lines are white, and the middle, where the leaves and the legs leave paper, is open ground. The printed veins run into the outer line; here they stop short of the edge, so that the rim stays whole. The crown is printed as a rough slanting net of four to five rows of small cells; here it is an even slanting net of four rows. A few of the smallest printed cells, where the leaves crowd together above the crown, are left out, and so are the loose specks on the root.",
  construction: {
    en: "One radish bent round to fill a circle. The thick root starts at a netted crown on the right, runs round the foot of the circle and splits into two legs that point to the left, a short one inside and a long one along the edge. Short root hairs stand along the legs. One long leaf goes from the crown over the top and down the left side, and its tip hangs in the middle. Three smaller leaves point left from the crown. Every leaf has a white midrib and side veins.",
    ja: "大根一本を丸く曲げて円にした紋です。太い根は、右にある網目の入った付け根から円の下をまわり、左を向く二本の足に分かれます。内側の足は短く、外側の足は円の縁に沿って長く伸びます。足には短いひげ根が並びます。長い葉が一枚、付け根から円の上を越えて左へ下り、その先が真ん中に垂れます。付け根からは、小さめの葉も三枚、左へ伸びます。どの葉にも白い筋を入れます。",
  },
  placementBuild: { module: new URL("./drawn/futamata-daikon.ts", import.meta.url), export: "futamataDaikonBuild" },
  build: futamataDaikonBuild,
});
