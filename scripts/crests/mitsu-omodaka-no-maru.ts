import { SHINSEN_MONCHO } from "./books.ts";
import { mitsuOmodakaNoMaruBuild } from "./drawn/mitsu-omodaka-no-maru.ts";
import { defineCrest } from "./util.ts";

export const mitsuOmodakaNoMaru = defineCrest({
  id: "mitsu-omodaka-no-maru",
  name: { en: "Three water plantains in a round", ja: "三つ沢瀉の丸" },
  reading: "みつおもだかのまる",
  romaji: "mitsu omodaka no maru",
  frame: "none",
  motifs: [{ motif: "sword-leaf", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッおもだか丸"],
  construction: {
    en: "Three water plantain leaves stand round a solid disc, a third of a turn apart, and the tips of their long lobes meet. Three stalks run from the disc to each leaf. From the two outer notches of each leaf a curved sprig follows the round, with a flower at its end, three flowers outside it and two inside; a white line parts the sprig from the leaf. One leaf is struck with its stalks and sprigs and then turned by exact thirds.",
    ja: "丸い中心のまわりに、三枚の沢瀉の葉を3分の1回転ずつ回して置き、長い裂片の先どうしを合わせます。中心からそれぞれの葉へ、茎を三本ずつ伸ばします。葉の外側の二つの切れ込みから、丸い形に沿って曲がる花の枝を一本ずつ出し、先に一つ、外側に三つ、内側に二つの花を付けます。枝と葉の間は細く白く抜きます。葉一枚を茎と枝と一緒に作図し、3分の1回転ずつ正確に回します。",
  },
  measured: "Read on the middle of the printed lines, 1.5 pixels of the full-size scan to the unit, about the middle of the disc. The three leaves and six sprigs were turned on to one another and averaged. A leaf's short lobe reaches 95 from the centre, its small round stands at 55, its outer notches 15.7 to each side at 61, and its long tips at 47.5, where they meet the next leaf's. In the print two pairs of tips meet and the lowest pair stands about 6 apart; here all three meet. The upper leaf is printed about 4 left of the middle. The disc is 10.5 in radius, drawn in outline in the print and solid here, with a white line between it and the stalks. A flower is three equal circles; the print's end flowers are larger, as here. The two inner flowers of each sprig were moved out 1 to 2 units to clear the white line. White lines are 1.8 wide.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 14,
    place: { en: "left page, first row, second column from the right: 三ッおもだか丸", ja: "左頁、一段目、右から二列目「三ッおもだか丸」" },
    read: "2026-12-22",
    measured: true,
  },
  build: mitsuOmodakaNoMaruBuild,
});
