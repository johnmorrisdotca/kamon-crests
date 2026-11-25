// Crests of characters: the six characters of the Ishida crest.
import { R } from "../construct/geo.ts";
import { daiichiBuild } from "./drawn/daiichi.ts";
import { defineCrest, fam } from "./util.ts";

export const daiichiDaimanDaikichi = defineCrest({
  id: "daiichi-daiman-daikichi",
  name: { en: "Great one, great ten thousand, great luck", ja: "大一大万大吉" },
  reading: "だいいちだいまんだいきち",
  romaji: "daiichi daiman daikichi",
  frame: "none",
  motifs: [{ motif: "character", count: 6, arrangement: "triangle" }],
  families: [fam("Ishida", "石田", "いしだ")],
  aliases: ["ishida mitsunari", "mitsunari", "daiichi daiman daikichi", "石田三成", "大一大万大吉"],
  construction: {
    en: "The six characters 大一大万大吉 as the brush writes them, set in a block like the character 品: 大一 above, 大万 lower left and 大吉 lower right, with no ring. They are seven shapes, the strokes of a character running into one another, and every edge is a ruled line or an arc of a circle struck with a whole-number width.",
    ja: "筆で書いた六つの字「大一大万大吉」を、輪なしで、品の字のようにひとかたまりに組みます。上に「大一」、左下に「大万」、右下に「大吉」です。字は七つの形で、一つの字の中では画がつながっています。どの辺も、定規で引いた直線か、整数の幅で描いた円の弧です。",
  },
  measured: "The Wikimedia Commons picture 大一大万大吉.svg, read as the outline's positions in its own pixels and set so that its farthest ink touches the layout circle (the ink's smallest enclosing circle, 858 px across a 1280 by 1543 picture). Each stroke's edge was read as a run of positions and cut where it turns a corner; every run is a ruled line when its positions lie within half a unit of it, and otherwise an arc through its two ends, whose radius is the nearest whole number to that of the circle through three of its positions. The Commons picture Japanese Crest Daiichi Daiman Daikichi (1) sets the same six characters in the same block in a slimmer hand, and was looked at to check that this one reads as it does.",
  build(c) {
    daiichiBuild(c, "character", R);
  },
});
