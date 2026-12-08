import { SHINSEN_MONCHO } from "./books.ts";
import { gunbaiUchiwaBuild } from "./drawn/gunbai-uchiwa.ts";
import { nakatsuUchiwaBuild } from "./drawn/nakatsu-uchiwa.ts";
import { tsuruUchiwaBuild } from "./drawn/tsuru-uchiwa.ts";
import { defineCrest } from "./util.ts";

export const nakatsuUchiwa = defineCrest({
  id: "nakatsu-uchiwa",
  name: { en: "Nakatsu round fan", ja: "中津団扇" },
  reading: "なかつうちわ",
  romaji: "nakatsu uchiwa",
  frame: "none",
  motifs: [{ motif: "round-fan", count: 1, arrangement: "single" }, { motif: "pine", count: 10, arrangement: "rows" }],
  families: [],
  aliases: ["中津うちは"],
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "left page, third row, fourth column from the right: 中津うちは", ja: "左頁、三段目、右から四列目「中津うちは」" }, read: "2026-11-27", measured: true },
  measured: "One upright handle divides the two rounded paper faces. Each retains a separate narrow rim and five evenly spaced pine crowns with spreading feet. The two sides are balanced at the central handle.",
  construction: {
    en: "Rule a central handle and strike a matching face on either side. Leave a narrow white seam inside each rim. Place five pines from top to bottom on each face and rule the strokes on their crowns.",
    ja: "中央の柄を引き、左右同じ地紙を弧で打ちます。ふちの内側には細い白筋を残します。各面に松を上から五つ置き、松葉の筋を引きます。",
  },
  build: nakatsuUchiwaBuild,
});

export const tsuruUchiwa = defineCrest({
  id: "tsuru-uchiwa",
  name: { en: "Round fan with a leafy vine", ja: "蔓団扇" },
  reading: "つるうちわ",
  romaji: "tsuru uchiwa",
  frame: "none",
  motifs: [{ motif: "round-fan", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["団扇", "うちは"],
  note: {
    en: "The book calls this simply うちは. Its paper carries a two-leaf vine.",
    ja: "紋帳では「うちは」と書かれています。地紙には二枚の葉のついた蔓があります。",
  },
  construction: {
    en: "A rounded paper face joins an upright handle with a rounded foot. The socket has bowed shoulders and a pointed cap. On the paper a stem runs from a fork at the left and branches to leaves measured separately, with their fine curved veins. The frame of the fan is made bilateral about the handle, and the leaf positions keep the print's asymmetry.",
    ja: "丸い地紙の下に、先を丸めたまっすぐな柄をつなぎます。柄の付け根は両肩が弧になり、中央はとがります。地紙の左にある二股から蔓が伸び、細い曲線の葉脈のある二枚の葉に分かれます。地紙と柄は左右対称にそろえ、二枚の葉は紋帳のとおり別々に測って置きます。",
  },
  measured: "Frame 26 at the middle of the printed lines, with the handle's axis at crop x = 162. The paper is about 273 pixels wide and 234 high, the handle 24 wide and about 70 below the paper. The handle ends in a semicircle of radius 12. The two paper shoulders differ in reach by about 8 pixels and are made equal. The opening at the root of the handle is about 138 wide and rises 26 from its ends to its point. The blades are approximately 82 by 79 and 68 by 69 pixels and retain their different profiles. The long stem is about 6 to 9 wide in the print, rounded to 7, with its upper branch at 6. The drawn veins and socket line are 3.2 and 3.7 pixels. The drawing uses 0.61 page units to one pixel.",
  source: { ...SHINSEN_MONCHO, frame: 26, place: { en: "right page, third row, second column from the right: うちは", ja: "右頁、三段目、右から二列目「うちは」" }, read: "2026-12-09", measured: true },
  build: tsuruUchiwaBuild,
});

export const gunbaiUchiwa = defineCrest({
  id: "gunbai-uchiwa",
  name: { en: "War fan", ja: "軍配団扇" },
  reading: "ぐんばいうちわ",
  romaji: "gunbai uchiwa",
  frame: "none",
  motifs: [{ motif: "war-fan", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["ぐんばいうちは", "signal fan", "military fan"],
  note: {
    en: "The book's unframed war fan has two curling lobes. Their cords end in separately measured tassels.",
    ja: "紋帳の輪のない軍配団扇は、両側が巻いています。紐の先の房はそれぞれ測りました。",
  },
  construction: {
    en: "Two lobes of the fan blade curve around the diagonal joining the two end tabs. Each lobe uses the curved edges read from its own side of the print. The cord loops pass behind the lobes and a separate lacing with seven eyelets runs between them. Tassels at the upper right and bottom retain their differently shaped heads.",
    ja: "扇の左右が、両端の飾りを結ぶ斜めの線をはさんで巻いています。左右の外側と内側の弧は、それぞれ紋帳の線を測って引きます。輪になった紐は扇の後ろを通り、間には七つの穴を通る紐があります。右上と下の房は、別々の形を残しています。",
  },
  measured: "The centre of the two rounded lobes is about (144, 164) pixels in the crop, with the left and right extremes about 123 and 115 pixels away on opposite diagonals. The two curling bands were measured separately: the upper reaches crop y = 37 pixels and the lower y = 282. Their bands run 12 to 17 pixels wide along their widest curved edges. The seven open points of the diagonal fastening stand where they do in the cell and are regularised to 9-pixel outer and 4.5-pixel inner radii. The 4.5-pixel cords and the tapered tassels are taken from the crop, with the ends made continuous at the lower loops. The design is scaled at 0.506 page units per pixel.",
  source: { ...SHINSEN_MONCHO, frame: 26, place: { en: "right page, fourth row, first column from the right: ぐんばいうちは", ja: "右頁、四段目、右から一列目「ぐんばいうちは」" }, read: "2026-12-09", measured: true },
  build: gunbaiUchiwaBuild,
});
