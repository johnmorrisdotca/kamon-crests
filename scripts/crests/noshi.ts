import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { noshiBishiBuild } from "./drawn/noshi-bishi.ts";
import { futatsuMukaiNoshiBuild } from "./drawn/futatsu-mukai-noshi.ts";
import { chigaiNoshiBuild } from "./drawn/chigai-noshi.ts";
import { noshiChoBuild } from "./drawn/noshi-cho.ts";
import { mitsuTabaneNoshiBuild } from "./drawn/noshi.ts";
import { noshiNoMaruBuild } from "./drawn/noshi-no-maru.ts";
import { defineCrest } from "./util.ts";
import { tabaneNoshiBuild } from "./drawn/tabane-noshi.ts";
import { hitotsuNoshiBuild } from "./drawn/hitotsu-noshi.ts";
import { musubiNoshiBuild } from "./drawn/musubi-noshi.ts";
import { kazariNoshiBuild } from "./drawn/kazari-noshi.ts";
import { kasaneNoshiBuild } from "./drawn/kasane-noshi.ts";

export const mukaiNoshi = defineCrest({
  id: "mukai-noshi",
  name: { en: "Facing noshi", ja: "向かい熨斗" },
  reading: "むかいのし",
  romaji: "mukai noshi",
  frame: "none",
  motifs: [{ motif: "noshi", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["むかひのし"],
  construction: {
    en: "Folded noshi strips follow the round outline and turn in toward the middle with cut ends. The two striped wraps cross the courses at the foot. The print is about 305 pixels wide and 300 high. Its top fold reaches about 150 pixels above the centre, and the wraps run up to opposite sides at different angles. The drawing keeps the separately measured hooked ends and wrap angles and uses a 151-pixel layout radius scaled to 96 units. The white seams are 3.6 print pixels wide, with each wrap divided into three even runs. The middle remains inked where the folds' lines stop without meeting.",
    ja: "熨斗の帯が丸い外形に沿い、切った先を内へ折り返します。下では縞のある二本の帯が、その上を斜めに横切ります。紋帳の図は幅約305ピクセル、高さ約300ピクセルで、上の折り目の先は中心から約150ピクセル上にあり、下の二本の帯は異なる角度で左右へ上がります。折り返しの先と帯の角度はそれぞれ測り、外形の半径151ピクセルを96に縮めます。白いすき間は原寸で3.6ピクセルとし、下の帯は三等分します。中央で折り目の線がつながらずに止まる所は、黒を残します。",
  },
  note: {
    en: "The two wraps cross at different angles, each in three equal runs. Seam corners are rounded.",
    ja: "下の二本の帯は角度が異なり、それぞれ三等分しました。白い線の角は丸くしました。",
  },
  measured: "Read from the cell, in print pixels: the figure is about 305 wide and 300 high, the top fold stands about 150 above the middle, the outline has a radius of about 151, and the two wraps are about 31 and 29 wide. The hooked ends, wrap angles, shoulder arcs and the left and right halves are measured separately because the print's differ (the top folds end 12 and 5 pixels from the apex axis), so that asymmetry is kept; the layout centre is at x 174 while the apex stands at x 178. Chosen: a scale of 151 to 96 units, white seams 3.6 pixels wide, a rounded corner (a disc half a seam wide) where seams meet, three equal runs in each wrap, and arc rises read to one decimal of a pixel. The open seams that stop without meeting at the middle are left inked, as in the print.",
  source: { ...SHINSEN_MONCHO, frame: 26, place: { en: "right page, first row, fourth column from the right: むかひのし", ja: "右頁、一段目、右から四列目「むかひのし」" }, read: "2026-12-08", measured: true },
  build: musubiNoshiBuild,
});

export const mitsuTabaneNoshi = defineCrest({
  id: "mitsu-tabane-noshi",
  name: { en: "Three bundled noshi", ja: "三つ束ね熨斗" },
  reading: "みつたばねのし",
  romaji: "mitsu tabane noshi",
  frame: "none",
  motifs: [{ motif: "noshi", count: 3, arrangement: "stacked" }],
  families: [],
  aliases: ["三ッたばねのし"],
  construction: {
    en: "Three turned noshi strips make nested courses. Two folded inner tips point into the opening and a short binding joins all three at the foot.",
    ja: "折り返した熨斗を三重に重ねます。内側の二つの折り端は中央へ向け、三重の裾を短い帯でまとめます。",
  },
  measured: "The outer strip rises into a small pointed crown. Two short return folds interrupt the upper edge of the round central opening, and small folded ends lie alongside the lower tie. The left and right courses have been balanced.",
  source: { ...SHINSEN_MONCHO, frame: 26, place: { en: "right page, fourth row, fourth column from the right: 三ッたばねのし", ja: "右頁、四段目、右から四列目「三ッたばねのし」" }, read: "2026-11-26", measured: true },
  build: mitsuTabaneNoshiBuild,
});

export const noshiCho = defineCrest({
  id: "noshi-cho",
  name: { en: "Butterfly of folded paper", ja: "熨斗蝶" },
  reading: "のしちょう",
  romaji: "noshi chō",
  frame: "none",
  motifs: [{ motif: "noshi", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["のしてふ"],
  construction: {
    en: "Strike the curved sides of the paper strips, with an angled cut at the wide ends. Set their narrower ends at the knot and curl the cords behind them. Let two short tails leave the knot below.",
    ja: "紙の帯の曲がった両側を打ち、外側の広い端は斜めに切ります。細い端を結び目に集め、その後ろに紐を巻きます。結び目の下に短い帯を二本出します。",
  },
  measured: "The cell is about 291 pixels wide and 285 high. The two tallest strips rise about 208 and 163 pixels above the knot, with the other strips fanning out to either side. Their wide ends are cut at different angles as the print shows.",
  source: { ...SHINSEN_MONCHO, frame: 26, place: { en: "right page, fourth row, third column from the right: のしてふ", ja: "右頁、四段目、右から三列目「のしてふ」" }, read: "2026-11-27", measured: true },
  build: noshiChoBuild,
});

export const noshiNoMaru = defineCrest({
  id: "noshi-no-maru",
  name: { en: "Noshi strips in a ring", ja: "熨斗の丸" },
  reading: "のしのまる",
  romaji: "noshi no maru",
  frame: "none",
  motifs: [{ motif: "noshi", count: 5, arrangement: "ring" }],
  families: [],
  aliases: ["のし丸"],
  construction: {
    en: "Five strips of noshi paper are bent into nested loops, each folded over at the top in a small triangle. A tie gathers them at the foot, and the ends of the innermost strips fan up inside.",
    ja: "五本の熨斗の紙を入れ子の輪に曲げ、それぞれ上で小さな三角に折り返します。下で結びにまとめ、いちばん内側の端は中で扇のように立ち上がります。",
  },
  measured: "The book's crest, in its pixels from its middle. The six lines of the loops are circles on the upright, each fitted to its top and its width 4 below the middle: radii 148.9, 133.4, 116.1, 96, 79.6 and 59.2, their centres 2.9, 11.4, 18.1, 32, 36.1 and 36.7 below the middle, so the strips narrow from about 22 to 35 at the top to nothing at the tie. Each fold is a triangle 34 across on the strip's inner line. The tie is 56 across, from 98 to 148 below the middle, its two white lines at its thirds (the book's at 15.5 and 35 across). The ends of the innermost strips fan up 52 above the tie, two each side.",
  source: { ...SHINSEN_MONCHO, frame: 26, place: { en: "right page, second row, fourth column from the right: のし丸", ja: "右頁、二段目、右から四列目「のし丸」" }, read: "2026-11-28", measured: true },
  build: noshiNoMaruBuild,
});

export const tabaneNoshi = defineCrest({
  id: "tabane-noshi",
  name: { en: "Bundled noshi", ja: "束ね熨斗" },
  reading: "たばねのし",
  romaji: "tabane noshi",
  frame: "none",
  motifs: [{ motif: "noshi", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["たば糸のし"],
  construction: {
    en: "Strips of noshi paper are gathered at the middle by a striped tie and spread out above and below it into a round, each ending in an outward arc. The outermost strips at each side curl round an open loop.",
    ja: "熨斗の紙を真ん中で縞の結びに束ね、上と下に丸く広げます。どの端も外へふくらむ弧で終わります。左右のいちばん外側は、空いた輪のまわりを巻きます。",
  },
  measured: "The book's crest, in its pixels from the middle of its tie. Its four quarters differ by up to 13 (the lower half reaches 157 below the tie, the upper 144 above it), so each point is the average of the upper and lower right quarters and the crest is mirrored both ways: the rim's cusps 150.5 up on the upright, then 46 out at 138.6 up, 96 out at 120 up and 124.6 out at 80.8 up, to the loop's tip 147.5 out; the strips' lines leaving the tie 6.8, 21 and 28.2 out; the loop's inner edge from the tie's corner through 95.4 out at 52.2 up. The tie is 70 across and 48 high, with four white lines 9.2 apart.",
  source: { ...SHINSEN_MONCHO, frame: 26, place: { en: "right page, third row, third column from the right: たば糸のし", ja: "右頁、三段目、右から三列目「たば糸のし」" }, read: "2026-11-28", measured: true },
  build: tabaneNoshiBuild,
});

export const hitotsuNoshi = defineCrest({
  id: "hitotsu-noshi",
  name: { en: "Single noshi", ja: "一つ熨斗" },
  reading: "ひとつのし",
  romaji: "hitotsu noshi",
  frame: "none",
  motifs: [{ motif: "noshi", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["一ッのし", "一つのし"],
  construction: {
    en: "One bundle of noshi strips leans across the crest, bound at its middle by a tie of three cords. Above the tie three strips spread upward: one rises to a cut point, and the two beside it fold over into flaps, one to the left and one to the right. Below the tie four strips fan out downward with cut ends, and the outer two fold back into flaps at the lower left and lower right. Every strip, flap and cord is black, parted from the next by a white line. Read from its own cell: every corner and every point of a curve, on the middle of the printed line (two corners within 2 pixels of it), and the print's cord widths, 8, 13.5 and 14.5 pixels at the left and 15, 16 and 8.5 at the right. Adopted: the scale (the farthest corner at 94, in the layout circle of 96), white lines 2.4 wide, black stopping 0.6 inside the edge, rounded corners where lines meet, five bends under 4 degrees and two lines bowing under a pixel set straight, and the tie's three cords made equal, each a third of the tie from its top line to its foot: 12.9 pixels at the left and 14.0 at the right.",
    ja: "一束の熨斗を斜めに置き、まん中を三本の紐で結びます。結びの上では三本の帯が上へ広がり、一本は先を斜めに切って立ち、左右の二本は先を折り返します。結びの下では四本の帯が下へ広がり、端を切ってあります。外側の二本は左下と右下で折り返します。帯、折り返し、紐はどれも黒で、となりとの間を白い線で分けます。紋帳のこの図から読んだのは、角と曲線が通る点のすべて（どれも印刷の線のまん中で、二つの角は2ピクセル以内）と、紐の太さ（左の端で8、13.5、14.5ピクセル、右の端で15、16、8.5ピクセル）です。こちらで決めたのは、大きさ（いちばん外の角を、半径96の図の円の中で、中心から94に置く）、白い線の幅2.4、図のふちで黒を線のまん中より0.6内側で止めること、線がつながる角を丸めること、4度より小さい曲がり五か所と1ピクセルより小さくふくらむ線二本をまっすぐにすること、三本の紐を同じ太さ（紐の上の線から下の線までの三分の一ずつで、左の端で12.9、右の端で14.0ピクセル）にそろえることです。",
  },
  measured: "Read from its own cell, point by point: the corners of every strip, flap and cord, and for each curved line one point it passes between two corners, so that it is a ruled line or an arc through three points of the print. Every point is set on the middle of the printed line, found across the line in the cell; two corners, the lower left flap's top corner and the upper right flap's foot, sit within 2 pixels of it. The cell's middle is 176 pixels from its left and 170 from its top, and the figure's farthest corner, the point of the lowest strip where the middles of its two edges meet, is 162.9 pixels from it. Read from the print: every point, the 162.9 pixels, the print's line of about 4.5 pixels, the widths of its cords and the two gaps below. Adopted, not read: that farthest corner stands 94 units out, so a pixel is 0.577 of a unit; a printed line between two pieces is a white line 2.4 wide, and at the figure's edge the black stops 0.6 inside the line's middle; where lines meet end to end, a disc as wide as the widest of them rounds the corner, so those corners are round where the print's are square. The noshi is not symmetric. Its tie is three cords, and they are made equal (rule 16): the print's cords are 8, 13.5 and 14.5 pixels wide at the left side and 15, 16 and 8.5 at the right, between the middles of its lines. The tie's top line and its foot are kept as read, with their bends, and the two lines between the cords stand a third and two thirds of the way from the top line to the foot at every point along the tie, so the three cords are equal wherever they are measured from top to foot: 12.9 pixels each at the left side and 14.0 at the right. Five bends of under 4 degrees are set straight, each point moved less than 0.6 pixels onto the ruled line: where the top strip's left line meets the tie's top line, where two lower strips meet the tie's foot, on the foot of the upper left flap and on the left line of the lowest left strip. The diagonal strip's lower line and the upper right flap's inner edge, from its root to its foot, bow less than a pixel and are ruled. The underside of the lower left flap is read as it is printed: level for 17 pixels from its corner, then bending down to the strip's end. The high tip and the upper left flap's lower corners are the meetings of the middles of their lines, where the print rounds them by about its line's width. Two gaps in the print are closed: the right edge of the upper left flap stops 17 pixels short of the strip it folds from, and is ruled on to it, and the flat end of the lowest left strip stops 2 pixels short of the next strip's line, and is ruled on to it. A break of 3 pixels in the upper left flap's foot line is ruled across.",
  note: {
    en: "The printed cords are unequal. They are drawn as equal thirds.",
    ja: "紋帳の紐は太さが異なります。三等分して描きました。",
  },
  source: { ...SHINSEN_MONCHO, frame: 26, place: { en: "left page, second row, first column from the right: 一ッのし", ja: "左頁、二段目、右から一列目「一ッのし」" }, read: "2026-12-08", measured: true },
  build: hitotsuNoshiBuild,
});

export const kazariNoshi = defineCrest({
  id: "kazari-noshi",
  name: { en: "Decorative noshi", ja: "飾り熨斗" },
  reading: "かざりのし",
  romaji: "kazari noshi",
  frame: "none",
  motifs: [{ motif: "noshi", count: 1, arrangement: "single" }],
  families: [],
  aliases: [],
  construction: {
    en: "A noshi stands upright, folded round an egg-shaped opening and bound at the foot by a tie of three cords. On each side the paper is folded three times: an outer fold from the shoulder, a second fold whose point stands beside the notch at the top, and an inner strip whose top is folded in towards the middle. From the tie a ribbon runs out on each side to a folded end, a flap hanging from its crease with a corner of the paper showing behind, and two cut tails spread below. Every strip, flap and cord is black, with a white line between neighbours.",
    ja: "熨斗をまっすぐに立て、卵の形の空きを包むように折り、下を三本の紐で結びます。左右それぞれ、紙は三つに折ってあります。肩からの外の折り、上のくぼみの横に先が立つ二つ目の折り、上をまん中へ折り込んだ内側の帯です。結びからは左右に帯が伸び、先を折ってあります。折り目から垂れる折り返しと、そのうしろにのぞく紙の角があります。下には先を切った二本の帯が広がります。帯、折り返し、紐はどれも黒で、となりとの間を白い線で分けます。",
  },
  measured: "Read from its own cell, in its pixels from the middle of the figure (the upright 2348 across the frame, the middle 1046 down). The print's two halves differ, most at the ribbon ends (the left one reaches 149 out, the right one 127), so each point is the mean of the left half and the mirrored right half, and each curved line is one arc through three such points or two arcs that join without a bend: the notch 128 up; the fold's point 32 out and 143 up; the shoulder 118 out and 122 up; the side 119.5 out at 30 up; the ribbon's top edge 34 down, from 107 to 138 out; the bend where the outer fold runs into the side, 80 out and 78 down; the three inner lines 102.5, 84.8 and 64.7 out at their widest, and the opening 44.6; the inner strip's corner 40.5 out and 70.5 up, and its tip 5 out and 58 up; the tie 44 across, from 89 to 121.5 down, its two lines 14 apart; the flap's foot 134.5 out and 97.5 down, and its heel 106.5 out and 103 down; the corner behind the flap 149 out and 78 down; the tails' cut from 80 out and 132 down to 45.5 out and 149 down. Chosen here: the scale (the middle of the printed line at the shoulder on the layout circle), the white line of 1.6, the black stopping 0.8 inside the middle of the printed line at the figure's edge, and the corners of the white lines rounded.",
  note: {
    en: "The print's left and right halves differ; they are drawn exactly equal, each the mean of the two. The outer fold and the panel inside the second fold each run out to a point at a different height on the two sides of the print (the outer fold 58 and 80 down, the panel 62 and 88 down); each is drawn at one height, 78 and 79.5 down. The print leaves the top of the opening open between the tips of the two inner strips; here the panel above ends there on a ruled line. The line between the two tails meets the tie 15 out, where the print has it about 18 out, so that neither tail is too thin at its root.",
    ja: "紋帳の図は左右で少し違います。二つの平均をとり、左右をまったく同じに描きました。外の折りと、二つ目の折りの内側の面は、細くなって終わる高さが紋帳では左右で違います。それぞれ一つの高さにそろえました。紋帳では、空きの上は内側の帯の先と先の間が開いています。ここでは、上の面をそこでまっすぐな線で止めました。下の二本の帯の間の線は、根元が細くなりすぎないように、紋帳より少し内側で結びに当てました。",
  },
  source: { ...SHINSEN_MONCHO, frame: 26, place: { en: "right page, third row, fourth column from the right: かざりのし", ja: "右頁、三段目、右から四列目「かざりのし」" }, read: "2026-12-21", measured: true },
  build: kazariNoshiBuild,
});

export const katabamiNoshi = defineCrest({
  id: "katabami-noshi",
  name: { en: "Noshi wood sorrel", ja: "片喰熨斗" },
  reading: "かたばみのし",
  romaji: "katabami noshi",
  frame: "none",
  motifs: [{ motif: "noshi", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["かたばミのし"],
  construction: {
    en: "Three bundles of noshi strips stand round a round knot, one straight up and the others a third of a turn to either side, and three heart-shaped loops of noshi lie over them, one between each two bundles. A bundle is four strips running out from the knot, bound by a tie of two cords, and spread above the tie into three panels: a middle one cut to a point and one on each side cut on a slant. A loop is two curled strips, each a mirror of the other. Its outer line leaves the knot as an arc of a circle of 60 and runs without a bend into the round of the lobe, a circle of 22; its inner line does the same into a circle of 13.5. The two strips' ends meet in a cleft on the loop's axis, and a pointed tongue stands in the opening. Every strip, cord, panel and loop is black, with a white line between neighbours, and the knot is a black disc inside a white line. The bundle that stands straight up and the loop that hangs straight down are set out, and the same two are built at the places a third of a turn round.",
    ja: "丸い結び目のまわりに、熨斗の束を三つ置きます。一つは真上に、残りの二つは3分の1回転ずつ離します。その上に、ハートの形に巻いた熨斗を三つ、束と束の間に一つずつ重ねます。束は、結び目から伸びる四本の帯を二本の紐で結び、その先を三枚に広げたものです。まん中の一枚は先をとがらせ、両側の二枚は先を斜めに切ります。巻いた熨斗は、左右が鏡写しの二本の帯です。外側の線は、結び目から半径60の円の弧で出て、折れずに半径22の円のふくらみへつながります。内側の線は同じようにして半径13.5の円へつながります。二本の帯の先は軸の上の切れ目で向かい合い、空きの中に先のとがった小さな帯が立ちます。帯、紐、広げた先、巻いた熨斗はどれも黒で、となりとの間を白い線で分けます。結び目は白い線で囲んだ黒い丸です。真上の束と真下の巻いた熨斗を作図し、同じものを3分の1回転ずつ先の二か所にも作ります。",
  },
  measured:
    "Read from its own cell in units of 1.7 pixels of the full-size scan, from the middle of the printed circle at the centre, and drawn 1.06 times that size so that the farthest points stand near the layout circle. What was read as the intent: three equal bundles and three equal loops on exact thirds, each with its left half the mirror of its right. The print's loops point to 35, 153 and 271 degrees and its bundles lie up to 5 degrees off thirds; ours are at 30, 150 and 270, with the bundles at 90, 210 and 330. The six half loops differ: their lobes reach 85 to 95 from the centre, 91 at the mean, and ours reach 90; the hanging loop's halves are 29 and 45 wide in the print, and ours are 38.5. The loop's lines: the outer line's lobe is a circle of 22 centred 16.5 off the axis and 66 out, its side an arc of a circle of 60 that leaves the knot 27 degrees off the axis; the inner line's lobe is a circle of 13.5 centred 12.5 off the axis and 58 out, its side an arc of a circle of 60 from the tongue's root; these lie within about 2 of the mean of the print's half loops. The tongue's shoulders are 8 off the axis and 35 out and its point is 43 out; the print's three tongues reach 42 at the mean. The tie is from 38.5 to 49.5 out with its middle line 44 out, as the upright bundle prints it; the two lower ties' lines bend a little in the print and are ruled straight here. The upright bundle prints three strips below its tie and the lower two print four; ours have four. The middle panel's shoulders are 15 off the axis and 80.5 out and its point 90 out (the print's three are 88 to 94); a side panel's outer corner is 29 off the axis and 84.5 out, and its slanted end runs down under the loop beside it. The printed circle at the centre is 12 to the middle of its line; ours is a black disc inside a white line on that circle. The print's lines are about 2.6 wide; ours are white lines 1.9 wide down their middles. No other drawing was looked at for this crest.",
  source: { ...SHINSEN_MONCHO, frame: 26, place: { en: "left page, first row, first column from the right: かたばミのし", ja: "左頁、一段目、右から一列目「かたばミのし」" }, read: "2026-12-22", measured: true },
  build: kasaneNoshiBuild,
});

export const chigaiNoshi = defineCrest({
  id: "chigai-noshi",
  name: { en: "Crossed noshi", ja: "違い熨斗" },
  reading: "ちがいのし",
  romaji: "chigai noshi",
  frame: "none",
  motifs: [{ motif: "noshi", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["違ひのし"],
  source: { ...MEIJI_MONCHO, frame: 31, place: { en: "right page, first row, second column from the right: 違ひのし", ja: "右頁、一段目、右から二列目「違ひのし」" }, read: "2026-12-26", measured: true },
  measured: "The two bundles span about 321 pixels from the left to the right folds. The three lower strips fan out at each foot. The top flaps are about 42 to 46 pixels wide. The angles and lengths on the two sides are averaged. The strip from the left passes over the one from the right. A single white line runs up from the lower left across the three strips at the crossing, as in the print.",
  construction: {
    en: "Two bundles of noshi cross near the foot. Each has an upright strip, a folded end at the top and a strip that reaches out to the side. The left bundle lies in front. A fold runs across the three strips at the crossing, and the strips fan out below it.",
    ja: "熨斗を二つ、下のほうで交差させます。それぞれに立ち上がる帯、上で折り返した端、横に伸びる帯があります。左からの熨斗を手前に重ねます。交差するところで三本の帯を横切る折り目を入れ、その下で帯を広げます。",
  },
  build: chigaiNoshiBuild,
});

export const futatsuMukaiNoshi = defineCrest({
  id: "futatsu-mukai-noshi",
  name: { en: "Two facing noshi", ja: "二つ向かい熨斗" },
  reading: "ふたつむかいのし",
  romaji: "futatsu mukai noshi",
  frame: "none",
  motifs: [{ motif: "noshi", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["二ツむかいのし"],
  source: { ...MEIJI_MONCHO, frame: 31, place: { en: "right page, second row, second column from the right: 二ツむかいのし", ja: "右頁、二段目、右から二列目「二ツむかいのし」" }, read: "2026-12-26", measured: true },
  measured: "The outer circle is about 315 pixels across. The two pointed folds inside it rise about 109 and 53 pixels above the middle. The open centre reaches 103 pixels below it. The long sides and the two double ties are made equal by taking the mean of the left and right curves. The small central foot tie is set upright.",
  construction: {
    en: "Two facing bundles of noshi make a circle around a pear-shaped opening. Three nested bands rise to points at the top. A double tie crosses the bands on each side, and a short upright tie joins them at the foot.",
    ja: "熨斗を二つ向かい合わせ、中央に梨の形のすき間を残して円を作ります。三重の帯は上でとがります。左右に二本ずつ紐を渡し、下では短い縦の紐で帯をまとめます。",
  },
  build: futatsuMukaiNoshiBuild,
});

export const noshiBishi = defineCrest({
  id: "noshi-bishi",
  name: { en: "Noshi lozenge", ja: "熨斗菱" },
  reading: "のしびし",
  romaji: "noshi bishi",
  frame: "none",
  motifs: [{ motif: "noshi", count: 2, arrangement: "radial" }],
  families: [],
  aliases: ["のしびし"],
  source: { ...MEIJI_MONCHO, frame: 31, place: { en: "right page, second row, fourth column from the right: のしびし", ja: "右頁、二段目、右から四列目「のしびし」" }, read: "2026-12-26", measured: true },
  measured: "The lozenge is about 319 pixels across and 265 high. A curved band about 38 pixels wide runs down each side of the opening. The short folds at the upper right and lower left turn back along straight edges. Their inner corners reach the centre line. The slanted ties at the top and foot have three panels apiece. The sides are made equal by a half turn. The longer side of each tie follows the sloping edge of the lozenge.",
  construction: {
    en: "Two folded noshi make a lozenge with an open middle. Each curved strip has two ends folded inwards. The shorter folds reach towards the centre line. A white line divides each pointed side panel in two. Three short bands tie the strips at the top and three more at the bottom.",
    ja: "折り返した熨斗を二つ合わせ、中央を空けた菱形にします。左右の曲がった帯は、二つの端を内側へ折り返します。短い折り返しは中央の線に向かって伸ばします。横のとがった部分を白い線で二つに分け、上と下をそれぞれ三本の短い帯で結びます。",
  },
  build: noshiBishiBuild,
});
