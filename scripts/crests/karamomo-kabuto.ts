import { MEIJI_MONCHO } from "./books.ts";
import { karamomoKabutoBuild } from "./drawn/karamomo-kabuto.ts";
import { defineCrest } from "./util.ts";

export const karamomoKabuto = defineCrest({
  id: "karamomo-kabuto",
  name: { en: "Chinese-peach helmet", ja: "唐桃兜" },
  reading: "からももかぶと",
  romaji: "karamomo kabuto",
  frame: "none",
  motifs: [{ motif: "kabuto-helmet", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["唐もゝかぶと"],
  source: {
    ...MEIJI_MONCHO,
    frame: 23,
    place: { en: "left page, first row, second column from the right: 唐もゝかぶと", ja: "左頁、一段目、右から二列目「唐もゝかぶと」" },
    read: "2026-12-24",
    measured: true,
  },
  measured: "Read with half the width of the print at 97 units. The helmet stands a little to one side, so its two halves differ and nothing is mirrored. The print is drawn in outline; here the parts are solid and their inner lines white, so a double outline is a solid border inside which one white line runs. The neck guard has seven and seven lines of lacing on the left and ten and eleven on the right, as many as in the print, made straight, of one width and at equal steps. The seven studs are made one size, where the print varies by 2 units, and the first stud of the right foot is raised 1 unit clear of the edge it touches in the print. The small wedge of paper between the left flap and the brow plate is closed, and the ink specks in the flaps are left out.",
  construction: {
    en: "A helmet stands a little to one side. Its bowl is plain and tall, and its tip folds forward, as on a peach. A plate with a scalloped border lies over the brow, and in it an eye-shaped plate with one stud. The neck guard hangs down on both sides in two rows of laced plates, marked with short white lines, and ends in a solid foot with two studs on the left and three on the right. A flap is turned back over the top of each side, with a white line inside its edge, and the right one has a stud.",
    ja: "少し横を向いた兜の紋です。鉢は無地で高く、先を桃の実のように前へ折ります。額には波形のふちの板を当て、その中に目の形の板と鋲を一つ置きます。左右に下がるしころ（首を守る部分）は、短い白い線でおどし糸を表した二段の板と、無地の裾からなり、裾の鋲は左に二つ、右に三つです。しころの上には左右とも吹き返しを重ね、ふちの内側に白い線を一本入れ、右の吹き返しには鋲を一つ付けます。",
  },
  build: karamomoKabutoBuild,
});
