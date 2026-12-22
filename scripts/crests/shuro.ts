import { SHINSEN_MONCHO } from "./books.ts";
import { shuroBuild } from "./drawn/shuro.ts";
import { defineCrest } from "./util.ts";

export const shuro = defineCrest({
  id: "shuro",
  name: { en: "Palm leaf", ja: "棕櫚" },
  reading: "しゅろ",
  romaji: "shuro",
  frame: "none",
  motifs: [{ motif: "palm", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["しゆろ"],
  construction: {
    en: "Fourteen leaflets spread from the top of a short stem, seven on each side, the same on both sides. Every leaflet is the same narrow blade with a pointed tip and a white midrib; they grow shorter toward the bottom, where the lowest pair lie almost flat. Their roots meet a five-sided cap with its point upward, on a stem that flares to a flat foot.",
    ja: "短い柄の先から、細い葉を左右対称に七枚ずつ広げます。葉はどれも同じ、先のとがった細長い形で、真ん中に白い筋を一本入れます。葉は下のものほど短く、いちばん下の二枚はほぼ横に寝ます。葉の付け根は、先を上に向けた五角形の要に集まり、その下の柄はすそを広げて、平らな足になります。",
  },
  measured: "Measured from the book's cell, turned back by the 2.3 degrees the drawing leans, at the book's own scale: 1.62 pixels of the frame to one of the package's units, read from the outer circle of 抱き棕櫚 in the same frame taken as the layout circle of radius 96, so the leaf stands from its foot 91.8 down to its top tips 90.6 up. Each line is read where the print's line runs down its middle, and the two halves are averaged (the print's right half spreads up to 6 units wider than its left at the lower leaflets; higher up the two sides differ by 2 or 3 either way). The seven tips of a side stand 15.3 out and 90.6 up, 44.4 and 82, 69.2 and 66, 87.5 and 32.6, 92.3 and 3.1, 88.4 out and 38.2 down, and 76.5 out and 66.5 down. Their roots lie on the hub's outline at 2.5 out and 52.4 down, 6.8 and 55.2 down, 10.9 and 57.9 down, 12.3 and 59 down, 12.6 and 61.5 down, 12.9 and 64 down, and 13.3 and 67 down. The leaflets stand where the print puts them, about 5, 15, 25, 39, 51, 71 and 89.5 degrees from the upright, not evenly spaced, since the cell opens its lower leaflets out. What was read as the intent: every leaflet is one blade, 19.5 wide (the print's run 17 to 20 near their tips), its tip a pointed arch of arcs one and a half half-widths in radius, narrowing evenly to a sixth of its width at the root; the print draws the lowest pair a little blunter and fuller, and here they take the same blade. The white midrib stops two thirds of the width, 12.7, short of the tip, as the print's inner line does (12 to 14), and runs to the root. Neighbouring leaflets and the hub are parted by the package's hair of white, 1.6. The hub is a five-sided cap, its point 50.8 down, its shoulders 12.3 out and 58.8 down and its lower corners 13.6 out and 67.1 down; the stem steps in to 8.6 out at 70.2 down, runs straight to 84.4 down and flares on arcs of radius 9 to a foot 32 wide at 91.8 down. The book's leaf is an outline with a black line inside each leaflet; here each leaflet is black and its line white.",
  source: { ...SHINSEN_MONCHO, frame: 42, place: { en: "left page, third row, third column from the right: しゆろ", ja: "左頁、三段目、右から三列目「しゆろ」" }, read: "2026-12-07", measured: true },
  build: shuroBuild,
});
