import { yotsuYamagataOriBuild } from "./drawn/yotsu-yamagata-ori.ts";
import { yotsuIrekoYamabishiBuild, yotsuYamagataBuild } from "./drawn/yotsu-yamagata.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const yotsuYamagata = defineCrest({
  id: "yotsu-yamagata",
  name: { en: "Four mountain forms", ja: "四つ山形" },
  reading: "よつやまがた",
  romaji: "yotsu yamagata",
  frame: "none",
  motifs: [{ motif: "mountain", count: 4, arrangement: "radial" }],
  families: [],
  aliases: ["四ッ山形"],
  source: cell(28, "left page, row 4, third column from the right: 四ッ山形", "左頁、四段目、右から三列目「四ッ山形」"),
  measured: "Four wide chevrons stand on the points of a low lozenge. White seams interrupt the long sides at their midpoints. The neighboring cell, row 4 column 2 from the right, also reads 四ッ山がた but shows an interwoven form. This drawing follows the four separate bands of row 4 column 3.",
  construction: {
    en: "Rule two nested lozenges with equal band thickness. Mark a narrow gap halfway along each side to leave four solid chevrons, all pointing outward.",
    ja: "等しい太さの帯になるよう、菱形を二つ引きます。各辺の中央に細い白いすき間を置き、外を向く四つの山形に分けます。",
  },
  build: yotsuYamagataBuild,
});

export const yotsuIrekoYamabishi = defineCrest({
  id: "yotsu-ireko-yamabishi",
  name: { en: "Four nested mountain groups", ja: "四つ入れ子山菱" },
  reading: "よついれこやまびし",
  romaji: "yotsu ireko yamabishi",
  frame: "none",
  motifs: [{ motif: "mountain", count: 4, arrangement: "radial" }],
  families: [],
  aliases: ["四ッ入子山びし", "四つ山菱"],
  source: cell(28, "left page, first row, fourth column from the right: 四ッ入子山びし", "左頁、一段目、右から四列目「四ッ入子山びし」"),
  measured: "The printed crest is about 320 pixels wide and 308 tall. Its three outer crests reach about 160, 111 and 63 pixels from the centre, with widths of about 40, 40 and 35 pixels measured along the axes. Four narrow diagonal seams break the bands at the corners of the groups. The drawing regularises the lozenges to one common set of slopes and the gaps to equal widths.",
  construction: {
    en: "Rule three pairs of concentric lozenges. Cut each band at the side midpoints with four straight gaps so that every point of the lozenge contains three nested chevrons.",
    ja: "中心をそろえた菱形を二つずつ、三組作ります。辺の中央に直線のすき間を四つ残し、それぞれの頂点に三つの山形を入れ子にします。",
  },
  build: yotsuIrekoYamabishiBuild,
});

export const yotsuYamagataOri = defineCrest({
  id: "yotsu-yamagata-ori",
  name: { en: "Four woven mountain forms", ja: "織り四つ山形" },
  reading: "おりよつやまがた",
  romaji: "ori yotsu yamagata",
  frame: "none",
  motifs: [{ motif: "mountain", count: 4, arrangement: "crossed" }],
  families: [],
  aliases: ["四ッ山がた"],
  source: { ...SHINSEN_MONCHO, frame: 28, place: { en: "left page, fourth row, second column from the right: 四ッ山がた, the woven one (measured, and drawn with compass and ruler)", ja: "左頁、四段目、右から二列目「四ッ山がた」、組み合わせた方（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-22", measured: true },
  measured:
    "From the cell, with the outer corners of the four leg ends, the farthest points of the crest, taken on the mean as 96 units from the middle (1.71 pixels to a unit; the four stand 92.5 to 100 out). The cell is printed in outline and is read as four black bands, with a white line on either side of a band where it passes over another. Two chevrons point left and right and close a lozenge: their points stand 93 and 94 out, their ends meet at the top and the bottom 80 to 82 from the middle, with a seam about 3 wide between them (ours 2, the width of our white lines), and their inner corners stand 64 and 66 out. Ours is the lozenge with its points 93 to the left and right and 83 above and below, where the print's sides would meet the middle line if carried on. Two more chevrons have their points at the middle and their legs running out past the lozenge at the four corners: their inner corners stand 23.5 and 27.5 from the middle, and their ends are cut on a slant, 62 to 71.5 across at the outer edge and 73 to 77.5 at the inner (ours 66 and 75). The four bands are 18 to 21.5 wide (ours 19 for all four). The two long lines through the middle differ in the print: the one from the upper left to the lower right rises 1.12 for each unit across and the other 0.99. Ours both rise 1.05, so that the uncut bands mirror top to bottom, and each is under 2 degrees from the print's. The finished weave, with its crossings, is the same after a half turn and does not mirror. At the upper left and the lower right the band from the middle passes over the lozenge's band; at the lower left and the upper right it passes under. The same label, 四ッ山がた, stands beside the next cell to the left, which shows four separate bands (四つ山形).",
  construction: {
    en: "Strike the layout circle and circles of radius 93 and 83, then circles of radius 64.5 and 57.5 for a second lozenge a band's width inside the first, and rule the upright and level lines through the centre. Rule a lozenge from the points where the level line meets the circle of 93 to the points where the upright line meets the circle of 83, and the second lozenge the same way on the circles of 64.5 and 57.5, to make two chevrons pointing left and right. Leave a white line between their ends at the top and at the bottom. Rule two lines through the centre, one as steep as the other, and a line a band's width inside each, to make two chevrons with their points at the centre and their legs running out past the lozenge to the layout circle. Cut the ends of the legs on a slant inwards from the layout circle. Where two bands cross, leave a white line on either side of the band that passes over. On the left the centre chevron's upper leg passes over the lozenge's band and its lower leg passes under. The right half is the left half turned half way round.",
    ja: "外の円と、半径93の円、半径83の円を描きます。帯の幅だけ内側のもう一つの菱形のために、半径64.5の円と半径57.5の円も描き、中心を通る縦と横の線を引きます。横の線が半径93の円と交わる点と、縦の線が半径83の円と交わる点を結んで菱形を引き、同じように半径64.5の円と半径57.5の円の上でもう一つ菱形を引いて、左向きと右向きの山形を二つ作ります。上と下で、二つの山形の端の間に白い線を残します。中心を通る直線を二本、同じだけ傾けて右上がりと左上がりに引き、それぞれ帯の幅だけ内側にも線を引いて、先が中心にあり、脚が菱形をこえて外の円までとどく山形を二つ作ります。脚の端は、外の円から内へ斜めに切ります。帯が交わるところでは、上を通る帯の両側に白い線を残します。左側では、中の山形の上の脚が菱形の帯の上を通り、下の脚が下を通ります。右側は、左側を半回転させたものです。",
  },
  build: yotsuYamagataOriBuild,
});
