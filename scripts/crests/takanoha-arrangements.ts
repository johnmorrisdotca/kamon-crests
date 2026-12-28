import { RING_GAP } from "../construct/builder.ts";
import { R } from "../construct/geo.ts";
import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { maruNiItsutsuTakanohaBuild } from "./drawn/maru-ni-itsutsu-takanoha.ts";
import { mutsuTakanohaBuild } from "./drawn/mutsu-takanoha.ts";
import { bookUprightTakanohaBuild, radialHawkFeathersBuild, threeCrossedHawkFeathersBuild } from "./drawn/takanoha.ts";
import { defineCrest } from "./util.ts";

export const yatsuTakanoha = defineCrest({
  id: "yatsu-takanoha",
  name: { en: "Eight hawk feathers", ja: "八つ鷹の羽" },
  reading: "やつたかのは",
  romaji: "yatsu taka no ha",
  frame: "none",
  motifs: [{ motif: "hawk-feather", count: 8, arrangement: "radial" }],
  families: [],
  aliases: ["八ッたかの羽"],
  construction: {
    en: "Eight hawk feathers grow from a small round middle, an eighth of a turn apart, their tips on the outer circle. The four on the upright and level lines lie in front; the four between them lie behind and show between them. A feather has a flat arc at the tip and two ruled sides that turn in towards the round middle. Its shaft is two white lines, and three bars of two white chevrons cross it, their points on the shaft and their arms rising towards the tip. A white line parts each feather from its neighbours and from the round middle.",
    ja: "小さな丸い中心から、八枚の鷹の羽を8分の1回転ずつ向きを変えて放射状に置き、羽先を外周にそろえます。縦と横の線の上の四枚を手前にします。その間の四枚は後ろに置き、手前の羽の間からのぞかせます。羽は、羽先の平たい弧と、定規で引いた二本の辺でできます。辺は、丸い中心に近づくところで内側へ寄せます。羽軸は二本の白線で表します。斑は三か所で、それぞれ二本の白い山形を、頂点を羽軸の上に置き、腕を羽先のほうへ上げて入れます。隣の羽との間と、丸い中心との間には、細い白線を残します。",
  },
  measured: "Measured from 八ッたかの羽 in frame 21 of the 1892 crest book (right page, first row, third column from the right), at the frame's full size. The book prints the crest in outline; each of its lines is drawn here as a white line in black feathers, of the package's hair weight, 1.6 on the page. The unit is a hundredth of the feathers' reach from the middle, 1.47 pixels of the frame. The numbers are read from the top feather. It is 44 wide from its tip down to about 55 from the middle, and from there narrows towards the round middle, to about 33 wide at 32 from the middle: its sides are drawn parallel, 22 from the shaft, down to 55, and then ruled in to 11 from the shaft at 12 from the middle, inside the round middle. Its tip is a flat arc of radius 26, which meets the sides at a small corner, where the book rounds the corner a little. The shaft is two lines 4 apart. Three bars of two chevrons cross it, their points on the shaft 20 and 27, 43 and 50, and 71 and 78 from the middle, their arms rising 0.55 towards the tip for each unit out. The round middle is 14 in radius, drawn black with a white line round it. The eight feathers are drawn alike, an eighth of a turn apart. In the book the four on the upright and level lines show both their sides down to about 30 from the middle, and the four between them are covered at their sides: so those four are drawn in front and the other four behind. Because the feathers narrow, the four in front stand clear of one another down to the round middle, and the four behind show between them from about 15 out. Near the middle the book's ink runs together and its lines cannot be told apart; there every feather is drawn to the white line round the round middle.",
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "right page, first row, third column from the right: 八ッたかの羽", ja: "右頁、一段目、右から三列目「八ッたかの羽」" }, read: "2026-12-06", measured: true },
  build(c) {
    radialHawkFeathersBuild(c, R, 8);
  },
});

