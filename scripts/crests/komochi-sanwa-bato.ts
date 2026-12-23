import { SHINSEN_MONCHO } from "./books.ts";
import { komochiSanwaBatoBuild } from "./traced/komochi-sanwa-bato.ts";
import { defineCrest } from "./util.ts";

export const komochiSanwaBato = defineCrest({
  id: "komochi-sanwa-bato",
  name: { en: "Three doves with young", ja: "子持ち三羽鳩" },
  reading: "こもちさんわばと",
  romaji: "komochi sanwa bato",
  frame: "none",
  motifs: [{ motif: "dove", count: 3, arrangement: "rows" }],
  families: [],
  aliases: ["子持三羽はと"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 8,
    place: { en: "right page, second row, third column from the right: 子持三羽はと", ja: "右頁、二段目、右から三列目「子持三羽はと」" },
    read: "2026-12-22",
    vectorised: true,
  },
  measured: "The three birds span about 316 pixels in the cell. Each has its own pose in the print and keeps it. The printed lines become white cuts about 2 units wide and their wiggles are smoothed. The specks on the bellies, a blot at the large dove's thigh and one short tick in the left dove's wing are left out. The group is placed by the circle that holds it, so it stands about 11 units left of the middle.",
  construction: {
    en: "A large dove with a folded wing sits above two smaller doves with raised wings. The large dove and the lower right one face left, and the lower left one faces right.",
    ja: "翼をたたんだ大きな鳩を上に、翼を上げた小さな鳩二羽を下に置きます。上と右下の鳩は左を、左下の鳩は右を向きます。",
  },
  build: komochiSanwaBatoBuild,
});
