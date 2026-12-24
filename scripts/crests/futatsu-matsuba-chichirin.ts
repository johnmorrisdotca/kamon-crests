import { SHINSEN_MONCHO } from "./books.ts";
import { futatsuMatsubaChichirinBuild } from "./traced/futatsu-matsuba-chichirin.ts";
import { defineCrest } from "./util.ts";

export const futatsuMatsubaChichirin = defineCrest({
  id: "futatsu-matsuba-chichirin",
  name: { en: "Two pine needles and a pine cone", ja: "二つ松葉ちちりん" },
  reading: "ふたつまつばちちりん",
  romaji: "futatsu matsuba chichirin",
  frame: "none",
  motifs: [{ motif: "pine", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["二ツまつばちゝりん"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 31,
    place: { en: "right page, third row, second column from the right: 二ツまつばちゝりん", ja: "右頁、三段目、右から二列目「二ツまつばちゝりん」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "Two pairs of pine needles rise from a flared foot on each side of one pine cone. The outer needles bend into a circle and meet at the top; the inner ones cross above the cone, the right one in front. In the print the right foot sits about ten units lower than the left and the scales are uneven; here the feet and needles are averaged and mirrored, and the scales stand in regular rows. The three small buds on the cone are printed unlike each other and are drawn even.",
  construction: {
    en: "Draw one foot with its two needles: the outer one follows the layout circle to the top, the inner one bends over the middle to a point. Mirror them, and cut the left inner needle where it passes behind the right one. Fill the middle with a cone of pointed scales in rows, and three buds on its top.",
    ja: "片側の松葉の根元と、そこから出る二本の松葉を描きます。外の一本は外円に沿って上まで回り、内の一本は中央を越えて細く尖ります。左右を返し、重なるところでは左の内側の松葉を白く切ります。中央に、尖ったうろこを段に重ねた松かさを置き、上に小さな芽を三つ付けます。",
  },
  build: futatsuMatsubaChichirinBuild,
});