export const sanmaiChigaiTakanoha = defineCrest({
  id: "sanmai-chigai-takanoha",
  name: { en: "Three crossed hawk feathers", ja: "三枚違い鷹の羽" },
  reading: "さんまいちがいたかのは",
  romaji: "sanmai chigai takanoha",
  frame: "none",
  motifs: [{ motif: "hawk-feather", count: 3, arrangement: "crossed" }],
  families: [],
  aliases: ["三枚ちがひ鷹"],
  construction: {
    en: "One feather stands upright in front of two that cross behind it at its middle, each 28 degrees from level, tips up; of those two, the one whose tip is at the upper right lies over the other. A feather is two ruled sides and two arcs that are nearly half circles. Its shaft is two white lines, and on the two feathers behind it comes out past the quill end as a short bar. Two bars of three white chevrons cross each feather, their points on the shaft and their arms rising towards the tip. The quill end's arc is struck twice more inside the feather, as two white arcs of down. A white line parts each feather from the one over it.",
    ja: "真ん中で交差する二枚の羽の前に、一枚の羽を立てます。後ろの二枚は、水平から28度ずつ傾けて先を上に向け、先が右上を向く羽を上に重ねます。羽は、定規で引いた二本の辺と、半円に近い二つの弧でできます。羽軸は二本の白線で表し、後ろの二枚では根元の外へ短い棒となって出ます。斑は二か所で、それぞれ三本の白い山形を、頂点を羽軸の上に置き、腕を羽先のほうへ上げて入れます。根元の弧を羽の内側にあと二回描き、その二本の弧を綿毛として白く抜きます。重なるところには、細い白線を残します。",
  },
  measured: "Measured from 三枚ちがひ鷹 in frame 21 of the 1892 crest book (right page, first row, fourth column from the right), at the frame's full size. The book prints the crest in outline; each of its lines is drawn here as a white line in black feathers, of the package's hair weight, 1.6 on the page. The unit is a hundredth of half the upright feather's length, 1.52 pixels of the frame. The numbers are read from the upright feather, the only one in full view: 72 wide with straight sides, half its width drawn 36, and each end an arc of radius 38, nearly a half circle. The quill end's arc is struck twice more inside the feather, 8 apart, as two white lines of down that stop a tenth short of the sides. The shaft is two lines 9 apart from end to end. Two bars of three chevrons cross it, their points on the shaft 40, 48 and 55 above the middle and 27, 35 and 43 below it, their arms rising 0.6 towards the tip for each unit out. The two feathers behind cross at the same middle; what shows of them agrees with the upright feather, so they are drawn as the same feather. Their shafts lie 25 to 29 degrees from level in the book: drawn 28, both alike. Their shafts run 10 past their quill ends as bars, to 110 from the middle, the crest's farthest reach; the upright feather's shaft ends with the feather. Beside the upright feather, where the two overlap, the chevrons of the one whose tip is at the upper right run on across the other and the other's stop at its edge, so that one is drawn over the other.",
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "right page, first row, fourth column from the right: 三枚ちがひ鷹", ja: "右頁、一段目、右から四列目「三枚ちがひ鷹」" }, read: "2026-12-06", measured: true },
  build(c) {
    threeCrossedHawkFeathersBuild(c, R);
  },
});

