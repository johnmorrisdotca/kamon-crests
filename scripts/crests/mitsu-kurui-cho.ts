import { SHINSEN_MONCHO } from "./books.ts";
import { mitsuKuruiChoBuild } from "./drawn/mitsu-kurui-cho.ts";
import { defineCrest } from "./util.ts";

export const mitsuKarahaCho = defineCrest({
  id: "mitsu-karaha-cho",
  name: { en: "Three butterflies with pointed wings", ja: "三つから羽蝶" },
  reading: "みつからはちょう",
  romaji: "mitsu karaha chō",
  frame: "none",
  motifs: [{ motif: "butterfly", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッからハてふ"],
  source: { ...SHINSEN_MONCHO, frame: 34, place: { en: "left page, third row, first column from the right: 三ッからハてふ", ja: "左頁、三段目、右から一列目「三ッからハてふ」" }, read: "2026-12-22", measured: true },
  measured: "The lower butterfly of the cell in frame 34 gives the unit: a round head 42 from the centre, a pointed body 44 long, wing points 74, 87 and 96 out, three long cells in each forewing and one in each hindwing, drawn as round-ended white bars 2.6 wide where the print's cells flare a little. The body is the library's lens leaf (leaf-lens), 44 long and 0.27 as wide as it is long with one midrib, proportions chosen to sit inside the printed body. The three heads stand 44 to 46 from the centre in the print, and the round-sided opening passes 39 to 46 from it; they are drawn at 42.5 and 42.7. The print's two upper butterflies lean up to 9 degrees and are a little larger; all three are drawn alike, a third of a turn apart, each mirrored about its own body. Small ticks at two of the three joins between neighbouring wings are drawn as one white line at every join.",
  construction: {
    en: "Build one butterfly with its head towards the centre. Compass arcs cut the scalloped wings between sharp points, ruled bars mark the wing cells, and each feeler curls into the round-sided opening. Turn the butterfly three times about the centre.",
    ja: "頭を中心へ向けた蝶を一羽描きます。とがった先の間をコンパスの弧でえぐって羽を作り、白い直線で羽の区画を分け、触角は中央の丸みのある三角の空きへ巻き込みます。中心のまわりに三羽並べます。",
  },
  build: mitsuKuruiChoBuild,
});
