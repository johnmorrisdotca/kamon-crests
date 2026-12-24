import { SHINSEN_MONCHO } from "./books.ts";
import { mitsuwariKaBuild } from "./drawn/mitsuwari-ka.ts";
import { defineCrest } from "./util.ts";

export const mitsuwariKa = defineCrest({
  id: "mitsuwari-ka",
  name: { en: "Three split melon frames", ja: "三つ割り窠" },
  reading: "みつわりか",
  romaji: "mitsuwari ka",
  frame: "none",
  motifs: [{ motif: "quince-lobes", count: 3, arrangement: "quartered" }, { motif: "karahana", count: 3, arrangement: "quartered" }],
  families: [],
  aliases: ["三ッわりくわ"],
  construction: {
    en: "Three quinces stand with their hearts on the outer circle, at the top and 120 degrees either side, and the circle cuts each in half. Of each, the inner half is drawn: half a flower, the curled band round it, a broad lobe that points to the middle and the halves of two side lobes along the rim. Where the side lobes of two neighbours meet, one straight white line running in from the rim parts them. One more parts each side lobe from the broad lobe beside it, so only a small white space with four points is left where the lines meet.",
    ja: "木瓜を三つ、花の中心を外の円の上に置きます。位置は真上と、そこから左右120度です。円はどの木瓜も半分に切り、内側の半分だけを描きます。花の半分、そのまわりの巻き端の帯、中央へ向く幅の広い裂片、円に沿う左右の裂片の半分です。隣り合う木瓜の左右の裂片は、ふちから内へ伸びる一本のまっすぐな白い線で分けます。左右の裂片と幅の広い裂片の間も一本の白い線で分け、線が集まる所には、先が四つある小さな白い所だけが残ります。",
  },
  measured: "Frame 28, with the circle as 100: each inward lobe reaches about 84 from its heart, and the three are 84 to 89 wide (89 here). The white line between two quinces runs in from the rim to 71 to 73 from the middle (73 here). The three halves are made equal and set at exact thirds. The flower, the band and the lobes are all drawn from this cell, not taken from 三つ割り木瓜 (mitsuwari-mokko, frame 44). The heavy marks on the rim beside each heart, the stamens of the side petals, are left out.",
  source: {
    ...SHINSEN_MONCHO, frame: 28, read: "2026-12-22", measured: true,
    place: {
      en: "right page, first row, fourth column from the right: 三ッわりくわ",
      ja: "右頁、一段目、右から四列目「三ッわりくわ」",
    },
  },
  build: mitsuwariKaBuild,
});
