import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { maruNiJigamiBuild, mitsuJigamiBuild, sangaiJigamiBuild } from "./drawn/jigami.ts";
import { jigamiBuild, jigamiNiKikyoBuild, kasaneJigamiBuild } from "./drawn/jigami-1891.ts";
import { kasaneSuehiroBuild } from "./drawn/kasane-suehiro.ts";
import { defineCrest } from "./util.ts";

export const sangaiJigami = defineCrest({
  id: "sangai-jigami",
  name: { en: "Three tiers of fan paper", ja: "三階地紙" },
  reading: "さんがいじがみ",
  romaji: "sangai jigami",
  frame: "none",
  motifs: [{ motif: "fan-paper", count: 3, arrangement: "stacked" }],
  families: [],
  aliases: ["三がい地紙"],
  construction: {
    en: "Three sheets overlap up one axis. Their upper arcs show in tiers, while the lowest sheet shows its notch.",
    ja: "三枚の地紙を一つの軸に沿って重ねます。上の弧を段にして見せ、一番下にくぼみを出します。",
  },
  measured: "The upper edges are three similarly bowed arcs of nearly equal span. The lowest sheet is in front and shows both bevelled sides and the smaller lower arc.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "right page, fourth row, third column from the right: 三がい地紙", ja: "右頁、四段目、右から三列目「三がい地紙」" }, read: "2026-11-26", measured: true },
  build: sangaiJigamiBuild,
});

