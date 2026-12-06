import { mitsuyoseMatsubaBuild } from "./drawn/mitsuyose-matsuba.ts";
import { mitsuMatsubaBuild } from "./drawn/matsu-curled.ts";
import { mitsuMatsubaMatsukasaBuild } from "./drawn/matsu-cone-scroll.ts";
import { matsubaGurumaBuild } from "./drawn/matsuba-guruma.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const mitsuMatsuba = defineCrest({
  id: "mitsu-matsuba",
  name: { en: "Three curved pine needles", ja: "三つ松葉" },
  reading: "みつまつば",
  romaji: "mitsu matsuba",
  frame: "none",
  motifs: [{ motif: "pine", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッまつば"],
  construction: { en: "Three long curved needles with flared ends turn about the same centre.", ja: "付け根が広がった、長く曲がる松葉を三本、同じ中心のまわりに回します。" },
  measured: "Each hooked foot joins one outer sweep and one inner sweep. The three sweeps leave the central field clear.",
  source: { ...SHINSEN_MONCHO, frame: 31, place: { en: "right page, first row, second column from the right: 三ッまつば", ja: "右頁、一段目、右から二列目「三ッまつば」" }, read: "2026-11-26", measured: true },
  build(c) {
    mitsuMatsubaBuild(c);
  },
});

