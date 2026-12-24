import { MEIJI_MONCHO } from "./books.ts";
import { asaNoHanaBuild } from "./drawn/asa-no-hana.ts";
import { defineCrest } from "./util.ts";

export const asaNoHana = defineCrest({
  id: "asa-no-hana",
  name: { en: "Hemp flower", ja: "麻の花" },
  reading: "あさのはな",
  romaji: "asa no hana",
  frame: "none",
  motifs: [{ motif: "hemp-flower", count: 1, arrangement: "single" }],
  families: [],
  source: { ...MEIJI_MONCHO, frame: 37, place: { en: "right page, second row, first column from the right: あさのはな", ja: "右頁、二段目、右から一列目「あさのはな」" }, read: "2026-12-24", measured: true },
  measured: "Read with the petal tips at 96 units. Each lobe is the mean of the twelve printed half petals, whose outlines differ by up to 8 units, and the six petals stand at exact sixths. The printed lines between the petals bow a little; here they are ruled from the centre. The line down each petal runs to the tip in the print and stops 6 units short of it here, so that the petal stays whole. The dot in the printed centre circle is the compass mark and is left out.",
  construction: {
    en: "Six broad petals spread round a small disc. Each petal ends in three round lobes, the middle one the farthest out, and has a white line down its middle. White lines part the petals from one another and from the disc.",
    ja: "小さな丸のまわりに、幅の広い花びらを六枚並べます。花びらの先は三つの丸い山になり、真ん中の山がいちばん外へ出ます。花びらの真ん中には白い線を一本入れます。花びらどうし、花びらと丸のあいだも白い線で分けます。",
  },
  build: asaNoHanaBuild,
});
