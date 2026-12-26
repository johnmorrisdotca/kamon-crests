import { MEIJI_MONCHO } from "./books.ts";
import { maruNiMitsuChaNoMiBuild } from "./drawn/maru-ni-mitsu-cha-no-mi.ts";
import { defineCrest } from "./util.ts";

export const maruNiMitsuChaNoMi = defineCrest({
  id: "maru-ni-mitsu-cha-no-mi",
  name: { en: "Three tea fruits in a circle", ja: "丸に三つ茶の実" },
  reading: "まるにみつちゃのみ",
  romaji: "maru ni mitsu cha no mi",
  frame: "ring-medium",
  motifs: [{ motif: "tea-fruit", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["りんとうくるま","竜胆車"],
  source: { ...MEIJI_MONCHO, frame: 14, place: { en: "right page, first row, fourth column from the right: りんとうくるま", ja: "右頁、一段目、右から四列目「りんとうくるま」" }, read: "2026-12-26", measured: true },
  measured: "Frame 14, about 1.5 pixels per unit. The printed label reads gentian wheel. The three fruits have the same caps, short stalks and hooked folds as the tea fruits in the adjoining cells. There are no leaves. The printed ring is about 10 wide and the stalks touch it. Each fruit is about 80 across. The lobes are paired and the fruits spaced at thirds. The family's medium ring is 16.8 wide. The group is scaled uniformly from radius 82.9 to 75.7 to leave 3.5 of white inside the ring.",
  construction: {
    en: "Three tea fruits point inwards inside a ring. Each has a short stalk facing the ring, a rounded cap towards the centre and a pair of white hooks on either side of a pointed fold.",
    ja: "輪の中に三つの茶の実を中央へ向けて並べます。どの実も輪のほうに短い茎を、中央のほうに丸い先を付け、とがった折れ目の左右に白い鉤形を一つずつ入れます。",
  },
  build: maruNiMitsuChaNoMiBuild,
});