export const mitsuMatsubaMatsukasa = defineCrest({
  id: "mitsu-matsuba-matsukasa",
  name: { en: "Three pine needles and cones", ja: "三つ松葉松笠" },
  reading: "みつまつばまつかさ",
  romaji: "mitsu matsuba matsukasa",
  frame: "none",
  motifs: [{ motif: "pine", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッ松葉まつかさ"],
  construction: { en: "Three scaled pine cones share a small joint. Pairs of curved needles turn around them and meet the circular boundary.", ja: "うろこのある松笠三つを小さな節でつなぎます。曲がった松葉を二本ずつまわりに回し、円周につなぎます。" },
  measured: "The book cell gives the cone widths, paired needle sweeps and continuous round silhouette. The three cone-and-needle units repeat at equal angles.",
  source: { ...SHINSEN_MONCHO, frame: 31, place: { en: "right page, fourth row, first column from the right: 三ッ松葉まつかさ", ja: "右頁、四段目、右から一列目「三ッ松葉まつかさ」" }, read: "2026-11-27", measured: true },
  build: mitsuMatsubaMatsukasaBuild,
});

export const mitsuyoseMatsuba = defineCrest({
  id: "mitsuyose-matsuba",
  name: { en: "Three clustered pine needles", ja: "三つ寄せ松葉" },
  reading: "みつよせまつば",
  romaji: "mitsu yose matsuba",
  frame: "none",
  motifs: [{ motif: "pine", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッよせ松葉"],
  construction: {
    en: "Three round loops are set a third of a turn apart, with their outer bands meeting at the shoulders. Three smaller open feet meet near the centre, with pointed flares and a notch in the heel.",
    ja: "丸い松葉を三分の一回転ずつ並べ、外側の帯を肩でつなぎます。中心近くに先が尖った白抜きの付け根を三つ寄せ、それぞれのかかとに切れ込みを入れます。",
  },
  measured: "Frame 31 R2 C4 gives the three open loops with flared feet. Their outer circles have radius 46 at a distance of 47 from the middle on the 200-unit page. The band is 4.5 units at the crown. The openings narrow towards three matching hooked feet. The three repetitions are exact turns.",
  source: { ...SHINSEN_MONCHO, frame: 31, place: { en: "right page, second row, fourth column from the right: 三ッよせ松葉", ja: "右頁、二段目、右から四列目「三ッよせ松葉」" }, read: "2026-11-29", measured: true },
  build: mitsuyoseMatsubaBuild,
});

export const matsubaGuruma = defineCrest({
  id: "matsuba-guruma",
  name: { en: "Pine-needle wheel", ja: "松葉車" },
  reading: "まつばぐるま",
  romaji: "matsuba guruma",
  frame: "none",
  motifs: [{ motif: "pine", count: 6, arrangement: "radial" }],
  families: [],
  aliases: ["松葉くるま"],
  construction: {
    en: "Six pairs of pine needles stand round a six-lobed flower, one pair on each notch between the lobes. In each pair a straight needle lies on the radius: its sides are ruled from points 4.25 either side of the radius, 26 out, to the layout circle at 96, and where they close in it goes on as one line 2.5 wide to the circle. A bent needle leaves the flower on the straight needle's left and runs up at 30 degrees left of upright to a knee 22 left of the radius and 54.5 up (the middle of its outer line). There it turns, crosses the straight needle and ends on a circle of 91, 7 degrees right of the radius. Its sides are ruled lines: its lower part is 4.75 wide between the middles of its lines, and its upper part narrows to its outer line alone. The paper between the two needles is left white; where the bent needle crosses the straight one their ink runs together, as the print's lines cross. The flower is six circles of 13 about points 14.5 out on the sixths between the needles, round a small disc of 4; in each lobe a petal, the space between two circles of 19 through points 1 and 23.5 out on its axis, is outlined by a white line 2.5 wide. One pair and the lobe clockwise of it are drawn, then stepped round six times, clockwise.",
    ja: "六つの丸いふくらみがある花のまわりに、松葉が六組並び、ふくらみとふくらみの間のくぼみごとに一組が立ちます。どの組にも、半径の上にまっすぐな松葉が一本あります。その両側の線は、中心から26のところにある、半径の左右4.25はなれた点から、半径96の外の円まで定規で引きます。両側の線が近づいて重なったところからは、幅2.5の一本の線として外の円までのびます。もう一本の曲がった松葉は、まっすぐな松葉の左側で花から出て、真上から左へ30度かたむいて上がり、半径から左へ22、上へ54.5のところ（外側の線の真ん中）で曲がります。そこで向きを変えて、まっすぐな松葉と交わり、半径91の円の上、半径から右へ7度のところで終わります。両側の線は定規で引いた直線です。下の部分は、二本の線の真ん中どうしの間隔が4.75で、上の部分はだんだん細くなり、最後は外側の線だけになります。二本の松葉の間の紙は白く残します。二本の松葉が交わるところは、本の線が交わるのと同じように、黒がひとつにつながります。花は、半径13の円六つと、真ん中の半径4の小さな円でできています。六つの円は、松葉と松葉のちょうど間の向きに、中心から14.5はなれた点を中心にして置きます。どのふくらみにも花びらが一枚あります。花びらは、軸の上で中心から1と23.5のところを通る半径19の二つの円にはさまれた形で、幅2.5の白い線でふちどります。一組の松葉と、その時計回りのとなりのふくらみを作図し、時計回りに六回まわして並べます。",
  },
  measured:
    "From the cell, in its pixels (1.833 to a unit, the ends of the straight needles on the layout circle; the centre fitted to the flower's outline and the meeting of its petals). The crest is larger than its cell: the top and bottom straight needles run into the cell's frame lines. What was read as the intent: six equal pairs on exact sixths, each pair standing on a notch of a regular six-lobed flower. The straight needles: the four not cut by the frame end 93 to 98 out (mean 96); ours end on the layout circle at 96. Their ends lie at 2, 60.5, 119.5, 183.5, 241.5 and 298 degrees, up to 3.5 off the sixths, and each needle stands up to about 1 to the right of its radius; ours lie on the radii. A straight needle's two lines stand about 7 apart at the flower and close in to one line by about 75 out; ours are ruled from 4.25 either side of the radius at 26 out (to the outer edges of the lines) to the layout circle, and are one line 2.5 wide beyond where they close. The bent needles differ most: their knees (the middle of the outer line) lie at (-17.0, 56.4), (-22.5, 52.6), (-25.4, 59.5), (-20.4, 48.1), (-17.9, 54.0) and (-27.4, 57.0) across and up from the centre on each pair's radius, up to 5.6 across and 6.5 up from their mean; ours is the mean, (-22, 54.5). Their lower sides lean 23.5 to 35.3 degrees left of upright, mean 30.5; ours 30. Their lines are 4.8 apart between middles; ours 4.75. The inner line's knee stands at a mean of 53.8 up; ours at 53.75. Where the tips are clear of the frame they end about 91 out, 6.4 to 7.6 degrees right of the radius; ours on a circle of 91 at 7 degrees. The flower (the mean of its six sixths): the lobes reach 26.2 out to the line's middle and the notches 21.8; ours are circles of 13 about points 14.5 out, which reach 27.5 and notch at 23.4 to the outer edge of the line. The petals run from the middle to about 23.5 out, 7.5 wide at their middles between the middles of their lines; ours are the space between circles of 19 through points 1 and 23.5 out. The print draws each needle and the flower as outlines; ours is solid ink to the outer edge of those lines, each line inside the crest a white line 2.5 wide (the print's are about 2.2), and where the bent needle crosses the straight one the ink runs together as the print's lines cross. Each pair's share of the flower is cut 2 degrees wider on each side than its sixth, so neighbouring pairs overlap and no seam shows. No Commons picture was used.",
  source: { ...SHINSEN_MONCHO, frame: 31, place: { en: "right page, second row, third column from the right: 松葉くるま", ja: "右頁、二段目、右から三列目「松葉くるま」" }, read: "2026-12-06", measured: true },
  build: matsubaGurumaBuild,
});
