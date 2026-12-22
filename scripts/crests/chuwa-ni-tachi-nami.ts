import { SHINSEN_MONCHO } from "./books.ts";
import { chuwaNiTachiNamiBuild } from "./traced/chuwa-ni-tachi-nami.ts";
import { defineCrest } from "./util.ts";

export const chuwaNiTachiNami = defineCrest({
  id: "chuwa-ni-tachi-nami",
  name: { en: "Standing waves in a medium ring", ja: "中輪に立ち波" },
  reading: "ちゅうわにたちなみ",
  romaji: "chuwa ni tachi nami",
  frame: "ring-medium",
  motifs: [{ motif: "wave", count: 4, arrangement: "stacked" }],
  families: [],
  aliases: ["中わ立なみ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 23,
    place: {
      en: "left page, fourth row, second column from the right: 中わ立なみ",
      ja: "左頁、四段目、右から二列目「中わ立なみ」",
    },
    read: "2026-12-22",
    vectorised: true,
  },
  construction: {
    en: "Inside the medium ring, four tiers of waves rise with their curled tips opening outward. The largest pair stands at the foot.",
    ja: "中輪の中に、外向きに巻く波を四段立てます。いちばん大きな左右の波を足元に置きます。",
  },
  note: {
    en: "The four tiers, the ribbon of water under each curl and the broad foot come from 中わ立なみ. The cell's left and right sides differ a little, so each line is a mean of the two, reflected exactly across the upright axis. The second and lowest banks lean to the right side, which is the clearer one in the print. The upper two banks move by up to 6 units from one side of the print, the rest by under 4. The printed lines inside the waves are white lines 2.4 units wide on their centres. The ring is the package's standard medium ring, 16.8 units wide, where the print's is about 10.8, and the waves are about 7 percent smaller than printed so that their farthest points stop at the white inside it. In the print the lowest left curl and the right side of the foot touch the ring.",
    ja: "「中わ立なみ」の図から、四段の波、波頭の下に沿う細い水の帯、広い足元を取りました。図は左右が少しちがうので、どの線も左右の平均を取り、縦の軸で正確に反転しました。二段目といちばん下の波は、図ではっきりしている右側に寄せて平均しました。図の片側から動いた幅は、上の二段で最大6単位ほど、ほかは4単位より小さくなっています。波の中の線は、図の線の中心に幅2.4単位の白い線として描きました。輪はこのパッケージの標準の中輪で、幅は16.8単位です。図の輪は約10.8単位です。波は図より約7パーセント小さくし、いちばん外の点が輪の内側の白で止まるようにしました。図ではいちばん下の左の波頭と足元の右側が輪に触れています。",
  },
  build: chuwaNiTachiNamiBuild,
});
