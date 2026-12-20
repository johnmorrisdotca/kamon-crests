// Crests of arms and tools: arrows and the arrow's nock, axes and sickles. The arrows are measured from the crest book of 1892
// (frame 29) and from public pictures of the crests; the sources are named beside each crest and in docs/provenance.md.
import { yariChigaiUchishimeBuild } from "./drawn/yari-chigai-uchishime.ts";
import { RING_GAP } from "../construct/builder.ts";
import { R } from "../construct/geo.ts";
import { READ, SHINSEN_MONCHO } from "./books.ts";

const READ_TODAY = "2026-11-25";
import { chigaiYaBuild, chigaiYaWholeBuild, narabiYaBuild, yahazuBuild } from "./drawn/arms.ts";
import { masakariBuild } from "./drawn/masakari.ts";
import { maruMasakariBuild } from "./drawn/maru-masakari.ts";
import { defineCrest } from "./util.ts";

export const chigaiYa = defineCrest({
  id: "chigai-ya",
  measured: "The crossed arrows of the 1892 crest book (frame 29, 違ひ矢), in units of half the crest's width, from the crossing: the arrows lean 50 degrees each way; the nock 98 up the shaft, the head's foot 73 down it, the shaft 4 wide; a vane out to 29 from the shaft's middle and from 9 to 83 up the shaft, its ends rising 0.54 outwards; two bands of three lines across each vane; the forked head two circles of 16 and 15 struck 8 apart, the leaf head a circle of 17 with a point 25 beyond its centre and a drop cut from it. The arrow whose nock is at the upper right passes over. The book draws in outline; its lines are the white lines here.",
  source: { ...SHINSEN_MONCHO, frame: 29, place: { en: "left page, first row, first column counted from the right: 違ひ矢 (measured, and drawn with compass and ruler)", ja: "左頁、一段目、右から一列目「違ひ矢」（寸法を測り、コンパスと定規で描いたもの）" }, read: READ },
  name: { en: "Crossed arrows", ja: "違い矢" },
  reading: "ちがいや",
  romaji: "chigai ya",
  frame: "none",
  motifs: [{ motif: "arrow", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["two arrows crossed", "arrows", "ya"],
  construction: {
    en: "Two whole arrows crossed below their middles, each 50 degrees from upright, the feathered ends up; the one whose nock is at the upper right passes over, a narrow white each side of it. An arrow is a ruled shaft with a vane each side: the space between the shaft's white, an outer line and two slanting ends, crossed by two bands of three white lines. The arrow in front ends in a forked head, the black between two circles; the one behind in a leaf-shaped head, a circle drawn to a point by two circles that touch it, with a drop cut from it.",
    ja: "二本の矢を、真ん中より下で交差させます。どちらも垂直から50度傾け、羽のある端を上にします。矢筈が右上にある矢を手前にし、その両側に細い白を残します。矢は、定規で引いた軸の両側に羽を一枚ずつつけた形です。羽は、軸のわきの白、外側の線、斜めの両端の線にはさまれた部分で、三本ずつの白い線を二か所に入れます。手前の矢の先は、二つの円にはさまれた二股の矢じり、奥の矢の先は、円に二つの円を外から当てて先をとがらせた木の葉形の矢じりで、しずく形の穴をあけます。",
  },
  build(c) {
    chigaiYaWholeBuild(c, "arrow", R);
  },
});

export const narabiYa = defineCrest({
  id: "narabi-ya",
  measured: "Measured from the book's cell 二本ならび矢, in units of half a shaft's length over the outer edges of its printed lines (the shaft 200 long, 276 pixels): each shaft 5.6 across between the lines of its hollow print, with a white line 3.2 wide each side; a vane 38.8 out at the shaft's middle, leaning out 0.072 for each unit up (0.047 to 0.102 in the four vanes); its top, its foot and its bands rising 0.54 outwards (0.47 on the left vanes, 0.65 on the right); two bands of three white lines 3.6 wide and 8.7 apart, the upper centred 22 above the middle and the lower 46 below; the shafts 44.2 either side of the middle. The print has no bindings or slit on the shaft. The book draws in outline; its lines are the white lines here, and the two arrows, a little uneven in the print, are drawn alike.",
  source: { ...SHINSEN_MONCHO, frame: 29, place: { en: "right page, fourth row, fourth column counted from the right: 二本ならび矢 (measured, and drawn with compass and ruler)", ja: "右頁、四段目、右から四列目「二本ならび矢」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  name: { en: "Arrows side by side", ja: "並び矢" },
  reading: "ならびや",
  romaji: "narabi ya",
  frame: "none",
  motifs: [{ motif: "arrow", count: 2, arrangement: "rows" }],
  families: [],
  aliases: ["parallel arrows", "two arrows", "二本並び矢"],
  construction: {
    en: "The feathered ends of two arrows, upright and side by side. Each is a ruled shaft with a white line each side and a vane beyond it: the vane's outer line leans out towards the top, and its top, its foot and its bands all rise outwards at one slope, a little over one in two, so the top is a notch and the foot a point. Three white lines cross each vane near each end.",
    ja: "二本の矢の羽の部分を、まっすぐ立てて横に並べます。矢は、定規で引いた軸の両側に白い線を残し、その外に羽をつけた形です。羽の外側の線は上へ行くほど外へ開きます。羽の上の端、下の端、白い線は、どれも外へ向かって同じ傾き（横1に対して縦0.54）で上がるので、上は切れ込み、下はとがった形になります。羽の上下の端の近くに白い線を三本ずつ入れます。",
  },
  build(c) {
    narabiYaBuild(c, "arrow", R);
  },
});

export const maruNiChigaiYa = defineCrest({
  id: "maru-ni-chigai-ya",
  measured: "Measured from the book's ringed cell 丸に違矢, in units of half a shaft's length over the outer edges of its printed lines (a shaft 200 long, 269 pixels, its ends 100 either side of the crossing, on the ring's inner line): each shaft 4 across between the lines of its hollow print, with a white line 3.2 wide each side; a vane 34.6 out at the crossing, leaning out 0.075 for each unit up; its top, its foot and its bands rising 0.7 outwards (0.5 on the one arrow, 0.85 on the other in the print, which is uneven); two bands of three white lines 3.7 wide and about 9 apart; a white line 3.2 wide where one arrow passes under; the shafts 46.7 degrees each side of upright (51.8 and 41.6 in the print). The ring is 0.164 of its outer radius, from the outer edge of its outer printed line to the inner edge of the inner one. The book draws in outline; its lines are the white lines here.",
  source: { ...SHINSEN_MONCHO, frame: 29, place: { en: "left page, second row, first column counted from the right: 丸に違矢 (measured, and drawn with compass and ruler)", ja: "左頁、二段目、右から一列目「丸に違矢」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  name: { en: "Crossed arrows in a circle", ja: "丸に違い矢" },
  reading: "まるにちがいや",
  romaji: "maru ni chigai ya",
  frame: "ring-medium",
  motifs: [{ motif: "arrow", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["crossed arrows in a ring", "ringed crossed arrows"],
  construction: {
    en: "The feathered ends of two arrows crossed on the centre inside a ring about a sixth of the radius thick, each about 47 degrees from upright; the one whose nock is at the upper right passes over, a white line each side of it. The ends of the shafts touch the ring's inner edge.",
    ja: "半径の約6分の1の太さの輪の中に、二本の矢の羽の部分を、中心で交差させて収めます。どちらも垂直から約47度傾け、矢筈が右上にある矢を手前にし、その両側に白い線を残します。軸の両端は輪の内側の縁に触れます。",
  },
  build(c) {
    const inner = c.ring("ring-medium", R, 0.164 * R);
    chigaiYaBuild(c, "arrow", inner);
  },
});

export const maruNiNarabiYa = defineCrest({
  id: "maru-ni-narabi-ya",
  measured: "Measured from the book's ringed pair 丸に二本矢, in units of half a shaft's length over the outer edges of its printed lines (the shaft 200 long, 227 pixels): each shaft 6.6 across between the lines of its hollow print with a white line 3.6 wide each side; a vane 38.2 out at the shaft's middle, leaning out 0.062 for each unit up; its top, its foot and its bands rising 0.475 outwards; two bands of three white lines 3.9 wide and about 8.5 apart; the shafts 43.6 either side of the middle. The ring is 0.134 of its outer radius, from the outer edge of its outer printed line to the inner edge of the inner one, and the corners of the vanes touch it, as printed; they stand on its inner edge here. The print's arrows sit a little to the left of the ring's centre and are uneven; they are drawn alike and centred.",
  source: { ...SHINSEN_MONCHO, frame: 29, place: { en: "left page, third row, first column counted from the right: 丸に二本矢 (measured, and drawn with compass and ruler)", ja: "左頁、三段目、右から一列目「丸に二本矢」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  name: { en: "Arrows side by side in a circle", ja: "丸に並び矢" },
  reading: "まるにならびや",
  romaji: "maru ni narabi ya",
  frame: "ring-medium",
  motifs: [{ motif: "arrow", count: 2, arrangement: "rows" }],
  families: [],
  aliases: ["parallel arrows in a circle", "two arrows in a ring", "丸に二本矢"],
  construction: {
    en: "The two arrows side by side inside a ring about a seventh of the radius thick, set so that the corners of the vanes touch the ring's inner edge.",
    ja: "半径の約7分の1の太さの輪の中に並び矢を収めます。羽の角が輪の内側の縁に触れるように置きます。",
  },
  build(c) {
    const inner = c.ring("ring-medium", R, 0.134 * R);
    narabiYaBuild(c, "arrow", inner, true);
  },
});

export const yahazu = defineCrest({
  id: "yahazu",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book has only 違ひ矢筈 (frame 29, left page, third row, third column), two crossed nocks, and no single nock. Its proportions were measured from present-day pictures (NOTICE.md), not from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳にあるのは、二つの矢筈を交差させた「違ひ矢筈」（29コマ、左頁、三段目、右から三列目）だけで、矢筈一つの図はありません。寸法は今の絵から測ったもので（NOTICE.md）、紋帳からではありません。",
  },
  measured: "The Wikimedia Commons picture Japanese crest Maru ni Yahazu, in units of its ring's outer radius: the sides 29.65 out at the middle, leaning out 0.098 for each unit up; the foot of the notch 52.9 up and the point 78.4 down, their lines rising 0.48 outwards. No picture of the nock with no ring was found, so this is the ringed crest's nock with its ring left out; the 1892 crest book (frame 29) has the same form three in a ring and two crossed.",
  name: { en: "Arrow nock", ja: "矢筈" },
  reading: "やはず",
  romaji: "yahazu",
  frame: "none",
  motifs: [{ motif: "arrow-nock", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["nock", "arrow notch", "arrow end"],
  construction: {
    en: "The end of an arrow that takes the bowstring, as six ruled lines: two sides that lean out towards the top, a notch cut into the top and a point at the foot, the notch's lines and the point's rising outwards at one slope.",
    ja: "弓の弦にかける矢の端を、六本の直線で描きます。左右の辺は上へ行くほど外へ開き、上には切れ込み、下にはとがった先を作ります。切れ込みの線と先の線は、外へ向かって同じ傾きで上がります。",
  },
  build(c) {
    yahazuBuild(c, "arrow-nock", R);
  },
});

export const maruNiYahazu = defineCrest({
  id: "maru-ni-yahazu",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book has only 違ひ矢筈 (frame 29, left page, third row, third column), two crossed nocks, and no nock in a ring. Its proportions were measured from present-day pictures (NOTICE.md), not from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳にあるのは、二つの矢筈を交差させた「違ひ矢筈」（29コマ、左頁、三段目、右から三列目）だけで、輪に入った矢筈の図はありません。寸法は今の絵から測ったもので（NOTICE.md）、紋帳からではありません。",
  },
  measured: "The Wikimedia Commons picture Japanese crest Maru ni Yahazu, in units of its ring's outer radius: the ring from 82 to 100, the nock on the ring's centre, its sides 29.65 out at the middle and leaning out 0.098 for each unit up, the notch's foot 52.9 up and the point 78.4 down, their lines rising 0.48 outwards. Here the nock's farthest corners stand a narrow white line from the ring; the ring and that white are the package's measured ones. Checked against the 1892 crest book (frame 29, 中輪に三つ矢はず), which has the same nock three in a ring.",
  name: { en: "Arrow nock in a circle", ja: "丸に矢筈" },
  reading: "まるにやはず",
  romaji: "maru ni yahazu",
  frame: "ring-medium",
  motifs: [{ motif: "arrow-nock", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["nock in a ring", "yahazu in a circle", "ringed arrow nock"],
  construction: {
    en: "The arrow's nock set on the centre of a ring about a tenth of the diameter thick, its upper corners and its point a narrow white line from the ring.",
    ja: "直径の約10分の1の太さの輪の真ん中に矢筈を置きます。上の角と下の先は、輪から細い白線一本分だけ離します。",
  },
  build(c) {
    const inner = c.ring("ring-medium");
    yahazuBuild(c, "arrow-nock", inner - RING_GAP, true);
  },
});

export const chigaiMasakari = defineCrest({
  id: "chigai-masakari",
  measured: "The crossed battle axes of the 1892 crest book (frame 30, right page, row 3, the cell at the page's left edge, 違ひまさかり), measured from a skeleton of the drawing's strokes in the drawing's own units, the pair about 200 across: each head's top arc a circle of 45, the blade's round 37, the notch under the stub of the handle 37, the arch both heads share over the crossing 66, each handle 12 across with round ends, the two handles crossing 8 below the middle. The book's two handles lean 45 and 40 degrees, its heads meet 5 off the page's middle and the heads differ a little, so the pair is the average of the two, as a mirror image. The saw-toothed line along each bevel has nine teeth (the book's has about nine to twelve), 2 each side of its line; the three strokes on a blade are two straight and one arc of 41. From the Wikimedia Commons picture of the ringed crest only the count (two axes) and the handles' half right angle were taken.",
  source: { ...SHINSEN_MONCHO, frame: 30, place: { en: "right page, third row, the cell at the page's left edge: 違ひまさかり (measured, and drawn with compass and ruler)", ja: "右頁、三段目の左はしの「ちがひまさかり」（寸法を測り、コンパスと定規で描いたもの）" }, read: READ_TODAY, measured: true },
  name: { en: "Crossed battle axes", ja: "違い鉞" },
  reading: "ちがいまさかり",
  romaji: "chigai masakari",
  frame: "none",
  motifs: [{ motif: "axe", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["crossed axes", "crossed battle axes", "chigai masakari", "違い鉞", "違鉞"],
  construction: {
    en: "Two battle axes, mirror images, their long handles crossed below and their heads up and out. A head is the ground between four circles and a ruled line: the round top of the bevel, the line of its back, the curve under the stub of the handle, the full round of the blade, and the arch both heads share over the crossing. A white saw-toothed line runs along the bevel and three white strokes lie along the blade. Each handle is 12 wide with round ends and runs at half a right angle; it goes under its own head with a white gap of 2, and at the crossing the rising handle lies over the falling one with the same gap. The left head is built first and the right one where it stands.",
    ja: "二本の鉞（まさかり）を左右対称に置き、長い柄を下で交差させ、頭を上と外に向けます。頭は、四つの円と一本の直線ではさんだ部分です。刃の上の丸み、背の線、柄の先の下のくぼみ、刃の丸み、そして二つの頭が交差の上で分け合う一つのアーチです。刃の上には白いぎざぎざの線、刃の面には白い線を三本入れます。柄は幅12で先が丸く、45度に傾けます。自分の頭の下では幅2の白いすき間を空け、交差のところでは、右上がりの柄を上にして、同じ幅のすき間を空けます。左の頭を先に作図し、右の頭はその場で作図します。",
  },
  build(c) {
    masakariBuild(c, "axe", R);
  },
});

export const maruNiChigaiMasakari = defineCrest({
  id: "maru-ni-chigai-masakari",
  measured: "The crossed battle axes in a ring of the 1892 crest book (frame 30, right page, row 4, the cell at the page's left edge, 丸にちがひまさかり), measured from a skeleton of the drawing's strokes in the cell's own units, the ring's inner circle 79: the top of each bevel a circle of 47, the blade's round 39, the lower outer curve 26, the arch both heads share over the crossing 62, the heads' back 49.5 out and their foot 10 down, the wavy line from the point of the blade to the foot in seven teeth, three strokes on the blade, each handle 8 wide leaning 42 degrees. The book's axes stand 3 left of the ring's middle and its two heads differ a little by hand; the left head is taken, set on the middle and mirrored. The ring is the package's medium ring. No Wikimedia Commons number was taken.",
  source: { ...SHINSEN_MONCHO, frame: 30, place: { en: "right page, fourth row, the cell at the page's left edge: 丸にちがひまさかり (measured, and drawn with compass and ruler)", ja: "右頁、四段目の左はしの「丸にちがひまさかり」（寸法を測り、コンパスと定規で描いたもの）" }, read: READ_TODAY, measured: true },
  name: { en: "Crossed battle axes in a circle", ja: "丸に違い鉞" },
  reading: "まるにちがいまさかり",
  romaji: "maru ni chigai masakari",
  frame: "ring-medium",
  motifs: [{ motif: "axe", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["crossed axes in a ring", "ringed crossed battle axes", "maru ni chigai masakari", "丸に違鉞"],
  construction: {
    en: "Two battle axes in a ring, mirror images, their long handles crossed below and their heads up and out. A head is the ground between four circles and three ruled lines: the round top of the bevel, the line of its back, the blade's round, the lower outer curve, the line of its foot, the line of its inner side and the arch both heads share over the crossing. A white wavy line runs from the point of the blade to the foot of the head, and three white strokes lie on the blade. A handle is 8 wide with square ends, leaning 42 degrees; under its own head it leaves a white gap of 2, and at the crossing the rising handle lies over the falling one with the same gap. The left head is built first and the right where it stands; the ring is the medium ring, with a thin white line between it and the axes.",
    ja: "二本の鉞（まさかり）を輪の中に左右対称に置き、長い柄を下で交差させ、頭を上と外に向けます。頭は、四つの円と三本の直線ではさんだ部分です。刃の上の丸み、背の線、刃の丸み、下の外側の曲線、足の線、内側の線、そして二つの頭が交差の上で分け合う一つのアーチです。刃の先から頭の足まで白い波線を一本引き、刃の面には白い線を三本入れます。柄は幅8で先が四角く、42度に傾けます。自分の頭の下では幅2の白いすき間を空け、交差のところでは、右上がりの柄を上にして、同じ幅のすき間を空けます。左の頭を先に作図し、右の頭はその場で作図します。輪は中くらいの太さで、鉞との間に細い白線一本分のすき間を空けます。",
  },
  build(c) {
    const inner = c.ring("ring-medium");
    maruMasakariBuild(c, "axe", inner - RING_GAP);
  },
});

export const yariChigaiUchishime = defineCrest({
  id: "yari-chigai-uchishime",
  name: { en: "Crossed spears", ja: "槍違い打ち締め" },
  reading: "やりちがいうちしめ",
  romaji: "yari chigai uchishime",
  frame: "none",
  motifs: [{ motif: "spear", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["やりちがひ打メ", "やりちがひ釘〆", "遣り違い釘締め", "crossed lance", "crossed nail pincers", "yari uchishime"],
  note: {
    en: "Two mirrored spear forms cross. Two strips of the rear shaft show through the open slot.",
    ja: "巻きのある槍を左右対称に置きます。手前の細長いすき間に奥の柄が二筋見えます。",
  },
  construction: {
    en: "One member crosses its mirror. A ring with a narrow mouth makes the curl, and a round eye sits beside it. Two straight legs taper to rounded ends, either side of a long slot with a round crown. Where the parts cross, a white line parts the front from the back, and the rear member's two legs show through the front one's slot.",
    ja: "片方の形を、左右を入れ替えた同じ形と交差させます。口の開いた輪が巻きになり、そのそばに丸い穴をあけます。二本のまっすぐな脚は先へ細まり、先は丸く、間に頭の丸い長いすき間があります。交わるところで手前と後ろを白く分け、手前のすき間から奥の二本の脚をのぞかせます。",
  },
  measured: "Frame 27, in crop pixels; every size is taken to the centre of the printed outline, with circles and lines fitted to it. The two printed members differ: the rear head sits about 13 pixels higher than the mirror image of the front one, its legs end up to 11 pixels further out, and its mouth opens about 49 degrees above the horizontal against 22. Adopted: one profile, the mean of the front member and the mirrored rear one, mirrored about the vertical axis (rule 16), so each drawn member lies about half those amounts from its print. The curl is a circle of radius 32.4 with a round opening of radius 18.2 set 4.6 toward the mouth, a slot 5.5 wide at 35.5 degrees. The eye has radius 4.5. The legs are straight, about 16 and 19 pixels wide below the head and 10 and 12 at their rounded ends. The slot's crown is a circle of radius 20.7 eased into the leg, the shoulder one of radius 39 and the flank one of radius 31, each touching its leg line. Not drawn: the narrow band the print leaves between the rear member's opening and the front leg, which has no counterpart on the other side. One crop pixel is 0.62 page units.",
  source: { ...SHINSEN_MONCHO, frame: 27, place: { en: "right page, fourth row, first column from the right: やりちがひ打メ", ja: "右頁、四段目、右から一列目「やりちがひ打メ」" }, read: "2026-12-21", measured: true },
  build: yariChigaiUchishimeBuild,
});
