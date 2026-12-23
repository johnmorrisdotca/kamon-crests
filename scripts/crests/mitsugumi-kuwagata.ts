import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./traced/mitsugumi-kuwagata.ts";
import { defineCrest } from "./util.ts";

export const mitsugumiKuwagata = defineCrest({
  id: "mitsugumi-kuwagata",
  name: { en: "Three interlocked helmet horns", ja: "三つ組み鍬形" },
  reading: "みつぐみくわがた",
  romaji: "mitsugumi kuwagata",
  frame: "none",
  motifs: [{ motif: "helmet-horn", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッ組くわ形"],
  construction: {
    en: "Three pairs of helmet horns interlock round an open centre. Each pair is one curved band that ends in two hooked, flared tips, and it passes over the next pair and under the one before.",
    ja: "三つの鍬形を、中央をあけて輪のように組み合わせます。一つの鍬形は、両端がかぎ形に広がる曲がった帯で、隣の一つの上を通り、もう一つの下をくぐります。",
  },
  measured: "Traced from frame 27, left page, row 3, column 4. One band is the mean of the six printed half bands, made whole and turned at exact thirds, so the uneven lengths and tips of the print are evened. A white line 2.4 units wide stands on both sides of the upper band at each crossing.",
  source: { ...SHINSEN_MONCHO, frame: 27, place: { en: "left page, third row, fourth column from the right, 三ッ組くわ形", ja: "左頁、三段目、右から四列目「三ッ組くわ形」" }, read: "2026-12-22", vectorised: true },
  build,
});
