import { chuwaNiHitotsuZukinBuild, mitsuJinZukinBuild } from "./drawn/zukin.ts";
import { itowaNiMutsuZukinBuild } from "./drawn/itowa-ni-mutsu-zukin.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const chuwaNiHitotsuZukin = defineCrest({
  id: "chuwa-ni-hitotsu-zukin",
  name: { en: "One hood in a medium ring", ja: "中輪に一つ頭巾" },
  reading: "ちゅうわにひとつずきん",
  romaji: "chūwa ni hitotsu zukin",
  frame: "ring-medium",
  motifs: [{ motif: "hood", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["中ワニ一ッづきん"],
  source: cell(23, "right page, row 1, fourth column from the right: 中ワニ一ッづきん", "右頁、一段目、右から四列目「中ワニ一ッづきん」"),
  measured: "A single soft hood has a rounded crown and wide dropped shoulders, with a shallow arched hem spanning the two sides below.",
  construction: {
    en: "Strike a medium ring. Draw the crown and shoulders in paired arcs with a shallow hem and one white fold on each side.",
    ja: "中輪を打ちます。左右の弧で頭と肩を描き、裾の浅い弧と左右の白い折り目を置きます。",
  },
  build: chuwaNiHitotsuZukinBuild,
});

export const mitsuJinZukin = defineCrest({
  id: "mitsu-jin-zukin",
  name: { en: "Three campaign hoods", ja: "三つ陣頭巾" },
  reading: "みつじんずきん",
  romaji: "mitsu jin zukin",
  frame: "none",
  motifs: [{ motif: "hood", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッ陣づきん"],
  source: cell(23, "right page, row 2, fourth column from the right: 三ッ陣づきん", "右頁、二段目、右から四列目「三ッ陣づきん」"),
  measured: "Three pointed fabric hoods face out from an open centre. Three round knots sit along the continuous curved straps between the hoods.",
  construction: {
    en: "Set a hood at the top with its pointed crown away from the opening. Carry the strap from knot to knot and repeat the unit twice.",
    ja: "頭巾を一つ、とがった頭を中央の空きから外へ向けて上に置きます。結び目から結び目へ弧の帯をつなぎ、同じ形をあと二つ並べます。",
  },
  build: mitsuJinZukinBuild,
});

export const itowaNiMutsuZukin = defineCrest({
  id: "itowa-ni-mutsu-zukin",
  name: { en: "Six hoods in a thin ring", ja: "糸輪に六つ頭巾" },
  reading: "いとわにむつずきん",
  romaji: "itowa ni mutsu zukin",
  frame: "ring-thin",
  motifs: [{ motif: "hood", count: 6, arrangement: "radial" }],
  families: [],
  aliases: ["糸ワニ六ッづきん", "six hoods in a thread ring"],
  construction: {
    en: "Strike a thin ring and a round in the middle, and rule six lines through the centre: three through the middles of the hoods and three between them. Half a channel either side of each line between two hoods, rule the sides of the hoods. Each hood is a five-sided cap whose point reaches toward the ring, with a small square tab at its neck. Under the tab a chin band runs along the round and rises on either side of the tab, with a small white eyelet at each end. A white cut parts the cap from the band, and a white line goes round the tab.",
    ja: "細い輪と真ん中の丸を打ちます。中心を通る線を六本引きます。三本は頭巾の真ん中を通り、三本は頭巾と頭巾の間を通ります。間を通る線の両側に、すき間の半分ずつ離して、頭巾の両側の線を引きます。頭巾の頭は五角形で、とがった先を輪のほうへ向け、首のところに小さな四角い出っぱりがあります。出っぱりの下には、丸に沿ってあごひもが通り、出っぱりの両側を上がります。両端には小さな白い穴があります。頭とあごひもの間は白く抜き、出っぱりのまわりにも白い線を残します。",
  },
  measured:
    "From the cell, with the outer edge of its ring at 96: the ring is two printed lines about 7 apart at their outer edges (ours the package's thin ring, 6.4). The round in the middle is about 37.6 in radius at the middle of its line (ours 37.5). A cap's point reaches about 85.5 and touches the ring's inner line (ours 86, which leaves 3.6 inside the ring, the package's gap), its roof corners stand about 75 to 77.5 out, 76.5 on average (ours on a circle of 77), and its foot about 59.5 out (ours the same). The channel between two hoods is about 9 from the middle of one line to the middle of the next, 7.5 to 11 in the print (ours 9 everywhere), and each hood's two sides run on past the cap as the outer edges of its band, down to the round. The tab is about 23 across and its foot about 46 out, both at the middle of its printed line (ours the same); the band's top is about 54.5 out (ours the same). The printed line round the tab, which the tab and the band share, is 2.2 to 3.2 wide in this cell; ours is left white at 2.5, centred on the line, so the tab is inked to 47.25. Each eyelet is a small loop of line about 7 across, its middle 18 to 20 to either side of the hood's middle and about 50 out (ours a white round 6 across, 18 to either side and 49.5 out, so that black stays on both sides of it). The print's six hoods differ from one another by up to 3 units (a tab is 19 to 26 across) and stand up to a degree off the sixths; ours are one hood stepped round exactly. The small prick at the centre and the few broken dashes along the round are printing marks and are left out.",
  source: { ...SHINSEN_MONCHO, frame: 23, place: { en: "right page, fourth row, third column from the right: 糸ワニ六ッづきん", ja: "右頁、四段目、右から三列目「糸ワニ六ッづきん」" }, read: "2026-12-06", measured: true },
  build(c) {
    itowaNiMutsuZukinBuild(c);
  },
});
