import { tsuruIchoBishiBuild } from "./drawn/tsuru-icho-bishi.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const tsuruIchoBishi = defineCrest({
  id: "tsuru-icho-bishi",
  name: { en: "Vine ginkgo lozenge", ja: "蔓銀杏菱" },
  reading: "つるいちょうびし",
  romaji: "tsuru ichō bishi",
  frame: "none",
  motifs: [{ motif: "ginkgo", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["つるいてふびし"],
  source: { ...cell(5, "left page, second row, third column from the right: つるいてふびし", "左頁、二段目、右から三列目「つるいてふびし」"), read: "2026-12-23" },
  measured: "Read with the width of the print, 301 pixels, at 192 units; its height is then 130. The four printed quarters differ by up to 8 units in the scalloped edge and the veins, and each mark is their mean, so the drawing is alike on both axes. The four small loops at the notches are read as the round holes that end the clefts of the leaves, and are cut white with a white line to the edge. The small ticks at the inner ends of the vines are left out. The middle is a true circle of 12.4 units.",
  construction: {
    en: "Two ginkgo leaves spread left and right from a disc and make a lozenge. Each has a scalloped edge, two clefts that end in round holes, and five white veins. Above and below, two vines rise from the disc, bow outward and turn in at the top, where their round ends face each other across a white line.",
    ja: "中央の丸から左右に銀杏の葉を一枚ずつ広げ、菱の形にします。葉の縁は波形で、切れ込みを二つ入れ、奥を丸い穴にし、白い葉脈を五本入れます。上と下では、丸から二本の蔓が外へふくらんで伸び、先で内へ曲がり、丸い端が白い線をはさんで向かい合います。",
  },
  build: tsuruIchoBishiBuild,
});
