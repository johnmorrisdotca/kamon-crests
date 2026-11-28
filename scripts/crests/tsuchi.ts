import { SHINSEN_MONCHO } from "./books.ts";
import { itowaNiTsuchiBuild } from "./drawn/tsuchi.ts";
import { tsuchiGurumaBuild } from "./drawn/tsuchi-guruma.ts";
import { defineCrest } from "./util.ts";
import { itsutsuTsuchiBuild } from "./drawn/itsutsu-tsuchi.ts";
import { mitsuYokoTsuchiBuild } from "./drawn/mitsu-yoko-tsuchi.ts";

export const itowaNiTsuchi = defineCrest({
  id: "itowa-ni-tsuchi",
  name: { en: "Mallet in a thread ring", ja: "糸輪に槌" },
  reading: "いとわにつち",
  romaji: "itowa ni tsuchi",
  frame: "ring-thread",
  motifs: [{ motif: "mallet", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["糸ワニつち"],
  construction: {
    en: "A broad wooden mallet fills a thread ring. Nested curves define the striking face, with angled grain lines across the other side.",
    ja: "幅の広い木の槌を糸輪に収めます。重なる弧で打面を分け、胴には折れ曲がる木目を並べます。",
  },
  measured: "The large rounded wood body nearly touches the thin frame. Its offset front has several nested curves. The grain marks retain staggered positions and the narrow bands at top and bottom.",
  source: { ...SHINSEN_MONCHO, frame: 23, place: { en: "right page, second row, first column from the right: 糸ワニつち", ja: "右頁、二段目、右から一列目「糸ワニつち」" }, read: "2026-11-26", measured: true },
  build: itowaNiTsuchiBuild,
});

export const tsuchiGuruma = defineCrest({
  id: "tsuchi-guruma",
  name: { en: "Wheel of mallets", ja: "槌車" },
  reading: "つちぐるま",
  romaji: "tsuchi guruma",
  frame: "none",
  motifs: [{ motif: "mallet", count: 8, arrangement: "radial" }],
  families: [],
  aliases: ["つち車"],
  construction: {
    en: "A wheel of eight spokes, a rim and a hub, with eight mallets round it. Each mallet's handle runs out from the rim through its head, which lies across it, and shows a little beyond. The round face of each head is on its anticlockwise end.",
    ja: "八本の輻と輪と轂の車のまわりに、八つの槌を置きます。どの槌も柄が輪から外へ出て頭を横に貫き、先が少し出ます。頭の丸い面は反時計回り側の端にあります。",
  },
  measured: "The book's crest, in its pixels from the hub's centre: the hub 24 in radius; the rim from 70 to 82.5; the spokes 6 wide; each head about 80 long and 52 deep, its ends arcs of 60 (68 between their chords here, to leave white between neighbours), its middle 111 to 133 out (123 here), its face about 18 in from its end; the handles 12 wide, and their ends showing from 149 to 160 out. The book's eight are irregular; here they are a regular eighth of a turn apart.",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "left page, third row, fourth column from the right: つち車", ja: "左頁、三段目、右から四列目「つち車」" }, read: "2026-11-28", measured: true },
  build: tsuchiGurumaBuild,
});

export const itsutsuTsuchi = defineCrest({
  id: "itsutsu-tsuchi",
  name: { en: "Five mallets", ja: "五つ槌" },
  reading: "いつつづち",
  romaji: "itsutsu zuchi",
  frame: "none",
  motifs: [{ motif: "mallet", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ッつち"],
  construction: {
    en: "Five mallets turn a fifth of a turn apart. Each head lies across the radius, its round face on its anticlockwise end, and the handle runs through it, showing as a flat tab on either side.",
    ja: "五つの槌を五分の一回転ずつ回して置きます。どの頭も半径に直角に置き、丸い面を反時計回り側の端に見せ、柄は頭を貫いて両側に平たいつまみとして出ます。",
  },
  measured: "The book's mallets, in its pixels from their middle: the heads' middles 91 to 106 out (97.5 here), each 115 long and 70 deep with ends rounded on arcs of 40 and a face 25 in from its end; the outer tabs 60 by 17 and the inner 47 by 20. The book turns the five 16.7 degrees anticlockwise of upright, and so does this; its spacing varies from 71 to 73 degrees.",
  source: { ...SHINSEN_MONCHO, frame: 23, place: { en: "right page, first row, first column from the right: 五ッつち", ja: "右頁、一段目、右から一列目「五ッつち」" }, read: "2026-11-28", measured: true },
  build: itsutsuTsuchiBuild,
});

export const mitsuYokoTsuchi = defineCrest({
  id: "mitsu-yoko-tsuchi",
  name: { en: "Three rounded mallet heads", ja: "三つ横槌" },
  reading: "みつよこづち",
  romaji: "mitsu yoko zuchi",
  frame: "none",
  motifs: [{ motif: "mallet", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッよこつち"],
  construction: {
    en: "Three rounded mallet heads meet at their feet, one standing up and two pointing down to either side. Each shows the round face of its end and a stub of its handle.",
    ja: "丸い槌の頭を三つ、根元で合わせます。一つは上に立ち、二つは左右の下を向きます。どれも端の丸い面と柄の先を見せます。",
  },
  measured: "The book's crest, in its pixels from the point where the heads meet: the upright head's foot from 62.5 to either side, bowing 7.5 down through that point; its sides through 57.5 out at 62.5 up to its end's corners 37.5 out at 92.5 up; its end bowing to 101 and its face to 77.5; its stub 32 wide, to 130 up. The lower heads meet on the upright 105 below, and the left one runs out through (-102.5, -15) to its end's corner (-125, -52.5), its end through (-122, -85), its face through (-87.5, -62.5); its stub stands out from the end, from (-112.5, -80) and (-108.75, -101.25) out to (-143.75, -88.75) and (-137.5, -108.75). The crest is the same left and right, as printed, but not turned: the upright head's foot runs nearly straight across. The book's two halves differ by about 5.",
  source: { ...SHINSEN_MONCHO, frame: 23, place: { en: "right page, third row, first column from the right: 三ッよこつち", ja: "右頁、三段目、右から一列目「三ッよこつち」" }, read: "2026-11-28", measured: true },
  build: mitsuYokoTsuchiBuild,
});
