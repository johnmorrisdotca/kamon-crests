import { itowaNiChobanBishiBuild } from "./drawn/itowa-ni-choban-bishi.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const itowaNiChobanBishi = defineCrest({
  id: "itowa-ni-choban-bishi",
  name: { en: "Temple gong plate lozenge in a thin ring", ja: "糸輪に打板菱" },
  reading: "いとわにちょうばんびし",
  romaji: "itowa ni chōban bishi",
  frame: "ring-thin",
  motifs: [{ motif: "gong-plate", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["糸わにちやうはん菱"],
  source: { ...cell(11, "left page, first row, fourth column from the right: 糸わにちやうはん菱", "左頁、一段目、右から四列目「糸わにちやうはん菱」"), read: "2026-12-23" },
  measured: "Read with the outer edge of the ring at 96 units; the ring is 5.6 wide, as printed. The printed plate leans and its two halves differ by up to 14 units: the left end is a point and the right end is cut square. Each mark is the mean of the two halves and the pointed end is kept, so the halves are exact mirrors. The printed flower stands 3 units left of the upright line and its petals differ; here it stands on the line with the same petals, and its leaves are four a side. The drop-shaped opening and the two curled openings are paper, as in the plates printed beside it. A short extra stroke above the flower is left out. The curves use as few arcs as keep them within half a unit of the read points.",
  construction: {
    en: "Inside a thin ring hangs a wide lozenge-shaped plate with a pointed head, pointed ends and a stepped lower edge. A drop-shaped hole is cut in the head, and an opening enters from each side and curls to a round end. White lines curl inward from the notches of the rim. On the body a round-petalled lotus stands among eight pointed leaves, drawn in white line.",
    ja: "細い輪の中に、横に広い菱形の打板を置きます。頭と左右の端はとがり、下の縁には段があります。頭にしずく形の穴をあけ、左右から入る空きは内へ巻いて丸く終わります。縁のくぼみからは、先を巻いた白い線が内へのびます。胴には、丸い花びらの蓮の花と、先のとがった葉八枚を白い線で描きます。",
  },
  build: itowaNiChobanBishiBuild,
});
