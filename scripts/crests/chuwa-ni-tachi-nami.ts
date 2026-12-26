import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { matsudaNamiBuild } from "./drawn/matsuda-nami.ts";
import { chuwaNiTachiNamiBuild } from "./traced/chuwa-ni-tachi-nami.ts";
import { defineCrest } from "./util.ts";

export const chuwaNiTachiNami = defineCrest({
  id: "chuwa-ni-tachi-nami",
  name: { en: "Standing waves in a medium ring", ja: "中輪に立ち波" },
  reading: "ちゅうわにたちなみ",
  romaji: "chūwa ni tachi nami",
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
  measured: "The second and lowest banks lean to the right side, which is the clearer one in the print. The upper two banks move by up to 6 units from one side of the print, the rest by under 4. The printed lines inside the waves are white lines 2.4 units wide on their centres. The ring is the package's standard medium ring, 16.8 units wide, where the print's is about 10.8, and the waves are about 7 percent smaller than printed so that their farthest points stop at the white inside it. In the print the lowest left curl and the right side of the foot touch the ring.",
  note: {
    en: "The four tiers, the ribbon of water under each curl and the broad foot come from 中わ立なみ. The cell's left and right sides differ a little, so each line is a mean of the two, reflected exactly across the upright axis.",
    ja: "「中わ立なみ」の図から、四段の波、波頭の下に沿う細い水の帯、広い足元を取りました。図は左右が少しちがうので、どの線も左右の平均を取り、縦の軸で正確に反転しました。",
  },
  build: chuwaNiTachiNamiBuild,
});

export const matsudaNami = defineCrest({
  id: "matsuda-nami",
  name: { en: "Matsuda waves", ja: "松田波" },
  reading: "まつだなみ",
  romaji: "matsuda nami",
  frame: "ring-medium",
  motifs: [{ motif: "wave", count: 3, arrangement: "rows" }],
  families: [],
  aliases: ["松田なみ"],
  source: { ...MEIJI_MONCHO, frame: 28, place: { en: "right page, second row, fifth column from the right: 松田なみ", ja: "右頁、二段目、右から五列目「松田なみ」" }, read: "2026-12-26", measured: true },
  measured: "The printed ring has a radius of about 320 pixels and is about 40 wide. The three crests rise about 217, 325 and 220 pixels from the level line. The side waves are made equal, with three white streaks apiece, and stand 47 units either side of the middle wave, which has four. The fourth streak follows the broken line from the water to the shoulder in one smooth curve. All the streaks are 2 units wide. The outer edges of the side waves are clipped to the inner circle. The three water bands are level and equal. The package's medium ring and its white gap reduce the waves to a radius of 75.7. The print's bands and side waves touch the ring. The ink trail at the top left is left out.",
  construction: {
    en: "Three waves curl to the left inside a medium ring. The middle wave rises above the other two. Four white streaks run up its face and three run up each side wave. Three straight bands of water run below the waves, with an open space under them.",
    ja: "中輪の中で三つの波が左へ巻きます。真ん中の波は左右の波より高く立ちます。真ん中の波に白い筋を四本、左右の波には三本ずつ入れます。波の下には水を表す水平の帯を三本置き、その下を白く空けます。",
  },
  build: matsudaNamiBuild,
});
