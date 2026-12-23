import { SHINSEN_MONCHO } from "./books.ts";
import { mitsuwariWakamatsuBuild } from "./traced/mitsuwari-wakamatsu.ts";
import { defineCrest } from "./util.ts";

export const mitsuwariWakamatsu = defineCrest({
  id: "mitsuwari-wakamatsu",
  name: { en: "Three divided young pines", ja: "三つ割り若松" },
  reading: "みつわりわかまつ",
  romaji: "mitsuwari wakamatsu",
  frame: "none",
  motifs: [{ motif: "pine", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三わり若まつ"],
  construction: {
    en: "Three equal young pine boughs follow one another round the rim, each a third of the circle. A bough is thickest near its foot and thins to its tip, where one bud lies under it. A short branch and a longer one leave it and lean in to the middle, with needles on both sides and three buds at the tip, and more needles stand along the inside of the bough. Where two banks of needles meet, the one behind stops a white line short. The other two boughs are exact third turns of the first.",
    ja: "同じ形の若い松の枝三本が、円の三分の一ずつを受け持って、縁に沿って順に並びます。枝は根もと近くがいちばん太く、先へ行くほど細くなり、先の下に芽が一つ付きます。枝からは短い枝と長い枝が一本ずつ分かれて中央へ傾き、両側に松葉、先に芽が三つ付きます。太い枝の内側にも松葉が並びます。松葉の列が出会う所では、後ろの列を白い線一本分手前で止めます。残りの二本は、最初の枝を正確に三分の一回転ずつ回したものです。",
  },
  measured: "Drawn from the cell's lower right bough, the clearest of the three, 1.61 pixels of the full-size scan to the unit, and repeated by exact third turns. The branches of the other two printed boughs stand up to about 15 units away from these. The rim bough is solid between the printed circle and the line inside it, and the stems are solid where the print outlines them. Each needle is one stroke 2.4 wide, spaced evenly at the slopes of the print's banks. There are fewer than in the print: the bank inside the rim has eight, where the same bough in the print has about nine and the upper left one about fifteen; in the print the banks run into each other and clot. The bud under the tip lies along the rim, as on two of the printed boughs. Specks are left out.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 30,
    place: { en: "left page, first row, third column from the right: 三わり若まつ", ja: "左頁、一段目、右から三列目「三わり若まつ」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: mitsuwariWakamatsuBuild,
});