export const maruNiSanmaiTakanoha = defineCrest({
  id: "maru-ni-sanmai-takanoha",
  name: { en: "Three hawk feathers in a circle", ja: "丸に三枚鷹の羽" },
  reading: "まるにさんまいたかのは",
  romaji: "maru ni sanmai takanoha",
  frame: "ring-medium",
  motifs: [{ motif: "hawk-feather", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["丸に三枚たか"],
  construction: {
    en: "Three short hawk feathers grow from a small round middle inside a ring about a tenth of the diameter thick, a third of a turn apart, the first upright. A feather is two ruled sides and two half circles of its own width, its foot resting on the round middle. Its shaft is two white lines, and three bars of two, three and two white chevrons cross it, their points on the shaft and their arms rising towards the tip. The round middle has a white dot at its centre, and a white line parts it from the feathers.",
    ja: "直径の約10分の1の太さの輪の内側に、小さな丸い中心から短い鷹の羽を三枚、3分の1回転ずつ向きを変えて置き、一枚目をまっすぐ上に立てます。羽は、定規で引いた二本の辺と、羽と同じ幅の半円二つでできます。羽の根元は丸い中心に接します。羽軸は二本の白線で表します。斑は三か所で、二本、三本、二本の白い山形を、頂点を羽軸の上に置き、腕を羽先のほうへ上げて入れます。丸い中心の真ん中に白い点を置き、羽との間に細い白線を残します。",
  },
  measured: "Measured from 丸に三枚たか in frame 21 of the 1892 crest book (right page, second row, third column from the right), at the frame's full size. The book prints the crest in outline; each of its lines is drawn here as a white line in black feathers, 1.26 wide on the page: the package's hair weight, 1.6, at the size the feathers have inside the ring. The unit is a hundredth of the feathers' reach from the middle, 1.24 pixels of the frame; the book's ring is 125 in its outer radius and 104 in its inner. The numbers are read from the top feather. It is short and round, 58 wide: half its width is drawn 29 and each end a half circle of that radius, the tip's about a point 71 from the middle and the foot's about a point 44 from it, so the foot rests on the round middle. The book's feather is a little narrower at the foot than at the tip; it is drawn the same at both. The shaft is two lines 5 apart from the round middle to the tip. Three bars cross it, of two, three and two chevrons, their points on the shaft 21 and 29, 46, 55 and 64, and 80 and 88 from the middle, their arms rising 0.5 towards the tip for each unit out. The round middle is 14.5 in radius; the book draws it as a circle with a dot, drawn here black with a white dot of radius 3.5 and a white line round it. The three feathers are drawn alike, a third of a turn apart, the first upright. The ring is the package's, much heavier than the thin ring the book draws; the tips stand the package's usual white line inside it, a little nearer the ring than the book's.",
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "right page, second row, third column from the right: 丸に三枚たか", ja: "右頁、二段目、右から三列目「丸に三枚たか」" }, read: "2026-12-06", measured: true },
  build(c) {
    radialHawkFeathersBuild(c, c.ring("ring-medium") - RING_GAP, 3);
  },
});

export const sanbonNarabiTakanoha = defineCrest({
  id: "sanbon-narabi-takanoha",
  name: { en: "Three hawk feathers side by side", ja: "三本並び鷹の羽" },
  reading: "さんぼんならびたかのは",
  romaji: "sanbon narabi taka no ha",
  frame: "none",
  motifs: [{ motif: "hawk-feather", count: 3, arrangement: "rows" }],
  families: [],
  aliases: ["三本ならび鷹", "three upright hawk feathers"],
  construction: {
    en: "Three long hawk feathers stand upright side by side, tips up, a narrow white apart. Each is two ruled sides and two arcs that are nearly half circles. Its shaft is two white lines, and comes out past the quill end as a short bar. Two bars of three shallow white chevrons cross it, their points on the shaft and their arms rising towards the tip. The quill end's arc is struck twice more inside the feather, as two white arcs of down.",
    ja: "長い鷹の羽を三枚、先を上にして細い白をあけて並べて立てます。羽は、定規で引いた二本の辺と、半円に近い二つの弧でできます。羽軸は二本の白線で表し、根元の外へ短い棒となって出ます。斑は二か所で、それぞれ三本の浅めの白い山形を、頂点を羽軸の上に置き、腕を羽先のほうへ上げて入れます。根元の弧を羽の内側にあと二回描き、その二本の弧を綿毛として白く抜きます。",
  },
  measured: "Measured from 三本ならび鷹 in frame 21 of the 1892 crest book (right page, third row, third column from the right), at the frame's full size. The book prints the crest in outline; each of its lines is drawn here as a white line in black feathers, of the package's hair weight, 1.6 on the page. The unit is 1.5 pixels of the frame. The book's three feathers are 54 to 58 wide and stand 63 and 65 apart; they are drawn alike, 57 wide and 64 apart, which leaves 7 between neighbours. Each is 152 long from tip to quill end, and its shaft runs 7 past the quill end as a bar. The tip is an arc of radius 29 and the quill end an arc of radius 30, both nearly half circles; the book's quill end comes a little more to a point. The quill end's arc is struck twice more inside the feather, 6 apart, as two white lines of down that stop a tenth short of the sides. The shaft is two lines 5 apart. Two bars of three chevrons cross the feather, their points on the shaft 7 apart: 35.5, 42.5 and 49.5 above the feather's middle and 12.5, 19.5 and 26.5 below it, their arms rising 0.62 towards the tip for each unit out.",
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "right page, third row, third column from the right: 三本ならび鷹", ja: "右頁、三段目、右から三列目「三本ならび鷹」" }, read: "2026-12-06", measured: true },
  build(c) {
    bookUprightTakanohaBuild(c, R, 3);
  },
});

