import { SHINSEN_MONCHO } from "./books.ts";
import { mitsuYoseNashiNoHanaBuild } from "./drawn/mitsu-yose-nashi-no-hana.ts";
import { defineCrest } from "./util.ts";

export const mitsuYoseNashiNoHana = defineCrest({
  id: "mitsu-yose-nashi-no-hana",
  name: { en: "Three gathered pear blossoms", ja: "三つ寄せ梨の花" },
  reading: "みつよせなしのはな",
  romaji: "mitsu yose nashi no hana",
  frame: "none",
  motifs: [{ motif: "pear-blossom", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッよせ梨の花"],
  construction: {
    en: "Three blossoms turn around the centre. Each has four rounded lobes behind four marked petals and a round heart. The two long petals run across the flower, and the two short petals point along its radius.",
    ja: "花を三つ、中心のまわりに回して置きます。どの花も、丸い中心と筋のある四枚の花びらの後ろに、丸い裂片を四枚置きます。長い花びら二枚は花を横切り、短い二枚は半径に沿わせます。",
  },
  note: {
    en: "Scaled from frame 24 about (3260, 751), at 100/167 units per frame pixel. The flower hearts sit 54 units out at exact thirds. The top blossom supplies the averaged pairs of long petals (70 units), short petals (38 units) and rear lobes. The white separations and rays use the package’s 1.6-unit hairline.",
    ja: "24コマの中心座標 (3260, 751) を基準に、1ピクセルを100/167単位として測りました。花の中心は、半径54の円の上に等しい間隔で置きました。上の花をもとに、長い花びら（70単位）と短い花びら（38単位）はそれぞれ二枚の平均を取り、奥の裂片も平均して描きました。花びらの間と筋の白は、このパッケージの細線の幅1.6単位です。",
  },
  source: {
    ...SHINSEN_MONCHO, frame: 24, read: "2026-12-22", measured: true,
    place: {
      en: "right page, second row, second column from the right: 三ッよせ梨の花",
      ja: "右頁、二段目、右から二列目「三ッよせ梨の花」",
    },
  },
  build: mitsuYoseNashiNoHanaBuild,
});
