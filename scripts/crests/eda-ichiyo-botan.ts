import { SHINSEN_MONCHO } from "./books.ts";
import { edaIchiyoBotanBuild } from "./traced/eda-ichiyo-botan.ts";
import { defineCrest } from "./util.ts";

export const edaIchiyoBotan = defineCrest({
  id: "eda-ichiyo-botan",
  name: { en: "One-leaf peony branch", ja: "枝一葉牡丹" },
  reading: "えだいちようぼたん",
  romaji: "eda ichiyō botan",
  frame: "none",
  motifs: [{ motif: "peony", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["一葉ぼたん"],
  construction: {
    en: "A cut branch lies at the lower right. From it a straight stem rises to an open flower of nine petals with five pointed sepals under it, and an arching stem runs left to a half-open bud with four sepals. Three narrow shoots grow where the stems leave the branch.",
    ja: "右下に切った枝を置きます。枝からは、まっすぐな茎が立って、九枚の花びらの開いた花を付け、花の下には先のとがったがくが五枚のぞきます。もう一本の茎は左へ弓なりに伸び、四枚のがくの付いた開きかけの花を付けます。茎の分かれ目からは、細い芽が三本出ます。",
  },
  note: {
    en: "The book gives two crests the same name; 枝 (branch) is added here to tell this one apart.",
    ja: "紋帳には同じ名前の紋が二つあるので、こちらには「枝」を付けました。",
  },
  measured: "Vectorised from the middle of the printed lines, 0.64 units to a pixel of the full-size scan. The smallest circle round the ink is the layout circle. The petals and stems are smooth curves between the printed corners. The arching stem is nearly closed up with ink in the print and is drawn as one solid stem. The book prints the same label, 一葉ぼたん, here and beside the cell to its right (ichiyo-botan); 枝 (branch) is our addition to tell the two apart. The white lines are 2 wide.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 9,
    place: { en: "left page, second row, second column from the right: 一葉ぼたん", ja: "左頁、二段目、右から二列目「一葉ぼたん」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: edaIchiyoBotanBuild,
});
