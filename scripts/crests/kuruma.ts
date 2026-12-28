import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { nanatsuWariGenjiGurumaBuild } from "./drawn/nanatsu-wari-genji-guruma.ts";
import { hanaGurumaBuild, kazagurumaBuild, kinoshitaGurumaBuild, mitsuWariGenjiGurumaBuild, mutsuWariGenjiGurumaBuild } from "./drawn/kuruma.ts";
import { defineCrest } from "./util.ts";

export const mitsuWariGenjiGuruma = defineCrest({
  id: "mitsu-wari-genji-guruma",
  name: { en: "Three-part Genji wheel", ja: "三つ割り源氏車" },
  reading: "みつわりげんじぐるま",
  romaji: "mitsu wari genji guruma",
  frame: "none",
  motifs: [{ motif: "wheel", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三つ割源氏車", "三ッワリ源氏車"],
  construction: {
    en: "Place three cart-wheel hubs around one circle. Each wheel turns a third of the way around the layout and is cut back at its neighbour's outer edge.",
    ja: "一つの円周に車輪の轂を三つ置きます。車輪を3分の1回転ずつ並べ、隣の車輪の外縁で切りそろえます。",
  },
  measured: "The surviving hubs lie roughly 154 from the centre of the plate's circle, whose radius is about 156. From each hub the arcs dividing the spokes, felloes and rim lie about 75, 104 and 155 out. The drawing regularizes the three turns to 120 degrees.",
  source: { ...SHINSEN_MONCHO, frame: 27, place: { en: "right page, first row, third column from the right: 三ッワリ源氏車", ja: "右頁、一段目、右から三列目「三ッワリ源氏車」" }, read: "2026-11-26", measured: true },
  build: mitsuWariGenjiGurumaBuild,
});

export const mutsuWariGenjiGuruma = defineCrest({
  id: "mutsu-wari-genji-guruma",
  name: { en: "Six-part Genji wheel", ja: "六つ割り源氏車" },
  reading: "むつわりげんじぐるま",
  romaji: "mutsu wari genji guruma",
  frame: "none",
  motifs: [{ motif: "wheel", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["六つ割源氏車", "六ッワリ源氏車"],
  construction: {
    en: "Divide the tyre into six pieces and set six felloe blocks inside it. Between each two blocks a tongue of the tyre reaches down to their inner circle, so that the joint between tyre and felloes is stepped; each join of the tyre stands over the middle of a block. Six widening spokes lead out from the hub.",
    ja: "外輪を六つに分け、その内側に輪木を六つ置きます。輪木と輪木の間には、外輪の一部を輪木の内側の円まで下ろして、外輪と輪木の継ぎ目を段にします。外輪の継ぎ目は、それぞれ輪木の真ん中の外に来ます。轂から外に向けて、幅の広がる輻を六本引きます。",
  },
  measured: "From the cell, the outside circle is about 154 in radius, the felloe blocks end at 128, their inner circle is 96 and the hub is 21. The layout uses 96, 77, 60 and 12, with openings 14 wide between the blocks and equally spaced joins; the 1891 book's cell draws the same stepped joint.",
  source: { ...SHINSEN_MONCHO, frame: 27, place: { en: "right page, second row, second column from the right: 六ッワリ源氏車", ja: "右頁、二段目、右から二列目「六ッワリ源氏車」" }, read: "2026-11-26", measured: true },
  build: mutsuWariGenjiGurumaBuild,
});

export const kazaguruma = defineCrest({
  id: "kazaguruma",
  name: { en: "Pinwheel", ja: "風車" },
  reading: "かざぐるま",
  romaji: "kazaguruma",
  frame: "none",
  motifs: [{ motif: "wheel", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["windmill", "かざぐるま"],
  construction: {
    en: "Eight fine spokes lead from the hub to a narrow rim. Outside it eight square vanes meet the same axes at their corners.",
    ja: "轂から細いふちに八本の細い輻を渡します。その外側に八枚の正方形の羽根を置き、各羽根の角を輻と同じ軸に合わせます。",
  },
  measured: "The points of the blades are about 156 from the centre in the printed cell. The wheel rim is 68, the hub is 17, the blade centres are 111 from the centre and their half diagonals are 43. The layout uses 96, 42, 10, 69 and 27.",
  source: { ...SHINSEN_MONCHO, frame: 27, place: { en: "right page, second row, third column from the right: かざぐるま", ja: "右頁、二段目、右から三列目「かざぐるま」" }, read: "2026-11-26", measured: true },
  build: kazagurumaBuild,
});

export const kinoshitaGuruma = defineCrest({
  id: "kinoshita-guruma",
  name: { en: "Kinoshita wheel", ja: "木下車" },
  reading: "きのしたぐるま",
  romaji: "kinoshita guruma",
  frame: "none",
  motifs: [{ motif: "wheel", count: 1, arrangement: "single" }, { motif: "tomoe", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["木下ぐるま"],
  construction: {
    en: "Strike a narrow outer rim and the ring of the hub. Rule twelve spokes between them. Lay three curled tomoe inside the hub, a third of a turn apart.",
    ja: "細い外輪と軸を囲む輪を打ちます。その間に輻を十二本引き、軸を囲む輪の中に巴を三つ、等間隔に置きます。",
  },
  measured: "Twelve long spokes join the outer edge to the ring around the hub. The uneven printed spokes are set at equal turns. In the hub alone, the upper comma head is about 36 in hundredths of its field radius and its centre is about 16 right and 44 up. Turn the rim contact about 25 degrees clockwise from upright. Set the three rounded heads and their pointed paper sweeps at equal thirds.",
  source: { ...SHINSEN_MONCHO, frame: 27, place: { en: "right page, third row, second column from the right: 木下車, with きのした gloss", ja: "右頁、三段目、右から二列目「木下車」（「きのした」の傍訓）" }, read: "2026-11-29", measured: true },
  build: kinoshitaGurumaBuild,
});

export const hanaGuruma = defineCrest({
  id: "hana-guruma",
  name: { en: "Overlapping flower-rimmed wheels", ja: "花車" },
  reading: "はなぐるま",
  romaji: "hana guruma",
  frame: "none",
  motifs: [{ motif: "wheel", count: 2, arrangement: "stacked" }],
  families: [],
  aliases: ["花ぐるま"],
  construction: {
    en: "Build each wheel from a hub, eight spokes and a segmented rim whose outside edge is scalloped. Place a second wheel above and beside the first, with its lower face hidden behind the front wheel.",
    ja: "軸と八本の輻を引き、外側を花弁のように波打たせた輪を作ります。二つ目の車を斜め上に置き、下側を手前の車で隠します。",
  },
  measured: "Two similar wheels overlap on an upward diagonal. The front wheel shows a complete rim and spoke group. Only the upper and right rim and some joins of the back wheel remain visible.",
  source: { ...SHINSEN_MONCHO, frame: 27, place: { en: "right page, third row, third column from the right: 花ぐるま", ja: "右頁、三段目、右から三列目「花ぐるま」" }, read: "2026-11-27", measured: true },
  build: hanaGurumaBuild,
});

export const nanatsuWariGenjiGuruma = defineCrest({
  id: "nanatsu-wari-genji-guruma",
  name: { en: "Seven-part Genji wheel", ja: "七つ割り源氏車" },
  reading: "ななつわりげんじぐるま",
  romaji: "nanatsu wari genji guruma",
  frame: "none",
  motifs: [{ motif: "wheel", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["七ツ割源氏車"],
  source: { ...MEIJI_MONCHO, frame: 32, place: { en: "right page, first row, second column from the right: 七ツ割源氏車", ja: "右頁、一段目、右から二列目「七ツ割源氏車」" }, read: "2026-12-26", measured: true },
  measured: "In the print the rim is about 171 pixels in radius, the outer and inner edges of the seven felloes about 123 and 94, and the hub about 20 across the radius and 25 high from its centre. On the 96 layout the radii are 96, 69, 53 and 13. The uneven spokes and felloe gaps are set to 19 and 17 degrees respectively. All seven places are spaced by a seventh of a turn. The rim joins are single white lines and the two lines at each felloe gap bound the white space between the blocks. The central mark is left out.",
  construction: {
    en: "Seven spokes widen from a round hub to seven curved blocks. A broad rim runs round them, with one joint above the middle of each block. The top spoke points straight up.",
    ja: "丸い轂から七本の輻が外へ向かって広がり、七つの弧形の輪木につながります。まわりを幅広い外輪が囲み、輪木の一つ一つの真ん中に外輪の継ぎ目が来ます。上の輻はまっすぐ上を向きます。",
  },
  build: nanatsuWariGenjiGurumaBuild,
});
