import { MEIJI_MONCHO } from "./books.ts";
import { hiryudateKabutoBuild } from "./drawn/hiryudate-kabuto.ts";
import { defineCrest } from "./util.ts";

export const hiryudateKabuto = defineCrest({
  id: "hiryudate-kabuto",
  name: { en: "Helmet with a flying-dragon crest", ja: "飛龍立兜" },
  reading: "ひりゅうだてかぶと",
  romaji: "hiryūdate kabuto",
  frame: "none",
  motifs: [{ motif: "kabuto-helmet", count: 1, arrangement: "single" }, { motif: "dragon", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["ひりう立かぶと"],
  source: {
    ...MEIJI_MONCHO,
    frame: 23,
    place: { en: "left page, second row, first column from the right: ひりう立かぶと", ja: "左頁、二段目、右から一列目「ひりう立かぶと」" },
    read: "2026-12-24",
    measured: true,
  },
  measured: "Read with half the width of the print at 93 units. The helmet is turned a little to one side, so nothing is mirrored. The print is drawn in outline; here the parts are solid and their lines white, so a double outline is a solid border inside which one white line runs. The thirteen studs of the bowl stand one or two to a panel, as in the print, and are made one size. The rows of lacing have five, five and seven lines on the left and nine, nine and eight on the right, as counted in the print, made straight, of one width and at equal steps. The knob between the horns is a true circle. The dragon's mouth is dark in the print with four small patches of white, and these are kept as plain white marks. The short white line on its left cheek stands 2 units farther out than in the print, clear of the jaw. The ink blots on the right shoulder, the worn specks in the feet and a small arch over the right eye are left out.",
  construction: {
    en: "A dragon's face with two tall horns covers the front of the bowl. It has a wavy brow, two round eyes and a broad nose, and a scroll curls at the foot of each horn. A small round knob sits between the horns. A wing of long curved feathers spreads out to the right. Below the dragon the bowl shows its studs, one or two in each panel, and a curved plate lies over the brow. The neck guard hangs down on both sides, in three rows of laced plates marked with short white lines, and ends in a solid foot. The top piece on the right is plain, with a long flap turned back over it.",
    ja: "兜の鉢の前に、二本の長い角を立てた龍の顔を置きます。龍には波形の眉、丸い目を二つ、幅の広い鼻を入れ、角の根元には左右とも渦巻きを付け、角の間に小さな丸い玉を置きます。右側には、長く反った羽を重ねた翼を広げます。龍の下には、鉢の区切りごとに鋲を一つか二つ見せ、額に弓形の板を当てます。左右に下がるしころ（首を守る部分）は、短い白い線でおどし糸を表した三段の板と、無地の裾からなります。右のしころのいちばん上の板は無地で、その上に長い吹き返しを重ねます。",
  },
  placementBuild: { module: new URL("./drawn/hiryudate-kabuto.ts", import.meta.url), export: "hiryudateKabutoBuild" },
  build: hiryudateKabutoBuild,
});
