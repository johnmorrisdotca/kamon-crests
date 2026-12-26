import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { kokumochiMitsuFundoRyokakeBuild } from "./drawn/kokumochi-mitsu-fundo-ryokake.ts";
import { tsukigataFundoBuild } from "./drawn/tsukigata-fundo.ts";
import { chukageFundoBuild, hanaFundoBuild, kokumochiMitsuFundoBuild, maruNiHanaFundoBuild } from "./drawn/fundo.ts";
import { kasaneMitsuFundoBuild } from "./drawn/kasane-mitsu-fundo.ts";
import { defineCrest } from "./util.ts";

export const chukageFundo = defineCrest({
  id: "chukage-fundo",
  name: { en: "Outlined scale weight", ja: "中陰分銅" },
  reading: "ちゅうかげふんどう",
  romaji: "chukage fundo",
  frame: "none",
  motifs: [{ motif: "weight", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["中かげふん銅"],
  construction: {
    en: "Cut a round notch into each side of the disc. Leave a large white opening inside, following the outer circle and the two notches to form a broad black outline.",
    ja: "円盤の左右を円で欠き取り、外周と二つの欠けに沿って内側を大きく白く抜き、太い輪郭を残します。",
  },
  measured: "The cell's outer and inner arcs measure about 151 and 127 in radius. Each side notch is about 44 in radius, and the larger arcs around the notches are about 64, with centres about 109 from the middle. On the 96-radius layout these round to 81, 28, 41 and 69, with exact left-right and top-bottom symmetry.",
  source: { ...SHINSEN_MONCHO, frame: 33, place: { en: "right page, first row, first column from the right: 中かげふん銅", ja: "右頁、一段目、右から一列目「中かげふん銅」" }, read: "2026-11-27", measured: true },
  build: chukageFundoBuild,
});

export const maruNiHanaFundo = defineCrest({
  id: "maru-ni-hana-fundo",
  name: { en: "Flower scale weight in a circle", ja: "丸に花分銅" },
  reading: "まるにはなふんどう",
  romaji: "maru ni hana fundo",
  frame: "ring-medium",
  motifs: [{ motif: "weight", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸に花ふんどう"],
  construction: {
    en: "A balance weight with circular scallops above and below and a rounded notch on either side sits inside a plain ring.",
    ja: "上下に円弧の花弁を並べ、左右を円で欠き取った分銅を、丸い輪の中に収めます。",
  },
  measured: "Inside the cell's ring, the weight is about 124 in radius. The side bites have a radius of about 50 and their centres lie about 83 from the middle. Twelve regularly spaced arcs set the simpler scallops in the frame.",
  source: { ...SHINSEN_MONCHO, frame: 33, place: { en: "right page, second row, first column from the right: 丸に花ふんどう", ja: "右頁、二段目、右から一列目「丸に花ふんどう」" }, read: "2026-11-26", measured: true },
  build: maruNiHanaFundoBuild,
});

export const hanaFundo = defineCrest({
  id: "hana-fundo",
  name: { en: "Flower scale weight", ja: "花分銅" },
  reading: "はなふんどう",
  romaji: "hana fundo",
  frame: "none",
  motifs: [{ motif: "weight", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["花ふんどう"],
  construction: {
    en: "The two side notches cut into the scalloped edge of a balance weight. At each shoulder a pair of fine curls turns inward.",
    ja: "花弁のある分銅の左右を円で欠き取ります。それぞれの肩には、内側へ巻く細い渦を二つずつ入れます。",
  },
  measured: "The printed design has a radius of about 150 out to the scallops. The side bites have a radius of about 44 and centres about 108 out. The four paired curls are set on the shoulders, with arcs about 10 or 11 in radius in the print, reduced in the drawing with its other proportions.",
  source: { ...SHINSEN_MONCHO, frame: 33, place: { en: "right page, third row, first column from the right: 花ふんどう", ja: "右頁、三段目、右から一列目「花ふんどう」" }, read: "2026-11-26", measured: true },
  build: hanaFundoBuild,
});

export const kokumochiMitsuFundo = defineCrest({
  id: "kokumochi-mitsu-fundo",
  name: { en: "Three scale weights on a black disc", ja: "石持ち三つ分銅" },
  reading: "こくもちみつふんどう",
  romaji: "kokumochi mitsu fundo",
  frame: "none",
  motifs: [{ motif: "weight", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["石持三ッふん銅", "石持三ッふんどう"],
  construction: {
    en: "Strike a black disc. Open three equal white circles inside it, one above two, leaving narrow black joins between the circles and around the outside.",
    ja: "黒い円を打ち、その中に同じ大きさの白い円を上に一つ、下に二つ抜きます。白い円の間と外周に細い黒地を残します。",
  },
  measured: "Each printed round weight is a little less than half the diameter of the outer disc. Their centres form an almost regular triangle. Equal compass settings retain the three near-tangent openings and the slim edge around them.",
  source: { ...SHINSEN_MONCHO, frame: 33, place: { en: "right page, fourth row, first column from the right: 石持三ッふん銅", ja: "右頁、四段目、右から一列目「石持三ッふん銅」" }, read: "2026-11-27", measured: true },
  build: kokumochiMitsuFundoBuild,
});

export const kanawaFundo = defineCrest({
  id: "kanawa-fundo",
  name: { en: "Metal-ring scale weights", ja: "金輪分銅" },
  reading: "かなわふんどう",
  romaji: "kanawa fundō",
  frame: "none",
  motifs: [{ motif: "weight", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["かなワふんどう"],
  construction: {
    en: "Each weight is a disc with a round notch cut into each end. Three of them stand a third of a turn apart, with their inner notches falling together on the middle of the crest as one round opening. Each weight lies over the next one round, and a white line follows its round edge where it crosses the weight beneath.",
    ja: "円盤の両端を丸く欠き取った分銅を三つ、三分の一回転ずつ回して重ねます。内側の欠けは紋の中心で一つに重なり、丸いあきになります。どの分銅も次の分銅の上に重なり、下の分銅を横切るところでは、丸いふちに沿って白い線を入れます。",
  },
  measured: "In a crop whose corner is at (290, 890) of the full-size frame, the three round bodies are about 88 pixels in radius, with their centres about 73 pixels from the middle of the figure at (168, 174); the notches are about 26 pixels in radius, the inner one on the middle and the outer one as far beyond the body's centre. At 0.57 units to the pixel these are set to 50, 42 and 15 units, so the outer notch circles stay on the page. The print's three weights differ by several pixels and lean about 6 degrees; here they are exact copies with one upright. The upper weight lies over the lower left, the lower left over the lower right, and the lower right over the upper. The white line is 1.65 units.",
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "left page, third row, fourth column from the right: かなワふんどう", ja: "左頁、三段目、右から四列目「かなワふんどう」" }, read: "2026-12-21", measured: true },
  build: kasaneMitsuFundoBuild,
});

export const tsukigataFundo = defineCrest({
  id: "tsukigata-fundo",
  name: { en: "Crescent scale weight", ja: "月形分銅" },
  reading: "つきがたふんどう",
  romaji: "tsukigata fundo",
  frame: "none",
  motifs: [{ motif: "weight", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["月がたぶん銅"],
  source: { ...MEIJI_MONCHO, frame: 35, place: { en: "left page, first row, third column from the right: 月がたぶん銅", ja: "左頁、一段目、右から三列目「月がたぶん銅」" }, read: "2026-12-26", measured: true },
  measured: "The disc measures about 164 pixels in radius. On a radius of 96 the larger side arcs have radii of 34 and 35, the smaller ones 24 and 20. Each side takes the same radii, 34 and 22, on centres 65 and 75 from the middle. The two pairs are levelled and mirrored. The enclosed crescents are white and the small round areas at the rim are ink like the body.",
  construction: {
    en: "A round scale weight with a white crescent cut into each side. The two crescents curve towards the middle, leaving a round lobe of ink at each edge.",
    ja: "丸い分銅の左右に、三日月形の白い抜きを一つずつ入れます。二つの三日月は中心のほうへふくらみ、左右の縁には丸い黒い部分が残ります。",
  },
  build: tsukigataFundoBuild,
});

export const kokumochiMitsuFundoRyokake = defineCrest({
  id: "kokumochi-mitsu-fundo-ryokake",
  name: { en: "Three notched scale weights on a black disc", ja: "石持ち三つ分銅（両欠け）" },
  reading: "こくもちみつふんどうりょうかけ",
  romaji: "kokumochi mitsu fundo ryokake",
  frame: "none",
  motifs: [{ motif: "weight", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["石持三ツふん銅"],
  source: { ...MEIJI_MONCHO, frame: 35, place: { en: "left page, first row, fourth column from the right: 石持三ツふん銅", ja: "左頁、一段目、右から四列目「石持三ツふん銅」" }, read: "2026-12-26", measured: true },
  measured: "With the disc at radius 96, the three weights measure 39 to 42 in radius and stand about 49 to 54 from the middle. Their six round notches measure about 12 to 16 in radius. The weights are equal at 41, set 51 out a third of a turn apart, one upright. Each pair of notches takes the plain scale weight's proportions (frame 32 of the 1892 book), radius 14 at 28 either side. The three openings are white and the notches are part of the black disc.",
  construction: {
    en: "Three white scale weights on a black disc, one above two. Each has a round notch on each side. The lower two turn so that a notch of each faces the other.",
    ja: "黒い円の中に白い分銅を上に一つ、下に二つ置きます。どの分銅も左右を丸く欠き取ります。下の二つは、片方の欠けが互いに向き合うように回します。",
  },
  build: kokumochiMitsuFundoRyokakeBuild,
});
