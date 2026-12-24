import { tsuruHanabishiBuild } from "./drawn/tsuru-hanabishi.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const tsuruHanabishi = defineCrest({
  id: "tsuru-hanabishi",
  name: { en: "Vine flower lozenge", ja: "蔓花菱" },
  reading: "つるはなびし",
  romaji: "tsuru hanabishi",
  frame: "none",
  motifs: [{ motif: "flower-lozenge", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["つる花びし"],
  source: { ...cell(8, "left page, third row, second column from the right: つる花びし", "左頁、三段目、右から二列目「つる花びし」"), read: "2026-12-23" },
  measured: "Read with the width of the print, 304 pixels, at 191 units; its height is then 150. The four printed quarters differ by up to 6 units, most in the small curls, and each mark is their mean, so the drawing is alike on both axes. The openings inside the curls, each a different hook in the print, are drawn as two drop shapes, the same in every corner. The stamens, thick strokes in the print, are white and open into the white line round the middle, which is a true circle of 10 units.",
  construction: {
    en: "Four round-lobed petals fill a lozenge, parted by four straight white lines, with a small disc in the middle and a long white stamen in each petal. From the end of each white line a short vine grows outward, divides in two, and curls back to the petal on either side.",
    ja: "先が丸く三つに分かれた花びら四枚で菱の形を作り、斜めの白い線四本で分けます。中央に小さな丸を置き、花びらごとに長いしべを白く抜きます。白い線の先から短い蔓が外へ伸び、二つに分かれて、両側の花びらのほうへ巻いて戻ります。",
  },
  build: tsuruHanabishiBuild,
});
