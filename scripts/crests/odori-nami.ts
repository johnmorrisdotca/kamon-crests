import { SHINSEN_MONCHO } from "./books.ts";
import { odoriNamiBuild } from "./traced/odori-nami.ts";
import { defineCrest } from "./util.ts";

export const okuriNami = defineCrest({
  id: "okuri-nami",
  name: { en: "Following waves", ja: "送り波" },
  reading: "おくりなみ",
  romaji: "okuri nami",
  frame: "ring-thin",
  motifs: [{ motif: "wave", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["おくりなみ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 23,
    place: {
      en: "left page, third row, first column from the right: おくりなみ",
      ja: "左頁、三段目、右から一列目「おくりなみ」",
    },
    read: "2026-12-22",
    vectorised: true,
  },
  construction: {
    en: "A group of slender curling waves rises above five running banks of water in a thin ring.",
    ja: "細い輪の中で、五段の波筋の上に巻き上がる細い波を並べます。",
  },
  note: {
    en: "The label on the strip at the right of the cell runs its letters together. We read it as おくりなみ (following waves), but we are not certain. The waves retain the cell’s uneven heights and directions. Open water between the curling bands is paper. The ring is circularized at the measured 9.4-unit width on radius 96. The lowest bands end about 2.3 units short of the ring, where the cell draws them up to its inner edge.",
    ja: "図の右に書かれた名前は字が続いていて読みにくく、「おくりなみ」と読みましたが、確かではありません。波の高さと向きの違いは図のままです。波頭の帯の間は白地です。輪は半径96単位、図で測った幅9.4単位の真円にしました。下の波筋は図では輪の内側に届きますが、ここでは輪の手前に約2.3単位の白を残しました。",
  },
  build: odoriNamiBuild,
});
