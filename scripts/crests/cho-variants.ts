import { SHINSEN_MONCHO } from "./books.ts";
import { jogeMusubichoBuild } from "./drawn/joge-no-musubicho.ts";
import { kochoBuild, musubichoBuild } from "./drawn/cho-variants.ts";
import { fusenChoBuild } from "./drawn/fusen-cho.ts";
import { fusenChoBishiBuild } from "./drawn/fusen-cho-bishi.ts";
import { mokkoNiAgehachoBuild } from "./drawn/mokko-ni-agehacho.ts";
import { oguraChoBookBuild } from "./drawn/ogura-cho-book.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";
import { mamukiChoBuild } from "./drawn/mamuki-cho.ts";
import { bizenChoBuild } from "./drawn/bizen-cho.ts";
import { suoChoBuild } from "./drawn/suo-cho.ts";
import { tsukihoshiChoBuild } from "./drawn/tsukihoshi-cho.ts";

export const musubicho = defineCrest({
  id: "musubicho",
  name: { en: "Knotted butterfly", ja: "結び蝶" },
  reading: "むすびちょう",
  romaji: "musubichō",
  frame: "none",
  motifs: [{ motif: "butterfly", count: 1, arrangement: "single" }],
  families: [],
  source: cell(34, "left page, row 2, second column from the right: むすびてふ", "左頁、二段目、右から二列目「むすびてふ」"),
  measured: "The print is about 278 pixels wide and 200 high. It has four lobes formed by thin, continuous lines. The two large lobes rise at the sides, the two lower lobes meet at the tip of the upright stem, and four ends curl upwards. The drawing uses the same intersections and mirrors the two sides.",
  construction: {
    en: "Bands of compass arcs cross a ruled upright stem and loop round to form two broad wings and two smaller lower wings. Two outer curls and two shorter inner curls spread above them.",
    ja: "コンパスの弧で描いた帯を縦の直線に交差させ、左右に広い羽を二枚、下に小さな羽を二枚作ります。上には、外側の渦を二つと、それより短い内側の渦を二つ置きます。",
  },
  build: musubichoBuild,
});

