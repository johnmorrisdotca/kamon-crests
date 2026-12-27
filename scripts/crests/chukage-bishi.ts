import { MEIJI_MONCHO } from "./books.ts";
import { chukageBishiBuild } from "./drawn/chukage-bishi.ts";
import { defineCrest } from "./util.ts";

export const chukageBishi = defineCrest({
  id: "chukage-bishi",
  name: { en: "Outlined lozenge", ja: "中陰菱" },
  reading: "ちゅうかげびし",
  romaji: "chukage bishi",
  frame: "none",
  motifs: [{ motif: "diamond", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["中蔭ひし"],
  source: { ...MEIJI_MONCHO, frame: 42, place: { en: "left page, second row, fourth column from the right: 中蔭ひし", ja: "左頁、二段目、右から四列目「中蔭ひし」" }, read: "2026-12-27", measured: true },
  measured: "The outside is about 326 by 232 pixels and the opening 190 by 135. Both are cut by the same upright and level lines here. In print the top and bottom of the opening are about 13 pixels apart sideways. Their mean sets the upright, and the sides are made parallel, with the opening 56 units out and about 40 up and down against 96 and 68 outside.",
  construction: {
    en: "One broad band forms a lozenge around a white lozenge. The two share a centre, with their side corners farther out than their top and bottom corners.",
    ja: "幅の広い帯で菱を一つ作り、内側を菱形に白く抜きます。二つの菱の中心をそろえ、どちらも上下の角より左右の角を遠くに置きます。",
  },
  build: chukageBishiBuild,
});
