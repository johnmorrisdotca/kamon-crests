import { mukoOmodakaBuild } from "./drawn/muko-omodaka.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const mukoOmodaka = defineCrest({
  id: "muko-omodaka",
  name: { en: "Front-facing water plantain", ja: "向こう沢瀉" },
  reading: "むこうおもだか",
  romaji: "mukō omodaka",
  frame: "none",
  motifs: [{ motif: "sword-leaf", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["むかふおもだか"],
  construction: {
    en: "A leaf of three pointed lobes seen from the front, a third of a turn apart, each edge an arc. A thin white rib runs from a small round in the middle to near the tip of each lobe. In each notch between two lobes the tip of a leaf behind shows, a thin white clear of the lobes, with a white rib of its own.",
    ja: "先のとがった三つの裂片を持つ葉を、正面から見た形です。裂片は3分の1回転ずつ回して並べ、縁はどれも弧で作図します。真ん中の小さな丸から各裂片の先の近くまで、細い白い葉脈を引きます。裂片と裂片の間の切れ込みごとに、後ろの葉の先を、細い白を残して見せ、それぞれに白い葉脈を引きます。",
  },
  measured:
    "From the cell, with the tips of the lobes at 94: the three lobe tips and the three tips of the leaves behind all stand 93 to 95 from the centre, a sixth of a turn apart (ours 94). The notches between the lobes stand about 41 from the centre (ours 41). A lobe's edge bows 5 to 9 out from the straight line between tip and notch, more on some edges than others; ours bows 7.5 on every edge, an arc of radius 115. A leaf behind is about 64 across where the lobes cover it, 54 from the centre; ours is a lens of two arcs of radius 57.5, 66 across at its widest. The round in the middle is about 4 in radius (ours 5, with a dot of 2.5 left in it). White lines are 2.5 wide; the print's ruled lines are about 2.",
  source: { ...SHINSEN_MONCHO, frame: 14, place: { en: "left page, third row, second column from the right: むかふおもだか", ja: "左頁、三段目、右から二列目「むかふおもだか」" }, read: "2026-12-06", measured: true },
  build(c) {
    mukoOmodakaBuild(c);
  },
});