export const jogeMusubicho = defineCrest({
  id: "joge-no-mukai-cho",
  name: { en: "Butterflies facing up and down", ja: "上下の向かい蝶" },
  reading: "じょうげのむかいちょう",
  romaji: "jōge no mukai chō",
  frame: "none",
  motifs: [{ motif: "butterfly", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["上下のむかひてふ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 34,
    place: {
      en: "left page, second row, first column from the right: 上下のむかひてふ",
      ja: "左頁、二段目、右から一列目「上下のむかひてふ」",
    },
    read: "2026-11-27",
    measured: true,
  },
  measured: "The two facing outlines, wing eye marks and hooked feelers are positioned from frame 34. One butterfly turned by half a revolution gives the second.",
  construction: {
    en: "Mirror the two wings around one narrow body. Place its curled feelers, then turn the same butterfly halfway around to form the central opening.",
    ja: "細い胴の左右に羽を写し、曲がった触角を置きます。同じ蝶を半回転させ、向かい合わせて中央に空きを残します。",
  },
  build: jogeMusubichoBuild,
});

export const kocho = defineCrest({
  id: "kocho",
  name: { en: "Small butterfly", ja: "小蝶" },
  reading: "こちょう",
  romaji: "kochō",
  frame: "none",
  motifs: [{ motif: "butterfly", count: 1, arrangement: "single" }],
  families: [],
  source: cell(34, "right page, row 1, second column from the right: こてふ", "右頁、一段目、右から二列目「こてふ」"),
  measured: "The wings span about 279 pixels. The small upper body sits close to the level of the wing roots, below two antennae that sweep up and out and curl at their ends. The upper wings have four large veins apiece, while the lower ones have two shorter curves. The wings and the two pairs of white lines are made symmetric.",
  construction: {
    en: "Four rounded wings spread around a pointed body. Four white veins fan out in each upper wing, two in each lower wing, and the antennae end in compass curls above the eyes.",
    ja: "先のとがった胴のまわりに丸い羽を四枚置きます。上の羽に四本ずつ、下の羽に二本ずつ白いすじを入れ、目の上から伸びる触角の先を弧で巻きます。",
  },
  build: kochoBuild,
});

export const fusenChoBishi = defineCrest({
  id: "fusen-cho-bishi",
  name: { en: "Floating-line butterfly diamond", ja: "浮線蝶菱" },
  reading: "ふせんちょうびし",
  romaji: "fusen chō bishi",
  frame: "none",
  motifs: [{ motif: "butterfly", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["ふせんてふひし"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 34,
    place: {
      en: "left page, fourth row, first column from the right: ふせんてふひし",
      ja: "左頁、四段目、右から一列目「ふせんてふひし」",
    },
    read: "2026-11-27",
    measured: true,
  },
  measured: "Two opposed butterflies make the diamond outline of frame 34. The curved ribs follow the sides of that outline and leave the printed opening.",
  construction: {
    en: "Mirror a tapered wing around the two body segments and place the ringed head. Turn that butterfly halfway around to form a diamond.",
    ja: "二つに分かれた胴の左右に羽を写し、輪の目を置きます。同じ蝶を半回転させ、向かい合わせて菱の形にします。",
  },
  build: fusenChoBishiBuild,
});

export const fusenCho = defineCrest({
  id: "fusen-cho",
  name: { en: "Floating-line butterfly", ja: "浮線蝶" },
  reading: "ふせんちょう",
  romaji: "fusen chō",
  frame: "none",
  motifs: [{ motif: "butterfly", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["ふせんてふ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 34,
    place: {
      en: "left page, fourth row, second column from the right: ふせんてふ",
      ja: "左頁、四段目、右から二列目「ふせんてふ」",
    },
    read: "2026-11-27",
    measured: true,
  },
  measured: "The tall open centre, three eye marks per side and lower wing ribs are read from frame 34. The two sides mirror one wing construction.",
  construction: {
    en: "Mirror a scalloped wing around the open centre. Place three eye marks on each side and fan curved ribs out from the body.",
    ja: "羽を弧で描き、中央の空きをはさんで左右に写します。左右に三つずつ目を置き、胴から弧の筋を扇形に広げます。",
  },
  build: fusenChoBuild,
});

export const mamukiCho = defineCrest({
  id: "mamuki-cho",
  name: { en: "Front-view butterfly", ja: "真向き蝶" },
  reading: "まむきちょう",
  romaji: "mamuki chō",
  frame: "none",
  motifs: [{ motif: "butterfly", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["真むきてふ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 34,
    place: {
      en: "right page, third row, second column from the right: 真むきてふ",
      ja: "右頁、三段目、右から二列目「真むきてふ」",
    },
    read: "2026-11-27",
    measured: true,
  },
  measured: "The pointed ridge, scalloped wings, six wing eyes and lower hooked feet are placed from frame 34. Each side repeats the same wing and feet.",
  construction: {
    en: "Mirror a scalloped wing on either side of the pointed body. Place three eye marks and three curved feet on each side.",
    ja: "先のとがった胴の左右に同じ羽を写します。片側に三つずつ、羽の目と曲がった脚を置きます。",
  },
  placementBuild: { module: new URL("./drawn/mamuki-cho.ts", import.meta.url), export: "mamukiChoBuild" },
  build: mamukiChoBuild,
});

export const mokkoNiAgehacho = defineCrest({
  id: "mokko-ni-agehacho",
  name: { en: "Swallowtail in a lobed frame", ja: "木瓜に揚羽蝶" },
  reading: "もっこうにあげはちょう",
  romaji: "mokkō ni agehachō",
  frame: "mokko",
  motifs: [{ motif: "butterfly", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["木瓜に揚羽蝶", "うりニあげは蝶"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 28,
    place: {
      en: "right page, fourth row, third column from the right: うりニあげは蝶",
      ja: "右頁、四段目、右から三列目「うりニあげは蝶」",
    },
    read: "2026-11-27",
    measured: true,
  },
  measured: "The five-lobed frame, narrow inner ring and side-view butterfly are read from frame 28. The upright forewing, curled feelers and hooked feet keep their printed positions.",
  construction: {
    en: "Turn the same rounded lobe five times around a narrow ring. Raise the veined swallowtail wing and place its curled feelers and feet.",
    ja: "丸い外形を五つまわりに置き、細い輪の中で揚羽蝶の羽を立てます。触角を巻き、曲がった脚を三つ置きます。",
  },
  placementBuild: { module: new URL("./drawn/mokko-ni-agehacho.ts", import.meta.url), export: "mokkoNiAgehachoBuild" },
  build: mokkoNiAgehachoBuild,
});

export const oguraCho = defineCrest({
  id: "ogura-cho",
  name: { en: "Ogura butterfly", ja: "小倉蝶" },
  reading: "おぐらちょう",
  romaji: "ogura chō",
  frame: "none",
  motifs: [{ motif: "butterfly", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["おぐらてふ", "小倉てふ"],
  measured: "Measured from おぐらてふ in frame 34 of the 1892 crest book (right page, second row, second column from the right), at the frame's full size. The unit is 1.63 pixels of the frame, and the farthest ink, the outside of the curled feeler, stands 99 from the middle of the butterfly. The book's butterfly is an outline; here it is black, its parts parted by white lines. The near forewing's tip stands 75 left and 51 up, its top edge rises to a crown at 30 left and 55 up and falls in one hollow arc, smoother than the book's ruffled edge, to its back corner at 35 right and 31 up, and its front edge runs from the tip to a bend at 40 left and 15 up and on to the head. Three ringed eyes stand in its band at 31 left and 35 up, 6 left and 27 up, and 19 right and 21 up. The band's foot is three scallops, and below it six veins are ruled from the point at the head where the book's veins meet; the book draws each vein as a long loop, and here it is one white line. The far forewing is a pointed strip with three eyes, its tip 79 left and 33 down. The hindwing reaches 97 to the right, with two tails above it, each a finger with a round end and a thumb beside it, the taller 80 up, plainer than the book's lobed tails; its rim is drawn smoother than the book's, which is wavy, and it has four veins where the book has about nine short strokes, each bowed 3 from its straight line, as the cell's longer strokes read. The curled feeler turns through arcs of radius 29, 14.5 and 6, the first from a third of the way up its circle and the others half circles; it starts beside the bend of the front edge, without the stem the book runs down that edge. The other feeler runs from the head under the far wing to a hook of radius 10. The head is a dome 32 wide with a ringed eye, the double line of the book's dome drawn as one white arc inside it, and a curled tongue of radius 7 under it. Three bent legs hang to its left and two blades lie under the hindwing; the book's legs and blades are small freehand shapes, and here their places are read from the cell and each is drawn as a plain bar 3.5 wide or a pointed blade.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 34,
    place: { en: "right page, second row, second column from the right: おぐらてふ", ja: "右頁、二段目、右から二列目「おぐらてふ」" },
    read: "2026-12-06",
    measured: true,
  },
  note: {
    en: "First published as 揚羽蝶 (`agehacho`), whose cell, 上羽てふ, stands next to it. That crest is now drawn from its own cell.",
    ja: "最初は、となりの「上羽てふ」の図とまちがえて、揚羽蝶（`agehacho`）として公開していました。揚羽蝶は今は、その「上羽てふ」の図から描いています。",
  },
  construction: {
    en: "The butterfly is seen from the side. The near forewing stands in the middle: a band with three ringed eyes and a scalloped foot, and below it veins ruled from the head. The narrow far forewing shows at the left with three eyes, and the hindwing lies behind at the right with two tails above it, each a finger and a thumb. One feeler curls above the far wing; the other runs under it to a hook. Below are the head with its ringed eye, a curled tongue, three bent legs and two blades. Each part is laid from back to front, with a white line round the part in front.",
    ja: "横から見た蝶です。中央に手前の前翅を置きます。上は輪のある目玉を三つ入れた帯で、帯の下の縁は波形にし、その下に頭から引いた翅脈を並べます。左には目玉が三つある細い奥の前翅がのぞき、右奥には後翅を置き、上の縁に尾を二つつけます。尾はそれぞれ長い指と短い親指の形です。触角は、一本を奥の前翅の上で巻き、もう一本を奥の前翅の下に通して、先をかぎ形に曲げます。下には、輪のある目を入れた頭、巻いた舌、曲がった三本の脚、二つの葉の形を描きます。奥のものから順に重ね、手前のものの周りには白い線を残します。",
  },
  build: oguraChoBookBuild,
});

export const bizenCho = defineCrest({
  id: "bizen-cho",
  name: { en: "Bizen butterfly", ja: "備前蝶" },
  reading: "びぜんちょう",
  romaji: "bizen chō",
  frame: "none",
  motifs: [{ motif: "butterfly", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["備前てふ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 33,
    place: {
      en: "left page, third row, fourth column from the right: 備前てふ",
      ja: "左頁、三段目、右から四列目「備前てふ」",
    },
    read: "2026-11-27",
    measured: true,
  },
  measured: "The rounded wings, central opening and three body sections follow frame 33. The scallops and eye marks are evened across the axis.",
  construction: {
    en: "Mirror the curled upper wings and the short lower wings. Place the ringed eyes beside the three curved body sections.",
    ja: "曲がった上の羽と短い下の羽を左右に写します。三つに分かれた胴の脇に輪の目を置きます。",
  },
  build: bizenChoBuild,
});

export const inshuCho = defineCrest({
  id: "inshu-cho",
  name: { en: "Inshū butterfly", ja: "因州蝶" },
  reading: "いんしゅうちょう",
  romaji: "inshū chō",
  frame: "ring-thread",
  motifs: [{ motif: "butterfly", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["因州てふ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 34,
    place: {
      en: "right page, second row, first column from the right: 因州てふ",
      ja: "右頁、二段目、右から一列目「因州てふ」",
    },
    read: "2026-11-27",
    measured: true,
  },
  measured: "The two outlines of the ring, three main wing eyelets, overlapping wing panels and two unequal curls follow the position and proportions of frame 34.",
  construction: {
    en: "Set a solid side-view butterfly inside two fine rings. Use one paper width for the wing divisions, eyelets and head. Set three curved feet on each side and make the two feelers from tangent arcs.",
    ja: "細い輪を二重に打ち、その中に墨で横向きの蝶を描きます。羽の区切りと目、頭のすき間を同じ幅にそろえます。曲がった脚を左右に三本ずつ置き、二本の触角は接する弧で巻きます。",
  },
  placementBuild: { module: new URL("./drawn/suo-cho.ts", import.meta.url), export: "suoChoBuild" },
  build: suoChoBuild,
});

export const tsukihoshiCho = defineCrest({
  id: "tsukihoshi-cho",
  name: { en: "Moon-and-star butterfly", ja: "月星蝶" },
  reading: "つきほしちょう",
  romaji: "tsukihoshi chō",
  frame: "none",
  motifs: [{ motif: "butterfly", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["月星てふ", "つきぼしちょう"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 34,
    place: {
      en: "right page, first row, fourth column from the right: 月星てふ",
      ja: "右頁、一段目、右から四列目「月星てふ」",
    },
    read: "2026-11-27",
    measured: true,
  },
  measured: "The broad circular opening, six wing eyes and small hanging figure are positioned from frame 34. The two wings mirror one another.",
  construction: {
    en: "Reflect the long wings around a round opening. Place the lower body and hang the small figure from the crown.",
    ja: "長い羽を左右に写し、中央に丸い空きを残します。下に胴を置き、上から小さな形を下げます。",
  },
  placementBuild: { module: new URL("./drawn/tsukihoshi-cho.ts", import.meta.url), export: "tsukihoshiChoBuild" },
  build: tsukihoshiChoBuild,
});
