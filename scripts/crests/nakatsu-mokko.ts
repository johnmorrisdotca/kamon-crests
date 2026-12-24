import { MEIJI_MONCHO } from "./books.ts";
import { nakatsuMokkoBuild } from "./drawn/nakatsu-mokko.ts";
import { defineCrest } from "./util.ts";

export const nakatsuMokko = defineCrest({
  id: "nakatsu-mokko",
  name: { en: "Nakatsu quince", ja: "中津木瓜" },
  reading: "なかつもっこう",
  romaji: "nakatsu mokkō",
  frame: "none",
  motifs: [{ motif: "quince-lobes", count: 4, arrangement: "radial" }, { motif: "karahana", count: 1, arrangement: "single" }],
  families: [],
  construction: {
    en: "The four lobes are straight-edged blocks set in a cross, wider than it is high. Slanting white lines part each block from the next. In the middle are the curled bands and the four-petalled flower of the plain quince blossom.",
    ja: "四つの裂片を直線の四角にして、横長の十字に置きます。となり合う四角の間は、斜めの白い線で分けます。中央には、木瓜と同じ、端を巻いた四本の帯と四枚の花びらの花を置きます。",
  },
  measured: "The print is 316 px wide and 250 px high; upright lobes 161 px wide, side lobes 118 px high. The line round the bands stands 73 px above and below the centre and 94 px to each side. The flower is the plain quince's at 0.87 of its size, with the side petals' shoulders a little narrower so that the curls stay clear. Read as the design: a cross of four straight-edged lobes. Made equal: the left and right halves, the top and bottom, and every line.",
  source: { ...MEIJI_MONCHO, frame: 44, place: { en: "right page, second row, first column from the right: 中津木瓜", ja: "右頁、二段目、右から一列目「中津木瓜」" }, read: "2026-12-24", measured: true },
  build: nakatsuMokkoBuild,
});
