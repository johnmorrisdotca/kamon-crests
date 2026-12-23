import { SHINSEN_MONCHO } from "./books.ts";
import { futatsuYuiwataBuild } from "./traced/futatsu-yuiwata.ts";
import { defineCrest } from "./util.ts";

export const futatsuYuiwata = defineCrest({
  id: "futatsu-yuiwata",
  name: { en: "Two facing knotted cotton bundles", ja: "二つ結綿" },
  reading: "ふたつゆいわた",
  romaji: "futatsu yuiwata",
  frame: "none",
  motifs: [{ motif: "cotton-bundle", count: 2, arrangement: "radial" }],
  families: [],
  aliases: ["二ッ結わた"],
  construction: {
    en: "Two tied bundles of cotton face each other, one upright and one upside down. Each spreads five scalloped folds outward from its tie, the two at the sides curving round toward the other bundle, and shows five short folds on the inner side.",
    ja: "二つの結綿が、上と下から向かい合います。それぞれ、結び目から縁が波形の五つのひだを外へ広げ、両端のひだはもう一つの結綿の方へ曲がります。内側には短いひだが五つ見えます。",
  },
  measured: "Vectorised from the middle of the printed lines, 0.64 units to a pixel of the full-size scan, and drawn as smooth curves. One half of a bundle, the mean of the four printed halves, is mirrored and turned by a half turn: the printed halves differ by up to about 7 units, and the printed tie of the lower bundle is a little wider. The white lines are 2 wide.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 42,
    place: { en: "right page, second row, second column from the right: 二ッ結ワた", ja: "右頁、二段目、右から二列目「二ッ結ワた」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: futatsuYuiwataBuild,
});
