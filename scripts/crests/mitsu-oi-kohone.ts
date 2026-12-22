import { SHINSEN_MONCHO } from "./books.ts";
import { mitsuOiKohoneBuild } from "./traced/mitsu-oi-kohone.ts";
import { defineCrest } from "./util.ts";

export const mitsuOiKohone = defineCrest({
  id: "mitsu-oi-kohone",
  name: { en: "Three chasing spatterdocks", ja: "三つ追い河骨" },
  reading: "みつおいこうほね",
  romaji: "mitsu oi kōhone",
  frame: "none",
  motifs: [{ motif: "spatterdock", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッおひこうほね"],
  construction: {
    en: "Three long spatterdock leaves chase one another counterclockwise round a small disc. From the disc each stalk runs out, bends round the tip of the leaf that follows and comes back into the cleft of its own leaf. A white midrib tapers to the tip, white veins cut each side into teeth, and two small curls sit at the foot.",
    ja: "小さな丸のまわりを、細長い河骨の葉が三枚、反時計回りに追いかけます。茎は丸から外へ伸び、後ろの葉の先を回り込むように曲がって、自分の葉の付け根に入ります。葉には先へ細くなる白い中肋と、縁まで届く白い葉脈を入れ、付け根に小さな巻きを二つ置きます。",
  },
  measured: "Vectorised from the middle of the printed lines, 1.67 pixels of the full-size scan to the unit. The three leaves differ in the print. The outline drawn is two thirds the upper leaf, the clearest, and one third the mean of the three; it is turned by exact thirds, so the two lower leaves stand up to a few units off their printed places. The print cuts the leaf into teeth with a pair of lines each; here one white line parts each tooth from the next, and they are evenly spaced. The disc is 27.4 across and solid.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 33,
    place: { en: "right page, third row, third column from the right: 三ッおひこうほね", ja: "右頁、三段目、右から三列目「三ッおひこうほね」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: mitsuOiKohoneBuild,
});
