import { SHINSEN_MONCHO } from "./books.ts";
import { musubiNamiBuild } from "./traced/musubi-nami.ts";
import { defineCrest } from "./util.ts";

export const musubiNami = defineCrest({
  id: "musubi-nami",
  name: { en: "Knotted waves", ja: "結び波" },
  reading: "むすびなみ",
  romaji: "musubi nami",
  frame: "none",
  motifs: [{ motif: "wave", count: 8, arrangement: "stacked" }],
  families: [],
  aliases: ["むすび浪"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 23,
    place: {
      en: "right page, third row, fourth column from the right: むすび浪",
      ja: "右頁、三段目、右から四列目「むすび浪」",
    },
    read: "2026-12-22",
    vectorised: true,
  },
  construction: {
    en: "Four pairs of inward-curling wave heads rise in tiers. The lowest pair joins in a broad swell with nested white waterlines.",
    ja: "内向きに巻く波頭を二つずつ四段に重ねます。最下段の二つは広いうねりでつながり、その中に白い波筋を重ねます。",
  },
  note: {
    en: "The four tiers, inward hooks and foot are read from the cell むすび浪. In the 200-unit field the widest tier is about 178 units wide, and the white cuts follow the centres of the printed lines at about 2.4 units wide. The left side establishes the matching right side, including the unequal tiers. The centre above the joined swell is open ground. The loose print dots are omitted.",
    ja: "「むすび浪」の図から四段の波、内向きの巻きと足元を読みました。200単位の画面で最も広い段の幅は約178単位です。図の線の中心に沿って、幅約2.4単位の白い筋を残しました。段ごとの大きさの違いを保ち、左を基準に右をそろえました。つながったうねりより上の中央は白地のままです。版の孤立した点は除きました。",
  },
  build: musubiNamiBuild,
});
