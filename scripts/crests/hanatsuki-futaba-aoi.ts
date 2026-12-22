import { SHINSEN_MONCHO } from "./books.ts";
import { hanatsukiFutabaAoiBuild } from "./traced/hanatsuki-futaba-aoi.ts";
import { defineCrest } from "./util.ts";

export const hanatsukiFutabaAoi = defineCrest({
  id: "hanatsuki-futaba-aoi",
  name: { en: "Two-leaved hollyhock with a flower", ja: "花付き二葉葵" },
  reading: "はなつきふたばあおい",
  romaji: "hanatsuki futaba aoi",
  frame: "none",
  motifs: [{ motif: "hollyhock", count: 2, arrangement: "hanging" }],
  families: [],
  aliases: ["二葉あふひ"],
  construction: {
    en: "A hollyhock plant with two leaves, a flower and a spray of buds. The flower, with a curved white line across it, stands in the middle; a leaf hangs from an arching stalk at the upper left and another points up to the right, and two tendrils curl between them. Below the flower a forked twig bears a small leaf with white veins and a spray of twelve round buds on the left, set along a thin stem that runs to its tip. The two hollyhock leaves are alike, with white branching veins and a white curl on each side of the notch.",
    ja: "葉二枚、花、つぼみの房が付いた葵です。中央に花を置き、弓なりの白い線を一本入れます。左上の葉は弓なりの茎から下がり、右の葉は先を右上へ向け、間には巻いたひげが二本あります。花の下の枝分かれした小枝には、左側に、白い葉脈のある小さな葉と、丸いつぼみ十二個の房が付きます。房の中には細い軸が先まで通ります。葵の葉は二枚とも同じ形で、葉脈は白く枝分かれし、くぼみの両側に白い渦が一つずつあります。",
  },
  measured: "Vectorised from the middle of the printed lines, 1.8 pixels of the full-size scan to the unit, and smoothed. One leaf is used twice at the places and slants the cell gives. Its veins are those of the plain Two-leaved hollyhock in frame 36, left page, first row, fourth column, because this cell prints them too small and blotted to follow. The buds are twelve even grains, joined to their stem, and the flower is made even about its own axis. Stalks are single strokes. White lines are 1.7 wide. The book prints the same name on both cells, so the flower is added to this name here.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 36,
    place: { en: "left page, fourth row, third column from the right: 二葉あふひ", ja: "左頁、四段目、右から三列目「二葉あふひ」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: hanatsukiFutabaAoiBuild,
});
