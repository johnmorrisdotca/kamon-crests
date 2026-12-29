// Banana leaves (bashō), measured from the labelled cells in the 1892 crest book.
import { SHINSEN_MONCHO } from "./books.ts";
import { hitotsuOreBashoNoMaruBuild } from "./drawn/hitotsu-ore-basho-no-maru.ts";
import { defineCrest } from "./util.ts";

export const hitotsuOreBashoNoMaru = defineCrest({
  id: "hitotsu-ore-basho-no-maru",
  name: { en: "One folded banana leaf roundel", ja: "一つ折れ芭蕉の丸" },
  reading: "ひとつおればしょうのまる",
  romaji: "hitotsu ore bashō no maru",
  frame: "none",
  motifs: [{ motif: "basho-leaf", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["一ッばせを丸", "一つ芭蕉の丸", "basho", "bashou", "banana plant"],
  note: {
    en: "A single banana leaf bent round into a roundel, with its stalk out at the lower right. The book's label, 一ッばせを丸, says one banana leaf roundel; the fold shows in the picture as the step in the outline at the foot and as the change of rib direction on the left. The print's ribs waver and are unevenly spaced; here each block's ribs are ruled at equal steps and their directions are set to the whole degree. The thin dark sliver between the stalk and the midrib at the upper right and the three specks in the open centre are left out.",
    ja: "一枚の芭蕉の葉を丸く曲げ、葉柄を右下へ出した紋です。紋帳の札は「一ッばせを丸」で、折れは下の輪郭の段と、左で葉脈の向きが変わるところに見えます。図の葉脈は揺れていて間隔もそろっていませんが、ここでは面ごとに等しい間隔で引き、向きは1度単位にそろえました。右上の葉柄と筋のあいだの細い黒いすき間と、中央の三つの小さな点は描いていません。",
  },
  construction: {
    en: "One leaf is coiled once round. Its midrib is a white band on a circle of radius 61 about (10, 5), and the stalk is a second white band on a wider arc that leaves it on the right and narrows as it runs out at the lower right. The blade outside the midrib is folded into blocks: from the upper right round to the left the ribs spring from the midrib and lean back toward the stalk, on the left they lie almost level, at the lower left they are ruled parallel, and below a step in the outline they stand upright. The blade inside the midrib is six blocks of parallel ribs round an open centre. Every rib and seam is a white line 2 wide.",
    ja: "一枚の葉を一回り巻きます。葉の中心の筋は、(10, 5) を中心とする半径61の円にのる白い帯です。葉柄はもう少し大きな円弧の白い帯で、右で筋から離れ、細くなりながら右下へ出ます。筋の外側の葉身は折れていくつかの面に分かれます。右上から左までは葉脈が筋から出て葉柄の側へ傾き、左ではほぼ水平に、左下では平行に引き、輪郭の段の下ではまっすぐ立てます。筋の内側の葉身は、開いた中央のまわりに、平行な葉脈の面を六つ並べます。葉脈と折り目はすべて幅2の白い線です。",
  },
  measured: "Frame 8, at the middle of the printed lines. The silhouette's centre is at (3221.3, 476.8) of the full-size frame and its radius is 164.1 pixels, drawn 96, so 1 unit is 1.709 pixels. The print is outline work and is read as a solid blade with its lines white, 2 wide. The midrib's ribbon is about 5 wide and lies within about 3 of a circle of radius 61 about (10, 5). On the right the print's ribbon bulges to 73.5 and runs out at the lower right through (70, -40) and (42, -87), drawn as a second arc of radius 109.4 about (-35, -9.3). Rib directions are read block by block from the print, counter-clockwise from the right: outside, 25° at the upper right turning to 130° beside the left fold, which runs at 132°, 165° to 188° down the left, 200° at the lower left, -93° to -118° below the step, 40° in the wedge behind the stalk and -32° to -66° beside it; inside, -75°, 3°, -10°, 58°, -20° and 8° round from the top. The print's ribs waver and are spaced unevenly, about 5 apart inside and 6 to 7 outside; here they are 5.3 and 6.2 apart. The open centre is the print's, read at 22 corners. The small notch in the outline where the left fold ends is drawn 5 deep, and the three ribs under that fold start on the fold itself, as printed. The print's thin dark sliver between the stalk and the midrib at the upper right and the three specks in the centre are left out. The top of the print's outline is hidden by the cell's border and is drawn on the circle.",
  source: { ...SHINSEN_MONCHO, frame: 8, place: { en: "right page, first row, second column from the right: 一ッばせを丸", ja: "右頁、一段目、右から二列目「一ッばせを丸」" }, read: "2026-12-22", measured: true },
  build: hitotsuOreBashoNoMaruBuild,
});
