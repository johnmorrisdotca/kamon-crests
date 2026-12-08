import { chuwaNiOniTsutaBuild } from "./drawn/tsuta-arrangements.ts";
import { oniTsutaBuild } from "./drawn/oni-tsuta.ts";
import { chukageTsutaBuild } from "./drawn/chukage-tsuta.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const oniTsuta = defineCrest({
  id: "oni-tsuta",
  name: { en: "Ogre ivy", ja: "鬼蔦" },
  reading: "おにつた",
  romaji: "oni tsuta",
  frame: "none",
  motifs: [{ motif: "ivy", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["鬼つた", "demon ivy"],
  construction: {
    en: "Five pointed lobes meet around a round joint. The paired upper and side lobes mirror across the downward lobe's midrib.",
    ja: "とがった五つの裂片を丸い節のまわりに集めます。上と横の裂片は、下の裂片の主脈を軸にして左右対称に置きます。",
  },
  note: {
    en: "The print's left and right reaches are about 159 and 164 pixels. Set them equally, with a 2-unit white seam where the lobes overlap.",
    ja: "図の左右の幅は軸から約159画素と164画素です。作図では左右をそろえ、裂片が重なるところに幅2単位の白を残しました。",
  },
  measured: "The cell gives the tips, angular bays, scalloped shoulders and fan of veins. The unit is 0.55 per print pixel, with the layout centred at (175, 160); the printed joint gives the 7-unit disc and the veins measure about 2 units as drawn.",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "left page, second row, first column from the right: 鬼つた", ja: "左頁、二段目、右から一列目「鬼つた」" }, read: "2026-12-09", measured: true },
  build(c) {
    oniTsutaBuild(c);
  },
});

export const chukageTsuta = defineCrest({
  id: "chukage-tsuta",
  name: { en: "Mid-shadow ivy", ja: "中陰蔦" },
  reading: "ちゅうかげつた",
  romaji: "chūkage tsuta",
  frame: "none",
  motifs: [{ motif: "ivy", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["中かげつた"],
  construction: {
    en: "A scalloped border surrounds five open panels. The paired panels mirror around the round joint and the lower lobe.",
    ja: "丸く刻んだ縁が、白く抜いた五つの裂片を囲みます。丸い節と下の裂片を軸に、左右の白抜きを対称に置きます。",
  },
  note: {
    en: "The print's joint stands about 5 pixels left of the outline's midpoint. Centre it and preserve the two small shoulders on the lower panel.",
    ja: "図の丸い節は外形の中央より約5画素左にあります。作図では中央に置き、下の白抜きの小さな丸みを左右に残しました。",
  },
  measured: "The leaf is about 305 pixels wide and 270 high in this cell. Set its scale at .59 units per pixel and read the scallops and the five open panels from its outline. The printed circle gives the joint a radius of 10.7 units.",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "left page, first row, second column from the right: 中かげつた", ja: "左頁、一段目、右から二列目「中かげつた」" }, read: "2026-12-09", measured: true },
  build(c) {
    chukageTsutaBuild(c);
  },
});

export const chuwaNiOniTsuta = defineCrest({
  id: "chuwa-ni-oni-tsuta",
  name: { en: "Demon ivy in a medium ring", ja: "中輪鬼蔦" },
  reading: "ちゅうわおにつた",
  romaji: "chūwa oni tsuta",
  frame: "ring-medium",
  motifs: [{ motif: "ivy", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["中ワおにつた"],
  construction: { en: "Five jagged, veined lobes keep their points inside a medium enclosing ring.", ja: "中輪の内側に、筋のついた五つのとがった蔦の葉を収めます。" },
  measured: "The thin veins and crossed edge points share the dimensions of the matching plain book cell.",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "left page, first row, third column from the right: 中ワおにつた", ja: "左頁、一段目、右から三列目「中ワおにつた」" }, read: "2026-11-26", measured: true },
  build(c) {
    chuwaNiOniTsutaBuild(c, c.ring("ring-medium"));
  },
});
