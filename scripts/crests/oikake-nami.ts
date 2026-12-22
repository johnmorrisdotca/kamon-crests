import { SHINSEN_MONCHO } from "./books.ts";
import { oikakeNamiBuild } from "./traced/oikake-nami.ts";
import { defineCrest } from "./util.ts";

export const oikakeNami = defineCrest({
  id: "oikake-nami",
  name: { en: "Chasing waves", ja: "追い掛け波" },
  reading: "おいかけなみ",
  romaji: "oikake nami",
  frame: "none",
  motifs: [{ motif: "wave", count: 9, arrangement: "radial" }],
  families: [],
  aliases: ["おひかけなみ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 23,
    place: {
      en: "left page, second row, first column from the right: おひかけなみ",
      ja: "左頁、二段目、右から一列目「おひかけなみ」",
    },
    read: "2026-12-22",
    vectorised: true,
  },
  construction: {
    en: "Nine inward-curled waves chase each other around an open centre. A narrow scalloped foam band follows each bank.",
    ja: "内側へ巻く九つの波が、白く開いた中心のまわりを追い掛け合います。各波のうねりに沿って、細い波頭の帯を置きます。",
  },
  note: {
    en: "The hooked bank and its narrow foam band come from the right-hand wave in おひかけなみ. The print's uneven stations are set to equal 40-degree intervals. The unit is adjusted about five page units outward so successive heads have room, with a two-unit paper keyline where the banks meet. The centre and the bays under the hooks remain open.",
    ja: "「おひかけなみ」の図の右側の波から、巻いたうねりと細い波頭の帯を取りました。版で間隔が不ぞろいな波を40度ずつ並べました。隣の波頭の間を残すため一つの波を外へ約5単位寄せ、波が合う所に幅2単位の白いすき間を残しました。中央と波頭の下の入り江は白地です。",
  },
  build: oikakeNamiBuild,
});
