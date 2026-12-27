import { MEIJI_MONCHO } from "./books.ts";
import { chobanGiriBuild } from "./drawn/choban-giri.ts";
import { defineCrest } from "./util.ts";

export const chobanGiri = defineCrest({
  id: "choban-giri",
  name: { en: "Gong-plate paulownia", ja: "打板桐" },
  reading: "ちょうばんぎり",
  romaji: "chōban giri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["ちやうはんきり"],
  source: { ...MEIJI_MONCHO, frame: 12, place: { en: "left page, second row, fifth column from the right: ちやうはんきり", ja: "左頁、二段目、右から五列目「ちやうはんきり」" }, read: "2026-12-27", measured: true },
  measured: "The print is about 307 pixels across and 295 high. There are three small openings in the crown, one upright and two pointing inwards. The space below the two curls is solid. The outer skirt has three steps on either side of its rounded foot. The left side has a broken line at the lowest step and the right side is broader. The curves are paired at their mean width, using the clear right step to complete the left one. The single inner contour leaves a white gap 5.5 units wide between the curls.",
  construction: {
    en: "A pointed crown with three white openings rises above two inward curls. Leave a white line of even width from one curl around the scalloped foot to the other. The middle below the curls is solid.",
    ja: "先のとがった頂に白い穴を三つ空け、その下に内へ巻く形を二つ置きます。一方の巻きから下の丸い段に沿って、もう一方の巻きまで同じ幅の白い線を残します。二つの巻きの下の中央は塗りつぶします。",
  },
  build: chobanGiriBuild,
});
