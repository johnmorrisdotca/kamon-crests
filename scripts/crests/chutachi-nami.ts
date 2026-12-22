import { SHINSEN_MONCHO } from "./books.ts";
import { chutachiNamiBuild } from "./traced/chutachi-nami.ts";
import { defineCrest } from "./util.ts";

export const chutachiNami = defineCrest({
  id: "chutachi-nami",
  name: { en: "Standing waves in a ring", ja: "中立ち波" },
  reading: "ちゅうたちなみ",
  romaji: "chutachi nami",
  frame: "ring-thin",
  motifs: [{ motif: "wave", count: 4, arrangement: "stacked" }],
  families: [],
  aliases: ["中立浪"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 23,
    place: {
      en: "left page, fourth row, second column from the right: 中立浪",
      ja: "左頁、四段目、右から二列目「中立浪」",
    },
    read: "2026-12-22",
    vectorised: true,
  },
  construction: {
    en: "Four tiers of waves rise inside a thin ring, with the largest pair at the base and the curled tips opening outward.",
    ja: "細い輪の中に、外向きに巻く波を四段立てます。いちばん大きな左右の波を足元に置きます。",
  },
  note: {
    en: "The four tiers, the ribbon of water under each curl and the broad foot come from 中立浪. The cell's left and right sides differ a little, so each line is a mean of the two, reflected exactly across the upright axis. The second and lowest banks lean to the right side, which is the clearer one in the print. The upper two banks move by up to 6 units from one side of the print, the rest by under 4. The printed lines inside the waves are white lines 2.4 units wide on their centres. The ring is a true circle of radius 96 with the measured width of 10.8. In the print the lowest left curl and the right side of the foot touch the ring; the means stand clear of it.",
    ja: "「中立浪」の図から、四段の波、波頭の下に沿う細い水の帯、広い足元を取りました。図は左右が少しちがうので、どの線も左右の平均を取り、縦の軸で正確に反転しました。二段目といちばん下の波は、図ではっきりしている右側に寄せて平均しました。図の片側から動いた幅は、上の二段で最大6単位ほど、ほかは4単位より小さくなっています。波の中の線は、図の線の中心に幅2.4単位の白い線として描きました。輪は半径96単位の真円で、幅は図で測った10.8単位です。図ではいちばん下の左の波頭と足元の右側が輪に触れていますが、平均した形は輪から離れています。",
  },
  build: chutachiNamiBuild,
});
