import { hanaKiriBuild } from "./drawn/kiri-flower.ts";
import { kiriGurumaBuild, kiriNoHanaGurumaBuild } from "./drawn/kiri-wheels.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const kiriGuruma = defineCrest({
  id: "kiri-guruma",
  name: { en: "Serrated paulownia wheel", ja: "桐車" },
  reading: "きりぐるま",
  romaji: "kiri guruma",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["きり車"],
  construction: { en: "Three toothed and veined leaves alternate with three sprigs around a round hub. The sprigs end in pointed buds.", ja: "刻みと葉脈のある葉三枚と花穂三本を、丸い軸のまわりに交互に置きます。花穂の先にはとがったつぼみをつけます。" },
  measured: "The three broad leaves point outward. The printed stems rise between the leaves and end in clusters with distinct points.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "left page, fourth row, first column from the right: きり車", ja: "左頁、四段目、右から一列目「きり車」" }, read: "2026-11-26", measured: true },
  build(c) {
    kiriGurumaBuild(c);
  },
});

export const kiriNoHanaGuruma = defineCrest({
  id: "kiri-no-hana-guruma",
  name: { en: "Paulownia wheel with inward flower spikes", ja: "桐の花車" },
  reading: "きりのはなぐるま",
  romaji: "kiri no hana guruma",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 6, arrangement: "radial" }],
  families: [],
  aliases: ["きりのとう車"],
  construction: {
    en: "Six broad leaves with three pairs of veins face out, each with a five-floret spike pointing in. The top leaf measures about 137 × 80 pixels in the cell, giving a width of 78 and a depth of 47 units.",
    ja: "三対の葉脈がある広い葉六枚を外へ向け、葉ごとに花を五つつけた花穂を内へ向けます。図の上の葉は横約137画素、縦約80画素で、作図では幅78、奥行き47単位です。",
  },
  note: {
    en: "The print's six spokes reach 155–167 pixels. Set them at 60° intervals and 95 units from the centre, with 2-unit veins and floret seams.",
    ja: "図の六枚の葉は中心から155〜167画素に達します。作図では60度ずつ回して95単位にそろえ、葉脈と花の間を幅2単位残しました。",
  },
  measured: "The cell gives the leaf length, width, shoulder curves and vein locations. Each 4-unit stalk is cut from the surrounding two floret pairs with 2 units of white on either side, ending at the inner bud. The regularised units are based on the mean of the six printed reaches, about 1.72 pixels to a unit.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "left page, first row, second column from the right: きりのとう車", ja: "左頁、一段目、右から二列目「きりのとう車」" }, read: "2026-12-09", measured: true },
  build(c) {
    kiriNoHanaGurumaBuild(c);
  },
});

export const hanaKiri = defineCrest({
  id: "hana-kiri",
  name: { en: "Star-flowered paulownia", ja: "花桐" },
  reading: "はなぎり",
  romaji: "hana giri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["花きり"],
  construction: { en: "Three pointed leaves meet at a round joint and spread below three stalks. The flowers are small stars, with five in the middle and three on each side.", ja: "先のとがった葉を丸い節の下に三枚広げ、上には花穂を三本立てます。星形の花を中央に五つ、左右に三つずつ置きます。" },
  measured: "The long leaves taper to points and carry straight alternating veins. Small stars at the top and the ends of the branches distinguish this print.",
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "right page, second row, first column from the right: 花きり", ja: "右頁、二段目、右から一列目「花きり」" }, read: "2026-11-26", measured: true },
  build(c) {
    hanaKiriBuild(c);
  },
});
