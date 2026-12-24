import { sakariNoBotanBuild } from "./drawn/sakari-no-botan.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const sakariNoBotan = defineCrest({
  id: "sakari-no-botan",
  name: { en: "Peony in full bloom", ja: "盛りの牡丹" },
  reading: "さかりのぼたん",
  romaji: "sakari no botan",
  frame: "none",
  motifs: [{ motif: "peony", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["さかりのぼたん"],
  source: { ...cell(9, "left page, first row, first column from the right: さかりのぼたん", "左頁、一段目、右から一列目「さかりのぼたん」"), read: "2026-12-23" },
  measured: "Read with the farthest leaf tip at 93.4 units and drawn so that it stands at 96. The two printed halves differ by up to 8 units; each mark is their mean, so the halves are exact mirrors and the gap between the two rows of leaves runs up the middle line. Veins printed on one side only are left out, about four on each side, and broken ones are joined. The small flecks on the lowest petal are left out. The curves use as few arcs as keep them within half a unit of the read points.",
  construction: {
    en: "A wide peony lies at the foot, open and seen a little from above: a round petal in front, a broad cupped petal round it, one petal below, two on each side and four at the back, all with wavy edges. Six large toothed leaves with white veins rise on each side from behind the flower and bend inward at the top, so that flower and leaves together make a circle with a narrow opening up the middle.",
    ja: "下に、開いた大きな牡丹の花を、少し上から見た形で横たえます。手前に丸い花びら、それを包む幅の広い花びら、その下に一枚、左右に二枚ずつ、奥に四枚を重ね、縁はどれも波打たせます。花のうしろから、白い葉脈の入ったぎざぎざの大きな葉を左右に六枚ずつ立ち上げ、上で内へ曲げます。花と葉で円の形になり、真ん中に細い空きが残ります。",
  },
  build: sakariNoBotanBuild,
  placementBuild: { module: new URL("./drawn/sakari-no-botan.ts", import.meta.url), export: "sakariNoBotanBuild" },
});
