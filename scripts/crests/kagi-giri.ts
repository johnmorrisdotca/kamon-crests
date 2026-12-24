import { MEIJI_MONCHO } from "./books.ts";
import { kagiGiriBuild } from "./drawn/kagi-giri.ts";
import { defineCrest } from "./util.ts";

export const kagiGiri = defineCrest({
  id: "kagi-giri",
  name: { en: "Key paulownia", ja: "鍵桐" },
  reading: "かぎぎり",
  romaji: "kagi giri",
  frame: "none",
  motifs: [{ motif: "key", count: 3, arrangement: "rows" }],
  families: [],
  aliases: ["鍵きり"],
  source: {
    ...MEIJI_MONCHO,
    frame: 20,
    place: { en: "right page, second row, second column from the right: 鍵きり", ja: "右頁、二段目、右から二列目「鍵きり」" },
    read: "2026-12-24",
    measured: true,
  },
  measured: "Read with half the width of the print at 96 units. The three bows, up to 2 units out of round and out of size in the print, are drawn as equal circles, 43.6 units to the outer edge and 31.6 to the inner, 52.4 apart on one level line; the print slopes about 2 degrees down to the right. Where two bows cross, the one on the left lies on top below and the one on the right on top above, as printed. The two side keys are exact mirrors, each mark the mean of the two, which moves each shaft about 6 units from its printed place. The bit marks of the tall middle key point to the right, as printed. The line the print draws between a bow and its shaft is a white line 2 units wide, as are the lines where the bows cross.",
  construction: {
    en: "Three keys stand side by side in the shape of a paulownia. Their large round bows are linked in a row like a chain in place of the leaves: where two bows cross, the right one lies on top at the upper crossing and the left one at the lower. A flat shaft with two square teeth rises from each bow in place of a flower stalk, the middle one the tallest. The teeth of the left key point to the left, and those of the other two to the right.",
    ja: "三本の鍵を立てて並べ、桐の形にした紋です。葉の代わりに、鍵の大きな丸い持ち手を鎖のように横一列につなぎます。輪が交わる所では、上の交わりは右の輪を手前に、下の交わりは左の輪を手前にします。花の代わりに、四角い歯が二つある平たい軸を輪の上に一本ずつ立て、中央をいちばん高くします。左の鍵の歯は左へ、ほかの二本の歯は右へ向けます。",
  },
  build: kagiGiriBuild,
});
