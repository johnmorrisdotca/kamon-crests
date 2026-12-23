import { SHINSEN_MONCHO } from "./books.ts";
import { namiNiUsagiBuild } from "./traced/nami-ni-usagi.ts";
import { defineCrest } from "./util.ts";

export const namiNiUsagi = defineCrest({
  id: "nami-ni-usagi",
  name: { en: "Rabbit in waves", ja: "波に兎" },
  reading: "なみにうさぎ",
  romaji: "nami ni usagi",
  frame: "none",
  motifs: [{ motif: "rabbit", count: 1, arrangement: "single" }, { motif: "wave", count: 1, arrangement: "single" }],
  families: [],
  source: {
    ...SHINSEN_MONCHO,
    frame: 23,
    place: { en: "right page, fourth row, fourth column from the right: なみにうさぎ", ja: "右頁、四段目、右から四列目「なみにうさぎ」" },
    read: "2026-12-22",
    vectorised: true,
  },
  measured: "The waves span about 325 pixels in the cell. The curls, the rabbit and the five drops are drawn where they are printed, with the wiggles smoothed. The printed lines become white cuts 2 units wide, with the three whiskers a little thinner, and the drops, printed as small rings, are filled. The top and the foot of the waves run into the frame of the cell, so those short edges are closed with plain curves. Two thin strips under the top wave, the inner hook at its curl, a few specks and very short ticks are left out.",
  construction: {
    en: "Curling waves close into a circle, and five drops fly in the opening. A rabbit facing left crouches at the foot of the opening with its ears laid back.",
    ja: "巻いた波が円を作り、中の空いたところに五つのしずくが飛びます。その下に、耳を後ろへ寝かせた左向きの兎がうずくまります。",
  },
  build: namiNiUsagiBuild,
});
