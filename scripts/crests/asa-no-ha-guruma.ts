import { asaNoHaGurumaBuild } from "./drawn/asa-no-ha-guruma.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const asaNoHaGuruma = defineCrest({
  id: "asa-no-ha-guruma",
  name: { en: "Hemp-leaf wheel", ja: "麻の葉車" },
  reading: "あさのはぐるま",
  romaji: "asa no ha guruma",
  frame: "none",
  motifs: [{ motif: "hemp-leaf", count: 6, arrangement: "ring" }],
  families: [],
  aliases: ["あさの葉くるま"],
  construction: {
    en: "Three thin lines cross at the centre, a sixth of a turn apart. Six more make a six-pointed star about the centre and run on past its points, and two more at each point close a kite on the end of every spoke.",
    ja: "中心で交わる細い線を三本、6分の1回転ずつ回して引きます。さらに六本の線で、中心のまわりに六つの先を持つ星形を作り、その線を先の外まで延ばします。先ごとに線を二本足して、輻の先に凧形を閉じます。",
  },
  measured:
    "From the cell: the star's points stand 42 to 55 units from the centre (ours 47), the kites' side corners 69 to 77 (ours 73) and their tips 90 to 96 (ours 92). The print is wider than it is tall; ours is the same six ways. The print's lines are about 2 wide; ours are 3.",
  source: { ...SHINSEN_MONCHO, frame: 35, place: { en: "right page, first row, second column from the right: あさの葉くるま", ja: "右頁、一段目、右から二列目「あさの葉くるま」" }, read: "2026-12-06", measured: true },
  build(c) {
    asaNoHaGurumaBuild(c);
  },
});
