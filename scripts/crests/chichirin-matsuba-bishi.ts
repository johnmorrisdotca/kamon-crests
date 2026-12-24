import { SHINSEN_MONCHO } from "./books.ts";
import { chichirinMatsubaBishiBuild } from "./traced/chichirin-matsuba-bishi.ts";
import { defineCrest } from "./util.ts";

export const chichirinMatsubaBishi = defineCrest({
  id: "chichirin-matsuba-bishi",
  name: { en: "Pine-cone and pine-needle diamond", ja: "ちちりん松葉菱" },
  reading: "ちちりんまつばびし",
  romaji: "chichirin matsuba bishi",
  frame: "none",
  motifs: [{ motif: "pine", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["ちゝりん松ばひし"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 31,
    place: { en: "right page, second row, second column from the right: ちゝりん松ばひし", ja: "右頁、二段目、右から二列目「ちゝりん松ばひし」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "A pair of pine needles spreads from a flared foot at the top and another from one at the foot of the crest, and their tips meet at the two sides to make a diamond. Inside, a small pine cone hangs from each foot, and the three buds of each cone point to the middle. In the print the halves differ by two or three units, the needle tips run together at the sides and the small scales are uneven; here one quarter is averaged and repeated, a white line parts the tips, and each cone has fourteen scales in regular rows.",
  construction: {
    en: "Draw the lower half: a flared foot, two needles bending out to the ends of the level line, and a small cone of pointed scales with three buds on its top. Make its two sides even, and turn it half way round for the upper half.",
    ja: "下半分を描きます。広がった根元から二本の松葉を左右の端まで曲げて伸ばし、間に、尖ったうろこを重ねた小さな松かさを置いて、先に芽を三つ付けます。左右を同じ形にし、半回転させて上半分にします。",
  },
  build: chichirinMatsubaBishiBuild,
});
