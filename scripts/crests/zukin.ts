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
    en: "Strike a thin ring and a round in the middle, and rule six lines through the centre with the sides of the hoods half a channel either side of each. Each hood is a five-sided cap whose point reaches toward the ring, with a tab at its neck. Under the tab a chin band runs along the round and rises on either side of the tab, with a small white eyelet at each end. A white cut parts the cap from the band, and a white line goes round the tab.",
    ja: "細い輪と真ん中の丸を打ち、中心を通る線を六本引いて、その両側に少し離して頭巾の横の線を引きます。頭巾は五角形のかぶり物で、とがった先を輪のほうへ向け、首のところに四角い出っぱりがあります。出っぱりの下には、丸に沿ってあごひもが通り、出っぱりの両側を上がって、両端に小さな白い穴があります。かぶり物とあごひもの間を白く切り、出っぱりのまわりにも白い線を残します。",
  },
  measured:
    "From the cell, with the outer edge of its ring at 96: the ring is two printed lines about 7 apart at their outer edges (ours the package's thin ring, 6.4). The round in the middle is about 37.6 in radius at the middle of its line (ours 37.5). A cap's point reaches about 85.5 (ours 86, the package's gap inside the ring), its roof corners stand about 77 out (ours on a circle of 78) and its foot about 59.5 out (ours the same). The channel between two hoods is about 9 from the middle of one line to the middle of the next, 7.5 to 11 in the print (ours 9 everywhere), and each hood's two sides run on past the cap as the outer edges of its band, down to the round. The tab is about 23 across at the middle of its line and reaches in to about 46 (ours the same); the band's top is about 54.5 out (ours the same). Each eyelet is a small loop of line about 7 across, about 18 to 21 to either side of the hood's middle and about 50 out (ours a white round 6 across, 18 to either side and 49.5 out). The print's six hoods differ from one another by up to 3 units (a tab is 19 to 26 across) and stand up to a degree off the sixths; ours are one hood stepped round exactly.",
  source: { ...SHINSEN_MONCHO, frame: 23, place: { en: "right page, fourth row, third column from the right: 糸ワニ六ッづきん", ja: "右頁、四段目、右から三列目「糸ワニ六ッづきん」" }, read: "2026-12-06", measured: true },
  build(c) {
    itowaNiMutsuZukinBuild(c);
  },
});
