import { mitsuWariKiriBuild } from "./drawn/kiri-split.ts";
import { wariGiriBuild } from "./drawn/wari-giri.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const mitsuWariKiri = defineCrest({
  id: "mitsu-wari-kiri",
  name: { en: "Three-part divided paulownia", ja: "三つ割り桐" },
  reading: "みつわりぎり",
  romaji: "mitsu wari giri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッワリきり"],
  construction: { en: "Three scalloped flower spikes point toward the centre. Divided leaves fill the curved outer sections, and white channels separate the three parts.", ja: "丸く刻んだ花穂を三本、中心へ向けます。外側の弧には割った葉を置き、三つの部分の間を白く抜きます。" },
  measured: "Three inward-facing spikes nearly meet in the middle. The visible curved leaf portions stay near the outside circle. The dark outer rim joins those sections without an added frame.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "left page, first row, fourth column from the right: 三ッワリきり", ja: "左頁、一段目、右から四列目「三ッワリきり」" }, read: "2026-11-26", measured: true },
  build(c) {
    mitsuWariKiriBuild(c);
  },
});

const WARI_GIRI_MEASURED =
  "Read from its own cell: the points were taken off the scan by machine as a step in measuring only, then checked by eye; no scan or crop is kept in the repository. The round in the print is the leaves' outer edge: its centre is the crest's centre and its radius of 156 pixels is the layout circle's 96, so 1.625 pixels to a unit. The print's halves do not mirror each other: the channel between them stands about 8 units right of the round's centre at the top and about 1 unit right at the foot, and the right half's joint sits about 11 units lower than the left's, with several of its outlines left open. The left half's outlines all close, so it is the half that is read; each of its rows is set over so that its channel stands on the upright while the round stays where it is: the channel's middle moves left 7.7 units from the top down to 9 below the centre, 6.2 at 37 below, 3.4 at 68 below and 1.2 at the foot, the shift shrinking to nothing at the round, and the points are written down after this shift. The right half is the left's mirror. Each of the 43 printed lines of the left half is a run of arcs and ruled lines through points on the line's middle, every point within 1.1 units of it, so the cutter's small wobbles are smoothed and the lobes of the leaf edges are kept. The line between the two upper leaves' tips is ruled on the upright, from the round down to 85, where it parts in two. Two breaks in the print are read as closed: 6 pixels of the broad leaf's edge beside the channel, and the joint's lower edge, which the right half's joint shows closed. Which parts are black: the print is outline only, and it is read as the family draws its paulownias, leaves and flower spikes black and their veins white; the paper is the channel and the space round the spikes, where no vein or leaf edge runs. The channel's edge at the top and the foot is read at 0.8 from the upright. The two narrow parts between the long upper leaf and the spikes are read as leaves. White lines are 2 wide, the family's vein width; the print's are about 1.8. Nothing is taken from Wikimedia Commons or from any modern drawing.";

export const wariGiri = defineCrest({
  id: "wari-giri",
  name: { en: "Split paulownia", ja: "割り桐" },
  reading: "わりぎり",
  romaji: "wari giri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["わりきり"],
  construction: {
    en: "A paulownia split down its middle, the two halves turned to face each other in the round, each with its joint against the round's edge at either side. From each joint a long leaf runs up inside the round and meets its pair at the top; a broad leaf with a white midrib and veins points in to the centre; a leaf with long veins sweeps down and meets its pair at the foot. Between the long upper leaf and the broad one lie two narrow leaves and three flower spikes. Leaves and spikes are black on the paper, and every printed line is a white line 2 wide, the band between two circles or two ruled lines; the paper is the channel between the halves and the space round the spikes. The left half is drawn and the right half is its mirror.",
    ja: "桐を縦に二つに割り、二つの半分を向かい合わせにして円の中に置きます。それぞれの付け根を、左右の端で円の縁に当てます。付け根から、長い葉が円の内側に沿って上へ伸び、上で反対側の葉と出会います。中央へ向けて、白い中肋と白い葉脈のある広い葉を一枚置きます。長い葉脈のある葉は下へ大きく曲がり、下で反対側の葉と出会います。上の長い葉と広い葉の間には、細い葉を二枚と花穂を三本置きます。葉と花穂は黒く塗り、印刷された線はどれも、幅2の白い線にします。白い線は、二つの円の間、または二本の直線の間の帯です。紙の白い部分は、左右の半分の間のすき間と、花穂のまわりです。左半分を作図し、右半分は左右反転させます。",
  },
  measured: WARI_GIRI_MEASURED,
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "left page, first row, third column from the right: わりきり", ja: "左頁、一段目、右から三列目「わりきり」" }, read: "2026-12-07", measured: true },
  build(c) {
    wariGiriBuild(c);
  },
});
