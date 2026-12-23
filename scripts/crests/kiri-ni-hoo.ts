import { SHINSEN_MONCHO } from "./books.ts";
import { kiriNiHooBuild } from "./traced/kiri-ni-hoo.ts";
import { defineCrest } from "./util.ts";

export const kiriNiHoo = defineCrest({
  id: "kiri-ni-hoo",
  name: { en: "Phoenix and paulownia", ja: "桐に鳳凰" },
  reading: "きりにほうおう",
  romaji: "kiri ni hōō",
  frame: "none",
  motifs: [{ motif: "phoenix", count: 1, arrangement: "single" }, { motif: "paulownia", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["桐にほうわう"],
  construction: {
    en: "A phoenix flies down over paulownia. Its head lies across the middle facing left, five pointed feathers stand on top, and three long plumes with slanting barbs hang on each side. Three long feathers sweep across the right-hand plumes. Below, two sprigs carry three star-shaped flowers, buds and twigs, and seven veined leaves lie along the foot.",
    ja: "桐の上に舞い降りる鳳凰です。中央の頭は左を向き、上に先のとがった羽が五枚立ちます。左右には、斜めの筋が入った長い羽が三枚ずつ垂れ、右では別の長い羽三枚がその上を横切ります。下には星の形の花三つとつぼみと小枝を付けた二本の枝があり、足元に葉脈のある葉が七枚並びます。",
  },
  measured: "Vectorised from the middle of the printed lines, 0.64 units to a pixel of the full-size scan. The upper half is badly blotted in the print. Each long plume is drawn as one feather from the top to its tip, and its barbs are set evenly, so their number is ours. The feathers across the right-hand plumes are printed as three or four and drawn as three. The eye is a slanted black mark in the print and is a ringed dot here. The dark mass between the top feathers and the three rounded ones is left solid. The neck feathers are set in even rows. The leaves have fewer veins than the print, the long leaf at the lower left is drawn as two because its outline breaks, and one short twig under the left bud and a few specks are left out.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 10,
    place: { en: "right page, fourth row, fourth column from the right: 桐にほうわう", ja: "右頁、四段目、右から四列目「桐にほうわう」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: kiriNiHooBuild,
});
