import { SHINSEN_MONCHO } from "./books.ts";
import { wariTorikabutoBuild } from "./traced/wari-torikabuto.ts";
import { defineCrest } from "./util.ts";

export const wariTorikabuto = defineCrest({
  id: "wari-torikabuto",
  name: { en: "Bird helmet with a bird’s head", ja: "割り鳥兜" },
  reading: "わりとりかぶと",
  romaji: "wari torikabuto",
  frame: "none",
  motifs: [{ motif: "kabuto-helmet", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["わり鳥かぶと"],
  construction: {
    en: "The bird helmet is a hat worn in court dance. Here its crown is a bird’s head facing left, with an open beak, a round eye and a ribbed comb. A band crosses below the head to a knotted cord with two tassels. Under the band are a cheek flap with a cloud-shaped hem, a front flap with two wavy lines and a neck guard covered with rows of small plates, and cords loop below.",
    ja: "鳥兜は舞楽でかぶる物です。この図では頭の部分が左を向いた鳥の頭になり、開いたくちばしと丸い目と、筋の入ったとさかがあります。頭の下に帯が渡り、二つの房が付いた紐へ続きます。帯の下には、雲形の縁の耳当てと、波線が二本入った前の垂れと、小さな板を並べた首の覆いがあり、いちばん下で紐が輪になります。",
  },
  measured: "Vectorised from the middle of the printed lines, 0.64 units to a pixel of the full-size scan, and drawn as smooth curves; the hat keeps the uneven shape of the print. The dark shading of the comb is drawn as eight white ribs, the stubble on the cheek as eight even strokes, the two dark bands on the front flap as two wavy lines and the broken hatching of the neck guard as eleven even rows of plates. The double lines of each cord are one solid cord, and the openings between the cords are left white.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 11,
    place: { en: "right page, first row, first column from the right: わり鳥かぶと", ja: "右頁、一段目、右から一列目「わり鳥かぶと」" },
    read: "2026-12-23",
    vectorised: true,
  },
  build: wariTorikabutoBuild,
});