export const mutsuTakanoha = defineCrest({
  id: "mutsu-takanoha",
  name: { en: "Six hawk feathers", ja: "六つ鷹の羽" },
  reading: "むつたかのは",
  romaji: "mutsu taka no ha",
  frame: "none",
  motifs: [{ motif: "hawk-feather", count: 6, arrangement: "radial" }],
  families: [],
  aliases: ["六ツたかの羽"],
  source: { ...MEIJI_MONCHO, frame: 25, place: { en: "left page, first row, fourth column from the right: 六ツたかの羽", ja: "左頁、一段目、右から四列目「六ツたかの羽」" }, read: "2026-12-26", measured: true },
  measured: "The six tips stand about 155 to 171 pixels from the middle, roughly 1.65 pixels per unit on a reach of 100. The outline is ink, with the shaft and bar lines left white. The broadest part is 52 to 59 wide, drawn 56 wide at 60 from the middle, with bowed sides and a rounded tip. The six feathers are alike, 60 degrees apart, the upper one upright. The three sets of three chevrons start at 19, 45 and 72 along the shaft, 6 apart. The lowest set curves on circles of radius 60.2 and the others rise 0.56 for each unit out. The middle is a disc of radius 14 with a white dot of radius 2.5.",
  construction: {
    en: "Six rounded hawk feathers spread out from a small round centre with a white dot. Each feather narrows towards the centre. Two white lines mark the shaft and three sets of three white chevrons point towards the centre.",
    ja: "白い点のある小さな丸い中心から、先の丸い鷹の羽を六枚、放射状に広げます。羽は中心に向かって細くなります。羽軸を二本の白線で表し、中心に向かってとがる白い山形を三本ずつ三か所に入れます。",
  },
  build: mutsuTakanohaBuild,
});

export const maruNiItsutsuTakanoha = defineCrest({
  id: "maru-ni-itsutsu-takanoha",
  name: { en: "Five hawk feathers in a circle", ja: "丸に五つ鷹の羽" },
  reading: "まるにいつつたかのは",
  romaji: "maru ni itsutsu takanoha",
  frame: "ring-medium",
  motifs: [{ motif: "hawk-feather", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["丸に五ツ鷹"],
  source: { ...MEIJI_MONCHO, frame: 25, place: { en: "left page, second row, fifth column from the right: 丸に五ツ鷹", ja: "左頁、二段目、右から五列目「丸に五ツ鷹」" }, read: "2026-12-26", measured: true },
  measured: "The ring has radii of about 153 and 130 print pixels. The five feather tips touch the inner line in print. The medium ring leaves 3.5 units of white inside it and the tips reach 75.7 on the page. At 100 to the tips, the feathers are 55 to 61 wide, made alike at 58, broadest from 57 to 72 along the shaft, narrowing to 20 wide at 20. They are turned by equal fifths with one upright. The two shaft lines are 6 apart. The three groups of three lines run from 22, 47 and 73, spaced 7 apart, rising 0.52 for each unit out. The small disc is 17 in radius with a white dot of radius 3.5. The printed outlines are read as solid feathers with white lines.",
  construction: {
    en: "Five short hawk feathers spread from a round centre with a white dot. Each has a pair of white lines along its shaft and three groups of three angled lines across it. A medium ring surrounds them.",
    ja: "白い点のある丸い中心から、短い鷹の羽を五枚広げます。羽軸には白い線を二本通し、斜めの白い筋を三本ずつ三か所に入れます。まわりを中輪で囲みます。",
  },
  build: maruNiItsutsuTakanohaBuild,
});