export const maruNiJigami = defineCrest({
  id: "maru-ni-jigami",
  name: { en: "Fan paper in a circle", ja: "丸に地紙" },
  reading: "まるにじがみ",
  romaji: "maru ni jigami",
  frame: "ring-medium",
  motifs: [{ motif: "fan-paper", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸に地がみ"],
  construction: {
    en: "One fan paper, its broad edge up, inside a ring. Its upper and lower edges are arcs and its sides are ruled.",
    ja: "広い辺を上にした地紙を一枚、輪の中に置きます。上と下の辺は弧で、左右の辺は直線です。",
  },
  measured: "The book's crest, in its pixels from the ring's centre: the ring from 129 to 156, drawn at that width (0.17 of its radius); the paper's upper corners 123.75 out and 24.5 up, its lower corners 73.75 out and 62 down, its upper edge reaching 75 up and its lower 22.5 down. The book tilts the paper a little, its right corner 20 higher than its left; here it is level.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "right page, second row, third column from the right: 丸に地がみ", ja: "右頁、二段目、右から三列目「丸に地がみ」" }, read: "2026-11-28", measured: true },
  build: maruNiJigamiBuild,
});

export const mitsuJigami = defineCrest({
  id: "mitsu-jigami",
  name: { en: "Three fan papers", ja: "三つ地紙" },
  reading: "みつじがみ",
  romaji: "mitsu jigami",
  frame: "none",
  motifs: [{ motif: "fan-paper", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッ地がみ"],
  construction: {
    en: "Three fan papers turn a third of a turn apart, their broad edges bowing in towards the middle and their narrow ends out.",
    ja: "三枚の地紙を三分の一回転ずつ回し、広い辺を中心へ向けて弧に、狭い端を外に向けます。",
  },
  measured: "The book's papers, in its pixels from the middle: each broad edge 232 across at 93.6 out, bowing in to 24.6; each narrow end 90 across at 135 out, bowing in to 110 (the lower two a little narrower, 76). The book's three are turned 0, 118.5 and 241.5 degrees; here a third of a turn apart.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "right page, third row, third column from the right: 三ッ地がミ", ja: "右頁、三段目、右から三列目「三ッ地がミ」" }, read: "2026-11-28", measured: true },
  build: mitsuJigamiBuild,
});

export const kasaneSuehiro = defineCrest({
  id: "kasane-suehiro",
  name: { en: "Overlapping suehiro fans", ja: "重ね末広" },
  reading: "かさねすえひろ",
  romaji: "kasane suehiro",
  frame: "none",
  motifs: [{ motif: "fan-paper", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["かさねすへひろ"],
  source: { ...MEIJI_MONCHO, frame: 37, place: { en: "right page, second row, fifth column from the right: かさねすへひろ", ja: "右頁、二段目、右から五列目「かさねすへひろ」" }, read: "2026-12-26", measured: true },
  measured: "Turned back onto one another, the five printed fans agree within about 8 print pixels of their mean, on a crest 166 pixels from the middle to a tip. Drawn from that mean: a rim of 54.7 (in the measuring unit of 1.6 pixels) from the tip at 103.6 to the inner corner at 39 left and 22 up, and two sides that bow inwards. The print stands 3 degrees off the upright and its lines run together at the lower left of the middle; ours is upright, exact and open in the middle.",
  construction: {
    en: "Five open fans turn about the middle at equal fifths, the first pointing straight up. Each fan has a rounded rim and two sides that bow inwards, and each covers the far end of the fan before it, with a white line between them. The middle stays open.",
    ja: "開いた扇を五枚、中心のまわりに五等分して回し、一枚目を真上に向けます。扇の先は丸くふくらみ、左右の辺は内側へ少しへこみます。どの扇も隣の扇の端に重なり、重なるところに白い線を一本入れます。真ん中は空けておきます。",
  },
  build: kasaneSuehiroBuild,
});

export const jigami = defineCrest({
  id: "jigami",
  name: { en: "Fan paper", ja: "地紙" },
  reading: "じがみ",
  romaji: "jigami",
  frame: "none",
  motifs: [{ motif: "fan-paper", count: 1, arrangement: "single" }],
  families: [],
  source: { ...MEIJI_MONCHO, frame: 37, place: { en: "left page, first row, third column from the right: 地紙", ja: "左頁、一段目、右から三列目「地紙」" }, read: "2026-12-26", measured: true },
  measured: "In units of 1.6 print pixels: the upper corners 105.3 to either side, its upper edge rising 49.4 above them; the lower corners 48 to either side and 50.3 below the upper ones, its lower edge rising 37.7, so nearly a half circle. The print's right side sits about 1.5 degrees higher; ours is level and even.",
  construction: {
    en: "The paper of one folding fan, its broad edge up. The upper edge is a shallow arc, the lower edge nearly a half circle, and the two sides are ruled.",
    ja: "扇の地紙を一枚、広い辺を上にして置きます。上の辺は浅い弧、下の辺は半円に近い弧で、左右の辺は定規で引きます。",
  },
  build: jigamiBuild,
});

export const jigamiNiKikyo = defineCrest({
  id: "jigami-ni-kikyo",
  name: { en: "Bellflower on fan paper", ja: "地紙に桔梗" },
  reading: "じがみにききょう",
  romaji: "jigami ni kikyō",
  frame: "none",
  motifs: [{ motif: "fan-paper", count: 1, arrangement: "single" }, { motif: "bellflower", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["地紙ニききやう"],
  source: { ...MEIJI_MONCHO, frame: 37, place: { en: "left page, first row, fifth column from the right: 地紙ニききやう", ja: "左頁、一段目、右から五列目「地紙ニききやう」" }, read: "2026-12-26", measured: true },
  measured: "In units of 1.6 print pixels: the paper's upper corners 103.4 to either side, the upper edge rising 51.3 above them, the lower corners 44.8 to either side and 69.5 below, the lower edge rising 29.3. The flower is 34 to 41 from its middle to a petal's tip, 17 to 26 to the notches, and the circle in it 12. Ours has five equal petals, 36.7 and 20.5, stands on the paper's centre line (6 to the left in print) and is level. The dot in the flower is a compass mark and is left out.",
  construction: {
    en: "The paper of one folding fan with a bellflower on it in white line. The flower has five pointed petals round a circle, and a short line runs from the circle into each petal.",
    ja: "扇の地紙を一枚置き、その上に桔梗の花を白い線で描きます。花は、円のまわりに先のとがった花びらが五枚で、円からどの花びらへも短い線を一本入れます。",
  },
  build: jigamiNiKikyoBuild,
});

export const kasaneJigami = defineCrest({
  id: "kasane-jigami",
  name: { en: "Two overlapping fan papers", ja: "重ね地紙" },
  reading: "かさねじがみ",
  romaji: "kasane jigami",
  frame: "none",
  motifs: [{ motif: "fan-paper", count: 2, arrangement: "stacked" }],
  families: [],
  aliases: ["かさね地"],
  source: { ...MEIJI_MONCHO, frame: 37, place: { en: "left page, second row, third column from the right: かさね地", ja: "左頁、二段目、右から三列目「かさね地」" }, read: "2026-12-26", measured: true },
  measured: "In units of 1.6 print pixels: the front paper's upper corners 99.8 and the back one's 105.2 to either side, the back one 43 to 46 higher. Drawn as the same paper twice, 102.5 to either side and 44 apart, with an upper edge rising 39, lower corners 49.6 to either side and 53 below, and a lower edge rising 20. The print leans about 2 degrees; ours is level.",
  construction: {
    en: "Two fan papers of one shape, one above the other. The lower one lies in front and is whole; the upper one shows above its arch, with a white line between them.",
    ja: "同じ形の地紙を二枚、上下にずらして重ねます。下の一枚が手前で、全体が見えます。上の一枚は、手前の地紙の弧より上だけが見え、間に白い線を一本入れます。",
  },
  build: kasaneJigamiBuild,
});
