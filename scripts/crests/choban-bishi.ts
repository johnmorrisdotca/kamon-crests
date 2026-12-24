import { chobanBishiBuild } from "./drawn/choban-bishi.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const chobanBishi = defineCrest({
  id: "choban-bishi",
  name: { en: "Temple gong plate lozenge", ja: "打板菱" },
  reading: "ちょうばんびし",
  romaji: "chōban bishi",
  frame: "none",
  motifs: [{ motif: "gong-plate", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["ちやうはんひし"],
  source: { ...cell(11, "left page, fourth row, third column from the right: ちやうはんひし", "左頁、四段目、右から三列目「ちやうはんひし」"), read: "2026-12-23" },
  measured: "Read with half the width of the print at 96 units. The two printed halves differ by up to 6 units, and each mark is their mean, so the halves are exact mirrors. The two curled openings between the head and the body are open at the rim, as printed, and about 5 units wide. The printed flower leans and its petals differ; its eight petals are drawn round one centre on the upright line. Every curl of the vines is one spiral drawn from the mean of its two sides. A short extra tail on one printed vine is left out. The two small curls inside the heart-shaped opening are drawn from their mean, mirrored.",
  construction: {
    en: "The plate is a wide lozenge with a pointed head, two shoulders and a stepped, wavy lower edge. Between head and body an opening enters from each side and curls to a round end. A heart-shaped hole, tip upward, is cut in the head, with two small curls rising into it from its foot. On the body a flower with eight petals is drawn in white line, with curling vines above, at both sides and below.",
    ja: "横に広い菱形の打板です。頭の先はとがり、左右に肩があり、下の縁は段のある波形です。頭と胴の間には、左右から空きが入り、内へ巻いて丸く終わります。頭には、先を上にしたハート形の穴をあけ、穴の下の縁から内へ巻いた小さな突起を左右に一つずつ出します。胴には花びら八枚の花を白い線で描き、その上と左右と下に、先を巻いた蔓を添えます。",
  },
  build: chobanBishiBuild,
  placementBuild: { module: new URL("./drawn/choban-bishi.ts", import.meta.url), export: "chobanBishiBuild" },
});
