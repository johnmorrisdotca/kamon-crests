import { dansenChobanBuild } from "./drawn/dansen-choban.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const dansenChoban = defineCrest({
  id: "dansen-choban",
  name: { en: "Fan-shaped temple gong plate", ja: "団扇打板" },
  reading: "だんせんちょうばん",
  romaji: "dansen chōban",
  frame: "none",
  motifs: [{ motif: "gong-plate", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["だんせんちやうはん"],
  source: { ...cell(11, "left page, first row, third column from the right: だんせんちやうはん", "左頁、一段目、右から三列目「だんせんちやうはん」"), read: "2026-12-23" },
  measured: "Read with half the height of the print at 96 units. The two printed halves differ by up to 6 units, most at the shoulders, and each mark is their mean, so the halves are exact mirrors. The rim is 9 to 11 wide, as printed. The hole, 46 across and 47 high in the print, is a true circle. The two small curls at the foot of the heart-shaped opening, uneven in the print, are drawn as one curl from their mean, mirrored. The white line is 2.4 wide.",
  construction: {
    en: "A wide rim runs round the foot of the plate, rises on both sides and curls inward to two round ends. A white line follows it on both sides and parts it from the rest. Above stand a pointed head and two round shoulders with a heart-shaped opening, tip upward, into which two small curls rise from its foot, and below is a large round hole.",
    ja: "幅のある縁が板の下を回り、左右を上がって内へ巻き、先が丸く終わります。縁の両側に白い線を通して、ほかの部分と分けます。上は先のとがった頭と丸い肩で、先を上にしたハート形の穴をあけ、穴の下の縁から内へ巻いた小さな突起を左右に一つずつ出します。下には大きな丸い穴をあけます。",
  },
  build: dansenChobanBuild,
});
