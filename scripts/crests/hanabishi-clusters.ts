import { SHINSEN_MONCHO } from "./books.ts";
import { hanabishiKuzushiBuild, musubiHanabishiBuild } from "./drawn/hanabishi-clusters.ts";
import { defineCrest } from "./util.ts";

export const hanabishiKuzushi = defineCrest({
  id: "hanabishi-kuzushi",
  name: { en: "Freely drawn flower lozenge", ja: "花菱崩し" },
  reading: "はなびしくずし",
  romaji: "hanabishi kuzushi",
  frame: "none",
  motifs: [{ motif: "flower-lozenge", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["花びし崩", "花びしくづし"],
  construction: {
    en: "Two arcs meet at each shoulder. Follow these same circles inward for the two sides of the little pointed eye. Reflect the curved points and shoulders about the upright and level axes. The book's four shoulders vary slightly. We keep its 192-by-162 proportions and reflect one shoulder about both axes, with the crossing at 50 across and 43 up and the inward tip at 28 across and 21 up. The two shoulder arcs have radii 20 and 21, rounded from the print. The top point joins the shoulder at 57 above the centre and the side point joins it at 68 across, as measured. The tip arcs use radii 25 above and 27 at the side, the latter tightened from about 35 so the whole guide circle fits the page. Our four eyes are equal short lenses; the print's are longer and slimmer, the lower pair larger, and our side points are rounder than the print's because of the smaller radius. Our shoulder lobes and top petal stand a few units outside the print's line.",
    ja: "肩ごとに二つの弧が交わります。同じ二つの円を内側へたどると、先のとがった小さな目になります。縦と横の軸で形を写し、ふくらみと肩をそろえます。紋帳の図は約288×243ピクセルです。横を192にそろえて測ると、肩の交点は中心から横へ約47〜51、縦へ約41〜46、目の内側の先は横へ約22〜29、縦へ約20〜24です。横192、縦162の比率を保ち、一つの肩を上下左右に写しました。交点は横50、縦43、目の内側の先は横28、縦21です。肩は測った値を丸め、半径20と21の円で描きます。上の先は中心から上へ57、横の先は中心から横へ68のところで肩につなぎます。先の弧の半径は上が25、横が27です。横は測った値がおよそ35でしたが、外円が用紙に収まるように小さくしました。作図の四つの目は同じ形の短いレンズ形ですが、紋帳の目はもっと細長く、下の二つのほうが大きめです。横の先も半径を小さくした分、紋帳より丸くなります。肩のふくらみと上の花びらは、紋帳の線より数だけ外に出ています。",
  },
  source: { ...SHINSEN_MONCHO, frame: 8, place: { en: "left page, second row, second column from the right: 花びし崩 (gloss くづし)", ja: "左頁、二段目、右から二列目「花びし崩」（振り仮名「くづし」）" }, read: "2026-12-08", measured: true },
  measured: "The print spans about 288 by 243 pixels. With the width set to 192, the shoulder crossings lie about 47–51 out and 41–46 above or below the middle. The inner tips lie about 22–29 out and 20–24 above or below.",
  note: {
    en: "The shoulders, eyes and tips follow the cell; the measured and chosen figures are listed with the construction.",
    ja: "肩、目、先は紋帳の図に合わせました。測った値と決めた値は作図の説明に書きました。",
  },
  build: hanabishiKuzushiBuild,
});

export const musubiHanabishi = defineCrest({
  id: "musubi-hanabishi",
  name: { en: "Knotted flower lozenge", ja: "結び花菱" },
  reading: "むすびはなびし",
  romaji: "musubi hanabishi",
  frame: "none",
  motifs: [{ motif: "flower-lozenge", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["むすび花びし"],
  construction: { en: "Two opposed flower petals and two open knots meet at a round heart. Both arms of each knot turn in at the tip.", ja: "丸い花心に横の二枚の花びらと縦の二つの結びを合わせます。結びの先では二本とも内へ巻きます。" },
  source: { ...SHINSEN_MONCHO, frame: 8, place: { en: "left page, fourth row, third column from the right: むすび花びし", ja: "左頁、四段目、右から三列目「むすび花びし」" }, read: "2026-11-27", measured: true },
  measured: "The two empty heart-shaped loops distinguish this crest from a row of flowers. The caption matches むすび on the same plate at frame 8 left, row 1, column 4.",
  build: musubiHanabishiBuild,
});
