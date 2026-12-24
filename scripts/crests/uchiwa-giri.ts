import { MEIJI_MONCHO } from "./books.ts";
import { uchiwaGiriBuild } from "./drawn/uchiwa-giri.ts";
import { defineCrest } from "./util.ts";

export const uchiwaGiri = defineCrest({
  id: "uchiwa-giri",
  name: { en: "Round-fan paulownia", ja: "団扇桐" },
  reading: "うちわぎり",
  romaji: "uchiwa giri",
  frame: "none",
  motifs: [{ motif: "round-fan", count: 3, arrangement: "stacked" }],
  families: [],
  aliases: ["うちハきり"],
  source: {
    ...MEIJI_MONCHO,
    frame: 31,
    place: { en: "right page, second row, first column from the right: うちハきり", ja: "右頁、二段目、右から一列目「うちハきり」" },
    read: "2026-12-24",
    measured: true,
  },
  measured: "Read with half the width of the print at 96 units, the middle fan 44.4 units in radius and the side fans 40.3. The two halves, up to 3 units apart in the print, are exact mirrors, each mark the mean of the two. The handles of the side fans are read as crossing behind the middle handle, so that each flower on one side belongs to the fan on the other; their lines run together in the print on the left and break on the right, and here each handle is one straight bar 5.5 units wide. The three collars are one shape, and the side flowers are the middle one at 0.82 of its size. The lines between the parts are 2 units wide, and the small dots at the middle of each fan, the marks of a compass, are left out.",
  construction: {
    en: "Three round fans take the place of the paulownia's three leaves, the middle one lower and in front of the other two. A white line shows the collar where each fan meets its handle. The three handles rise like flower stalks and end in flowers of three round lobes. The middle handle stands upright, and the two from the side fans cross behind it.",
    ja: "桐の三枚の葉の代わりに、丸い団扇を三つ置いた紋です。中央の団扇を少し下げ、左右の団扇の手前に重ねます。団扇と柄の付け根の形は白い線で表します。三本の柄を花の茎のように上へ伸ばし、先を三つの丸い山のある花の形にします。中央の柄はまっすぐ立て、左右の柄はその後ろで交差させます。",
  },
  build: uchiwaGiriBuild,
});
