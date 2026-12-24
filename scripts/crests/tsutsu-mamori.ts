import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./drawn/tsutsu-mamori.ts";
import { defineCrest } from "./util.ts";

export const tsutsuMamori = defineCrest({
  id: "tsutsu-mamori",
  name: { en: "Two crossed amulet tubes", ja: "筒守" },
  reading: "つつまもり",
  romaji: "tsutsu mamori",
  frame: "none",
  motifs: [{ motif: "gion-amulet", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["つゝまもり"],
  construction: {
    en: "Two equal scrolls, each leaning at 45 degrees, cross at right angles. The one rising to the right lies on top, with a tie across it, and each has a long slip. Behind them are a thin inner ring and three level cords. The outer cord is a ring open at top and bottom, and each of its four ends has a small bead and a larger one.",
    ja: "同じ巻物二本を45度ずつ傾けて、直角に交差させます。右上がりの巻物が上で、ひもをかけます。どちらの巻物にも細長い札を付けます。後ろに細い内側の輪と、横にまっすぐなひも三本を置きます。外側のひもの輪は上と下が開き、四つの端には小さい玉と大きい玉が一つずつ付きます。",
  },
  measured: "Measured from frame 31: the size and place of the scrolls, rings, cords and beads. The two scrolls are made equal. The three cords, which slope a little in the print, are made level. The top ends of the outer cord run into the frame of the cell, so all four ends follow the lower two.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 31,
    place: { en: "left page, second row, fourth column from the right: つゝまもり", ja: "左頁、二段目、右から四列目「つゝまもり」" },
    read: "2026-12-22",
    measured: true,
  },
  build,
});
